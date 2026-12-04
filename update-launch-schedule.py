#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""更新 /world/ 的航天发射预告数据。

做四件事：
  1. 抓维基百科「中国运载火箭发射列表」，解析当年 + 次年的未来发射任务
  2. 抓中国载人航天工程办公室的综合新闻，按任务名匹配成「相关报道」
  3. 合并人工维护的 launch-notes.json（乘组、背景、时间轴）
  4. 生成 launch-schedule-data.js，并维护一份 7 天的本地存档

发射后继续保留 7 天，靠存档实现：维基会把已发射的任务从未来表里移走，
所以必须自己记住它。

用法：
  python3 update-launch-schedule.py              # 写入文件
  python3 update-launch-schedule.py --dry-run    # 只打印，不写文件

任何一步失败都不会覆盖已有数据。
"""

from __future__ import annotations

import argparse
import datetime as dt
import html as html_mod
import json
import os
import re
import ssl
import sys
import time
import urllib.parse
import urllib.request

WIKI_API_MIRROR = "https://zh.wikipedia.org/w/index.php"
PAGE = "中国运载火箭发射列表"
CMSE_LIST = "https://www.cmse.gov.cn/xwzx/zhxw/"
# 载人航天新闻翻得快，多抓两页把窗口拉到两三周
CMSE_PAGES = (CMSE_LIST, CMSE_LIST + "index_1.html", CMSE_LIST + "index_2.html")
CASC_LIST = "https://www.spacechina.com/n25/n2014789/index.html"
# 新华网「大国科技」「科技快讯」：发射类报道会出现在这两个频道，带日期
XINHUA_LISTS = (
    "http://www.news.cn/tech/dgkj/index.html",
    "http://www.news.cn/tech/kjkx/index.html",
    "http://www.news.cn/tech/index.html",
    "http://www.xinhuanet.com/tech/",
)
CNSA_LIST = "https://www.cnsa.gov.cn/n6758823/n6758838/index.html"
# 科技日报：商业航天（中科宇航、蓝箭等）的发射报道会出现在这里
STDAILY_LIST = "https://www.stdaily.com/web/rdxw/node_327.html"
# 科技日报每页只放一天多的量，翻到第 4 页约覆盖 4 天
STDAILY_PAGES = (
    STDAILY_LIST,
    "https://www.stdaily.com/web/rdxw/node_327_2.html",
    "https://www.stdaily.com/web/rdxw/node_327_3.html",
    "https://www.stdaily.com/web/rdxw/node_327_4.html",
)
UA = "chopinfisher-launch-schedule/1.0 (https://chopinfisher.com/; personal site)"

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_OUT = os.path.join(
    os.path.dirname(HERE), "shanghai-guobao", "web", "launch-schedule-data.js"
)
# 存档归 GitHub Actions 所有：在 CI 里读写仓库里的那份，
# 本地跑用一份不跟踪的文件，避免本地和工作流同时改同一个文件而冲突。
DEFAULT_ARCHIVE = os.path.join(
    HERE,
    "data",
    "launch-archive.json" if os.environ.get("CI") else "local-archive.json",
)
DEFAULT_NOTES = os.path.join(HERE, "launch-notes.json")

OUT = os.environ.get("LAUNCH_OUT") or DEFAULT_OUT
ARCHIVE = os.environ.get("LAUNCH_ARCHIVE") or DEFAULT_ARCHIVE
NOTES = os.environ.get("LAUNCH_NOTES") or DEFAULT_NOTES

# 发射后保留天数
KEEP_DAYS = 7
# 载人任务的日期通常由官方提前公布，可信度高
CREW_PREFIX = ("神舟", "梦舟")

SOURCES = [
    {"label": "中国载人航天工程办公室", "url": "https://www.cmse.gov.cn/"},
    {"label": "交通运输部海事局 · 航行警告", "url": "https://www.msa.gov.cn/"},
    {"label": "国家航天局", "url": "https://www.cnsa.gov.cn/"},
    {"label": "中国航天科技集团", "url": "https://www.spacechina.com/"},
    {"label": "新华网", "url": "http://www.news.cn/"},
    {"label": "科技日报", "url": "https://www.stdaily.com/"},
]

HEADER = """/* 航天发射预告：数据（由 update-launch-schedule.py 自动生成，不要手改）
   页面：launch-schedule.html
   逻辑：assets/launch-schedule.js
   背景资料：launch-notes.json（人工维护）

   行字段
     id         任务名，同时作为详情锚点
     ts         ISO 时间（带 +08:00），用于排序和倒计时
     dateText   显示日期，如 "11-25"、"12-10~13"
     timeText   显示时刻，如 "08:18"；未定为空字符串
     mission    任务 / 载荷
     rocket     运载火箭
     orbit      目标轨道
     site       发射场
     basis      时间依据（渲染成标签）
     level      high | mid | low
     tag        可选，任务性质（载人 / 首飞）
     state      upcoming | done
     detail     可选，点开灯箱显示：
                  summary   一段背景
                  crew[]    {name, role}
                  timeline[] {date, text}
                  blocks[]  {title, items:[{k,v}]}
                  news[]    {title, url, source, date}

   fetchedAt 是生成时间，不是发射时间。 */

window.LAUNCH_SCHEDULE = """

CA_CANDIDATES = (
    "/etc/ssl/cert.pem",
    "/etc/pki/tls/certs/ca-bundle.crt",
    "/etc/ssl/certs/ca-certificates.crt",
)


def get_text(url: str, timeout: int = 30, attempts: int = 3) -> str:
    """抓一个页面，失败自动重试。

    GitHub 的 runner 偶发连不上维基（连接被秒拒或超时），一次失败不该让整次运行作废。
    python.org 的 macOS Python 不带根证书，所以逐个 CA 试。
    """
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    cafiles: list[str | None] = [None]
    cafiles += [ca for ca in CA_CANDIDATES if os.path.exists(ca)]

    last: Exception | None = None
    for attempt in range(attempts):
        for ca in cafiles:
            try:
                ctx = (
                    ssl.create_default_context(cafile=ca)
                    if ca
                    else ssl.create_default_context()
                )
                with urllib.request.urlopen(req, timeout=timeout, context=ctx) as r:
                    return r.read().decode("utf-8", "replace")
            except Exception as e:  # noqa: BLE001 - 逐个 CA 试，最后统一报错
                last = e
        if attempt < attempts - 1:
            time.sleep(2 * (attempt + 1))

    raise RuntimeError(f"抓取失败 {url}（已重试 {attempts} 次）：{last}")


def fetch_wikitext() -> str:
    q = urllib.parse.urlencode({"action": "raw", "title": PAGE})
    return get_text(f"{WIKI_API_MIRROR}?{q}")


# ---------- 维基表格解析 ----------


def strip_markup(s: str) -> str:
    s = re.sub(r"<!--.*?-->", "", s, flags=re.S)
    s = re.sub(r"<ref[^>]*/>", "", s)
    s = re.sub(r"<ref.*?</ref>", "", s, flags=re.S | re.I)
    s = re.sub(r"\{\{坐标\|.*?\}\}", "", s, flags=re.S)
    s = re.sub(r"\{\{tsl\|[^|]*\|[^|]*\|([^}]*)\}\}", r"\1", s)
    s = re.sub(r"\{\{font color\|[^|]*\|([^}]*)\}\}", r"\1", s)
    s = re.sub(r"<br\s*/?>", " ", s, flags=re.I)
    s = re.sub(r"<small>.*?</small>", "", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", "", s)
    s = re.sub(r"\[\[[^\]|]*\|([^\]]+)\]\]", r"\1", s)
    s = re.sub(r"\[\[([^\]]+)\]\]", r"\1", s)
    s = re.sub(r"'''?", "", s)
    return re.sub(r"\s+", " ", s).strip()


def year_sections(text: str) -> dict[int, str]:
    """按标题切块，只保留标题是纯年份的章节。"""
    heading = re.compile(r"^={2,6}\s*.*?\s*={2,6}\s*$")
    # 维基会把年份合并成区间标题，如「=== 2026 - 2027 ===」，
    # 所以取标题里的第一个四位年份作为这一块的代表年份。
    year_head = re.compile(
        r"^={2,6}\s*(\d{4})(?:\s*[-–—~至]\s*\d{4})?\s*年?\s*={2,6}\s*$"
    )

    out: dict[int, str] = {}
    cur: int | None = None
    buf: list[str] = []

    for line in text.splitlines():
        if heading.match(line):
            if cur is not None:
                out[cur] = "\n".join(buf)
            buf = []
            m = year_head.match(line)
            cur = int(m.group(1)) if m else None
            continue
        buf.append(line)

    if cur is not None:
        out[cur] = "\n".join(buf)
    return out


def table_rows(section: str):
    """产出 (分组名, [单元格...])。"""
    group = None
    in_table = False
    buf: list[str] = []

    def flush():
        if buf:
            cells = list(buf)
            buf.clear()
            return cells
        return None

    for raw in section.splitlines():
        line = raw.strip()
        if line.startswith("{|"):
            in_table = True
            continue
        if line.startswith("|}"):
            in_table = False
            continue
        if not in_table:
            continue
        if line.startswith("|-"):
            cells = flush()
            if cells:
                yield group, cells
            continue
        if not line.startswith("|"):
            continue
        cell = line[1:].strip()
        if "colspan" in cell:
            title = strip_markup(cell.split("|")[-1])
            if "基本确定" in title:
                group = "near"
            elif "待定" in title or "未定" in title or "不定" in title:
                group = "later"
            continue
        buf.append(cell)

    cells = flush()
    if cells:
        yield group, cells


DATE_RE = re.compile(
    r"(\d{4})\s*年\s*(?:(\d{1,2})\s*月)?(?:\s*(\d{1,2})\s*(?:-\s*(\d{1,2}))?\s*日)?"
)
TIME_RE = re.compile(r"(\d{1,2})\s*时\s*(\d{1,2})\s*(?:-\s*(\d{1,2}))?\s*分")


def norm_site(s: str) -> str:
    s = re.sub(r"[（(].*?[）)]", "", s).strip()
    table = [
        ("酒泉", "酒泉"),
        ("西昌", "西昌"),
        ("太原", "太原"),
        ("海南商业", "海南商业航天发射场"),
        ("文昌", "文昌"),
        ("江门", "南海 · 江门近海"),
        ("海阳", "黄海 · 海阳近海"),
        ("东方航天港", "海上平台"),
    ]
    for key, val in table:
        if key in s:
            return val
    return s


def norm_landing_site(s: str) -> str:
    if "东风" in s:
        return "东风着陆场"
    if "四子王旗" in s:
        return "四子王旗着陆场"
    return s


def norm_mission(s: str) -> str:
    s = re.sub(r"(载人飞船|货运飞船|运载火箭)$", "", s).strip()
    return s or "—"


def parse(text: str, years: list[int], events: list[dict]) -> list[dict]:
    secs = year_sections(text)
    rows: list[dict] = []
    for y in years:
        body = secs.get(y)
        if not body:
            continue
        for group, cells in table_rows(body):
            if len(cells) < 5:
                continue
            rocket, mission, when, orbit, site = (strip_markup(c) for c in cells[:5])
            orbit = orbit.strip()
            is_return = ("返回舱" in mission) or ("返回轨道" in orbit)
            mission_raw = mission
            mission = norm_mission(mission_raw)
            if mission in ("-", "—"):
                continue
            m = DATE_RE.search(when)
            if not m:
                continue
            yy, mm, dd, dd2 = m.group(1), m.group(2), m.group(3), m.group(4)
            if not mm:
                continue  # 只有年份，无法放到时间轴上
            mm_i = int(mm)
            dd_i = int(dd) if dd else None

            t = TIME_RE.search(when)
            hh = int(t.group(1)) if t else 0
            mi = int(t.group(2)) if t else 0
            time_text = f"{hh:02d}:{mi:02d}" if t else ""
            if t and t.group(3):
                time_text = f"{hh:02d}:{mi:02d}-{int(t.group(3)):02d}"

            day = dd_i or 1
            if dd_i and dd2:
                date_text = f"{mm_i:02d}-{dd_i:02d}~{int(dd2):02d}"
            elif dd_i:
                date_text = f"{mm_i:02d}-{dd_i:02d}"
            else:
                date_text = f"{mm_i:02d} 月"
                time_text = ""

            iso = f"{int(yy):04d}-{mm_i:02d}-{day:02d}T{hh:02d}:{mi:02d}:00+08:00"

            if is_return:
                label = re.sub(r"(载人飞船|货运飞船)?返回舱$", "", mission_raw).strip()
                events.append(
                    {
                        "ts": iso,
                        "dateText": date_text,
                        "timeText": time_text,
                        "title": (label or mission_raw) + "返回",
                        "place": norm_landing_site(site),
                        "basis": "航警推算",
                        "level": "mid",
                    }
                )
                continue

            near = group == "near"
            basis, level = ("航警推算", "mid") if near else ("待定", "low")
            tag = None

            if near and mission.startswith(CREW_PREFIX):
                basis, level, tag = "官方 + 航警", "high", "载人"
            if "首飞" in mission or "首飞" in rocket:
                tag = "首飞"

            rows.append(
                {
                    "id": mission,
                    "ts": iso,
                    "dateText": date_text,
                    "timeText": time_text,
                    "mission": mission,
                    "rocket": re.sub(r"[（(].*?[）)]", "", rocket).strip(),
                    "orbit": orbit,
                    "site": norm_site(site),
                    "basis": basis,
                    "level": level,
                    "tag": tag,
                    "_near": near,
                }
            )
    return rows


# ---------- 官方新闻 ----------

NEWS_ITEM_RE = re.compile(
    r'<li>\s*<a href="([^"]+)"[^>]*>(.*?)</a>\s*<span[^>]*>(\d{4}-\d{2}-\d{2})</span>',
    re.S,
)


def fetch_news_cmse() -> list[dict]:
    """载人航天工程办公室的综合新闻，带日期。主要覆盖神舟、天舟。"""
    items = []
    for url in CMSE_PAGES:
        try:
            page = get_text(url)
        except Exception as e:  # noqa: BLE001
            print(f"载人航天新闻抓取失败 {url}：{e}", file=sys.stderr)
            continue
        for href, title, date in NEWS_ITEM_RE.findall(page):
            title = html_mod.unescape(re.sub(r"<[^>]+>", "", title)).strip()
            if not title:
                continue
            items.append(
                {
                    "title": title,
                    "url": urllib.parse.urljoin(url, href),
                    "source": "中国载人航天工程办公室",
                    "date": date,
                }
            )
    return items


CASC_ITEM_RE = re.compile(
    r'<li[^>]*>\s*<a[^>]+href="([^"]+)"[^>]*>(.*?)</a>', re.S
)

# 列表页混着导航、院厂名单、党建新闻，只保留跟发射有关的标题
LAUNCH_WORDS = ("发射", "升空", "船箭", "火箭", "卫星", "飞船", "择机", "就位")

# 转载标题前面的「新华社：」这类前缀，抽出来当来源，避免误标成集团自己发的
MEDIA_PREFIX_RE = re.compile(
    r"^(新华社|科技日报|人民日报|央视新闻|央视|光明日报|中国日报|中新社)[:：]\s*"
)


def fetch_news_casc() -> list[dict]:
    """航天科技集团要闻。覆盖长二丁、长六甲等所有 CASC 火箭的发射报道。

    这个站点的列表页没有逐条日期，日期字段留空，按页面顺序（新→旧）排列。
    """
    try:
        page = get_text(CASC_LIST)
    except Exception as e:  # noqa: BLE001
        print(f"航天科技集团新闻抓取失败：{e}", file=sys.stderr)
        return []

    items = []
    for href, title in CASC_ITEM_RE.findall(page):
        href = href.strip()
        title = html_mod.unescape(re.sub(r"<[^>]+>", "", title))
        title = re.sub(r"\s+", " ", title).strip()
        if len(title) < 6:
            continue
        if not href.startswith(("http://", "https://", "/", "../")) and not href.startswith("n"):
            continue
        if not any(w in title for w in LAUNCH_WORDS):
            continue
        source = "中国航天科技集团"
        mp = MEDIA_PREFIX_RE.match(title)
        if mp:
            source = mp.group(1)
            title = title[mp.end():].strip()
        items.append(
            {
                "title": title,
                "url": urllib.parse.urljoin(CASC_LIST, href),
                "source": source,
            }
        )
    return items


XINHUA_ITEM_RE = re.compile(
    r'<div class="tit"><a href="([^"]+)"[^>]*>(.*?)</a></div>\s*'
    r'<div class="info[^"]*"><div class="time">(\d{4}-\d{2}-\d{2})</div>',
    re.S,
)


def fetch_news_xinhua() -> list[dict]:
    """新华网科技频道。发射报道常出现在「大国科技」「科技快讯」。"""
    out: list[dict] = []
    for url in XINHUA_LISTS:
        try:
            page = get_text(url)
        except Exception as e:  # noqa: BLE001
            print(f"新华网抓取失败 {url}：{e}", file=sys.stderr)
            continue
        for href, title, date in XINHUA_ITEM_RE.findall(page):
            title = html_mod.unescape(re.sub(r"<[^>]+>", "", title)).strip()
            if not title:
                continue
            out.append(
                {
                    "title": title,
                    "url": urllib.parse.urljoin(url, href),
                    "source": "新华网",
                    "date": date,
                }
            )
    return out


CNSA_LI_RE = re.compile(r'<li class="cont_list_li[^"]*"[^>]*>(.*?)</li>', re.S)


def fetch_news_cnsa() -> list[dict]:
    """国家航天局要闻动态。"""
    try:
        page = get_text(CNSA_LIST)
    except Exception as e:  # noqa: BLE001
        print(f"国家航天局抓取失败：{e}", file=sys.stderr)
        return []

    out: list[dict] = []
    for block in CNSA_LI_RE.findall(page):
        m_href = re.search(r'<a\s+href=\s*"?([^">\s]+)', block)
        m_tit = re.search(r'<div class="ejlist_cont_tit pc">(.*?)<span', block, re.S)
        m_date = re.search(r'ejlist_cont_tit_rq[^>]*>(\d{4}-\d{2}-\d{2})', block)
        if not (m_href and m_tit):
            continue
        title = html_mod.unescape(re.sub(r"<[^>]+>", "", m_tit.group(1))).strip()
        if not title:
            continue
        item = {
            "title": title,
            "url": urllib.parse.urljoin(CNSA_LIST, m_href.group(1)),
            "source": "国家航天局",
        }
        if m_date:
            item["date"] = m_date.group(1)
        out.append(item)
    return out


STDAILY_ITEM_RE = re.compile(
    r'<h3>\s*<a href="([^"]+)"[^>]*>(.*?)</a>\s*</h3>'
    r'.*?<div class="sourthTime">.*?(\d{4}-\d{2}-\d{2})',
    re.S,
)


def fetch_news_stdaily() -> list[dict]:
    """科技日报。国家队之外，商业航天的发射报道主要靠它。"""
    out: list[dict] = []
    for url in STDAILY_PAGES:
        try:
            page = get_text(url)
        except Exception as e:  # noqa: BLE001
            print(f"科技日报抓取失败 {url}：{e}", file=sys.stderr)
            continue
        for href, title, date in STDAILY_ITEM_RE.findall(page):
            title = html_mod.unescape(re.sub(r"<[^>]+>", "", title)).strip()
            if not title:
                continue
            out.append(
                {
                    "title": title,
                    "url": urllib.parse.urljoin(url, href),
                    "source": "科技日报",
                    "date": date,
                }
            )
    return out


def fetch_news() -> list[dict]:
    """合并多个新闻源，按标题去重。"""
    pool = (
        fetch_news_cmse()
        + fetch_news_casc()
        + fetch_news_xinhua()
        + fetch_news_cnsa()
        + fetch_news_stdaily()
    )
    seen = set()
    out = []
    for it in pool:
        key = (it["title"], it["url"])
        if key in seen:
            continue
        seen.add(key)
        out.append(it)
    return out


def base_name(mission: str) -> str:
    return re.sub(r"\d{2,}-\d+$", "", mission).strip()


ROCKET_SHORT = {
    "长征二号": "长二", "长征三号": "长三", "长征四号": "长四",
    "长征五号": "长五", "长征六号": "长六", "长征七号": "长七",
    "长征八号": "长八", "长征十一号": "长十一", "长征十二号": "长十二",
}


def rocket_short(rocket: str) -> str:
    """长征六号丙 -> 长六丙；长征二号丁 -> 长二丁。"""
    for full, short in ROCKET_SHORT.items():
        if rocket.startswith(full):
            tail = rocket[len(full):].strip()
            return short + tail
    return ""


def match_news_by_rocket(row: dict, items: list[dict]) -> list[dict]:
    """兜底：靠「火箭型号 + 发射」认出通稿。

    有些报道标题只写火箭不写载荷（「一箭四星！长征六号丙运载火箭发射成功」），
    关键词匹配不到。这里同时认全称和简称；有日期就要求前后 3 天内，
    没有日期只在候选项唯一时才采用，避免张冠李戴。
    """
    day = (row.get("ts") or "")[:10]
    rocket = row.get("rocket") or ""
    short = rocket_short(rocket)
    names = [n for n in (short, rocket) if n]
    if not names:
        return []

    try:
        launch_day = dt.date.fromisoformat(day)
    except Exception:  # noqa: BLE001
        launch_day = None

    hit = []
    for it in items:
        title = it.get("title", "")
        if not any(n in title for n in names):
            continue
        if "发射" not in title and "升空" not in title:
            continue
        d = it.get("date")
        if d and launch_day:
            try:
                if abs((dt.date.fromisoformat(d) - launch_day).days) > 3:
                    continue
            except Exception:  # noqa: BLE001
                pass
        hit.append(it)

    return hit[:1] if len(hit) == 1 else []


def match_news(row: dict, items: list[dict], keywords: list[str]) -> list[dict]:
    keys = {row["mission"], base_name(row["mission"])}
    keys.update(k for k in keywords if k)
    keys.discard("")

    hit = [it for it in items if any(k in it["title"] for k in keys)]
    hit.sort(key=lambda it: it.get("date") or "", reverse=True)
    return hit[:6]


# ---------- 人工资料 ----------


def load_notes() -> list[dict]:
    if not os.path.exists(NOTES):
        return []
    try:
        with open(NOTES, encoding="utf-8") as f:
            return json.load(f).get("entries", [])
    except Exception as e:  # noqa: BLE001
        print(f"notes 读取失败：{e}", file=sys.stderr)
        return []


def load_corrections() -> list[dict]:
    if not os.path.exists(NOTES):
        return []
    try:
        with open(NOTES, encoding="utf-8") as f:
            return json.load(f).get("corrections", [])
    except Exception:  # noqa: BLE001
        return []


def apply_corrections(rows: list[dict], corrections: list[dict]) -> None:
    """人工校正维基里猜错的载荷名。"""
    for r in rows:
        for c in corrections:
            if r.get("mission") != c.get("mission"):
                continue
            if c.get("date") and r.get("dateText") != c["date"]:
                continue
            if c.get("rename"):
                r["mission"] = c["rename"]
                r["id"] = c["rename"]
            if c.get("site"):
                r["site"] = c["site"]
            if c.get("keywords"):
                r["_keywords"] = list(c["keywords"]) + list(r.get("_keywords") or [])


def match_note(mission: str, entries: list[dict]) -> dict | None:
    for e in entries:
        if any(k and k in mission for k in e.get("match", [])):
            return e
    return None


# ---------- 存档 ----------


def load_archive() -> list[dict]:
    if not os.path.exists(ARCHIVE):
        return []
    try:
        with open(ARCHIVE, encoding="utf-8") as f:
            return json.load(f).get("rows", [])
    except Exception as e:  # noqa: BLE001
        print(f"存档读取失败：{e}", file=sys.stderr)
        return []


# ---------- 组装 ----------


def attach(row: dict, notes: list[dict], news: list[dict]) -> None:
    """挂上人工资料，并把新抓到的报道和已有报道合并。

    已发射任务会从维基的未来表消失，只能靠存档保留；
    但存档里的报道是旧的，之后新增的报道必须能继续追加上去。
    所以这里做并集，而不是覆盖。
    """
    detail = dict(row.get("detail") or {})

    # 先清掉上一次挂上去的人工字段：任务改名、或 notes 里删了条目之后，
    # 这些字段不能继续留在 detail 里冒充当前任务。
    for k in ("summary", "crew", "timeline", "blocks"):
        detail.pop(k, None)

    note = match_note(row["mission"], notes)
    if note:
        if note.get("summary"):
            detail["summary"] = note["summary"]
        if note.get("crew"):
            detail["crew"] = note["crew"]
        if note.get("timeline"):
            detail["timeline"] = note["timeline"]
        if note.get("blocks"):
            detail["blocks"] = note["blocks"]

    keywords = list(note.get("match", []) if note else []) + list(row.get("_keywords") or [])
    # 新闻源覆盖不到的任务，可以在 notes 里手工挂链接
    manual = list(note.get("news", []) if note else [])

    pool: dict[tuple, dict] = {}
    matched = match_news(row, news, keywords)
    if not matched:
        matched = match_news_by_rocket(row, news)

    for it in matched + manual + (detail.get("news") or []):
        pool[(it.get("title"), it.get("url"))] = it
    if pool:
        detail["news"] = sorted(
            pool.values(), key=lambda it: it.get("date") or "", reverse=True
        )[:6]

    if detail:
        row["detail"] = detail


def build(fresh, archived, notes, news, events, corrections):
    now = dt.datetime.now(dt.timezone.utc)
    cutoff = (now - dt.timedelta(days=KEEP_DAYS)).date()

    by_mission = {r.get("mission"): r for r in archived}

    rows: list[dict] = []
    for src in fresh:
        r = dict(src)
        old = by_mission.get(r["mission"])
        if old and old.get("detail"):
            r["detail"] = {**old["detail"], **(r.get("detail") or {})}
        rows.append(r)

    fresh_names = {r["mission"] for r in fresh}
    for src in archived:
        if src.get("mission") in fresh_names:
            continue
        # 存档只用来保留「已经发射过」的任务。未来任务一律以维基为准，
        # 否则维基撤掉（取消、改名、推迟到别的型号）的任务会一直挂在页面上。
        try:
            if dt.datetime.fromisoformat(src["ts"]) >= now:
                continue
        except Exception:  # noqa: BLE001
            continue
        rows.append(dict(src))

    # 先校正载荷名，再做报道匹配，否则校正后的关键词用不上
    apply_corrections(rows, corrections)
    for r in rows:
        attach(r, notes, news)

    kept: list[dict] = []
    for r in rows:
        try:
            ts_dt = dt.datetime.fromisoformat(r["ts"])
        except Exception:  # noqa: BLE001
            continue
        if ts_dt.date() < cutoff:
            continue
        # 只有月份、没有具体日期的条目太模糊，不进页面也不进存档
        if r.get("dateText", "").endswith(" 月"):
            continue
        r["state"] = "done" if ts_dt < now else "upcoming"
        if r["state"] == "done":
            r["_near"] = False
            # 没有任何报道的「已发射」多半是推迟或改名了，不硬说已发射
            r["confirmed"] = bool((r.get("detail") or {}).get("news"))
            if not r["confirmed"] and (now - ts_dt) > dt.timedelta(hours=48):
                continue
        else:
            r["confirmed"] = True
        kept.append(r)

    upcoming = [r for r in kept if r["state"] == "upcoming"]
    done = [r for r in kept if r["state"] == "done"]

    near = sorted([r for r in upcoming if r.get("_near")], key=lambda r: r["ts"])
    later = sorted(
        [
            r
            for r in upcoming
            if not r.get("_near") and not r["dateText"].endswith(" 月")
        ],
        key=lambda r: r["ts"],
    )
    done.sort(key=lambda r: r["ts"], reverse=True)

    def public(rs):
        """给页面用的行：去掉内部字段。"""
        out = []
        for r in rs:
            d = {k: v for k, v in r.items() if not k.startswith("_") and v is not None}
            out.append(d)
        return out

    sections = []
    if near:
        sections.append(
            {
                "key": "near",
                "title": "近期发射",
                "sub": "时刻已定 · 北京时间",
                "note": "时刻由航行通告反推，可能在临射前微调；实际发射以官方公告为准。点击任意一行查看详情。",
                "rows": public(near),
            }
        )
    if later:
        sections.append(
            {
                "key": "later",
                "title": "稍后任务",
                "sub": "日期或时刻待确认",
                "note": "官方只给出日期或日期区间，时刻尚未确定；倒计时按最早可能时间估算。",
                "rows": public(later),
            }
        )
    if done:
        sections.append(
            {
                "key": "done",
                "title": "已发射",
                "sub": f"保留 {KEEP_DAYS} 天",
                "note": "发射后保留七天，期间会持续补充官方报道。",
                "rows": public(done),
            }
        )

    fetched = now.replace(microsecond=0).isoformat().replace("+00:00", ".000Z")

    # 事件（返回、对接等）只保留还没发生、或刚过去不久的
    horizon = now - dt.timedelta(hours=6)
    future_events = []
    for e in events:
        try:
            e_dt = dt.datetime.fromisoformat(e["ts"])
        except Exception:  # noqa: BLE001
            continue
        if e_dt >= horizon:
            future_events.append(e)
    future_events.sort(key=lambda e: e["ts"])
    future_events = future_events[:3]

    data = {
        "fetchedAt": fetched,
        "sources": SOURCES,
        "events": future_events,
        "sections": sections,
    }
    # 存档保留内部字段，下次才能恢复分组
    archive_rows = [dict(r) for r in kept]
    return data, archive_rows, fetched


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="只打印，不写文件")
    args = ap.parse_args()

    wiki = fetch_wikitext()
    if len(wiki) < 500:
        print("抓取内容过短，放弃更新", file=sys.stderr)
        return 1

    this_year = dt.date.today().year
    events: list[dict] = []
    fresh = parse(wiki, [this_year, this_year + 1], events)
    if len(fresh) < 3:
        print(f"只解析到 {len(fresh)} 条，放弃更新", file=sys.stderr)
        return 1

    notes = load_notes()
    corrections = load_corrections()
    news = fetch_news()
    archived = load_archive()

    data, archive_rows, fetched = build(fresh, archived, notes, news, events, corrections)
    total = sum(len(s["rows"]) for s in data["sections"])
    if total == 0:
        print("解析结果为空，放弃更新", file=sys.stderr)
        return 1

    # 已发射但一条报道都没有的，是很可能的漏报：在日志里点名，别让它悄悄过去
    gaps = [
        r["mission"]
        for sec in data["sections"]
        for r in sec["rows"]
        if r.get("state") == "done"
        and not ((r.get("detail") or {}).get("news"))
    ]
    if gaps:
        print(
            "⚠ 已发射但没有报道，建议在 launch-notes.json 手工补："
            + "、".join(gaps),
            file=sys.stderr,
        )

    out = HEADER + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"

    if args.dry_run:
        sys.stdout.write(out)
        print(
            f"\n--- {total} 条｜新闻 {len(news)} 条｜存档 {len(archive_rows)} 条 ---",
            file=sys.stderr,
        )
        return 0

    with open(OUT, "w", encoding="utf-8") as f:
        f.write(out)

    os.makedirs(os.path.dirname(ARCHIVE), exist_ok=True)
    with open(ARCHIVE, "w", encoding="utf-8") as f:
        json.dump(
            {"updatedAt": fetched, "rows": archive_rows},
            f,
            ensure_ascii=False,
            indent=2,
        )

    print(f"已更新 {OUT}：{total} 条（新闻 {len(news)} 条）", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
