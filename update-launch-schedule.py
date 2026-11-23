#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""更新 /world/ 的航天发射预告数据。

做三件事：
  1. 抓维基百科「中国运载火箭发射列表」的当年 + 次年未来发射任务表
  2. 解析成 launch-schedule-data.js 需要的结构
  3. 覆盖写入 shanghai-guobao/web/launch-schedule-data.js

用法：
  python3 update-launch-schedule.py              # 写入文件
  python3 update-launch-schedule.py --dry-run    # 只打印，不写文件

抓不到时直接退出，不会把线上数据覆盖成空。
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import ssl
import sys
import urllib.parse
import urllib.request

WIKI_API_MIRROR = "https://zh.wikipedia.org/w/index.php"
PAGE = "中国运载火箭发射列表"
# 默认输出到网站仓库里的数据文件；GitHub Actions 里用 LAUNCH_OUT 指到临时目录
HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_OUT = os.path.join(os.path.dirname(HERE), "shanghai-guobao", "web", "launch-schedule-data.js")
OUT = os.environ.get("LAUNCH_OUT") or DEFAULT_OUT
UA = "chopinfisher-launch-schedule/1.0 (https://chopinfisher.com/; personal site)"

# 载人任务日期的可信度更高：官方通常提前公布日期，只有时刻来自航行通告
CREW_PREFIX = ("神舟", "梦舟")

SOURCES = [
    {"label": "中国载人航天工程办公室", "url": "https://www.cmse.gov.cn/"},
    {"label": "交通运输部海事局 · 航行警告", "url": "https://www.msa.gov.cn/"},
    {"label": "国家航天局", "url": "https://www.cnsa.gov.cn/"},
]

HEADER = """/* 航天发射预告：数据（由 update-launch-schedule.py 自动生成，不要手改）
   页面：launch-schedule.html
   逻辑：assets/launch-schedule.js

   行字段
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

   fetchedAt 是生成时间，不是发射时间。 */

window.LAUNCH_SCHEDULE = """


CA_CANDIDATES = (
    "/etc/ssl/cert.pem",
    "/etc/pki/tls/certs/ca-bundle.crt",
    "/etc/ssl/certs/ca-certificates.crt",
)


def fetch_wikitext() -> str:
    """抓维基百科页面源码。

    python.org 的 macOS 版 Python 不带根证书，默认校验会失败，
    所以把系统 CA 包一起试一遍。
    """
    q = urllib.parse.urlencode({"action": "raw", "title": PAGE})
    url = f"{WIKI_API_MIRROR}?{q}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})

    cafiles: list[str | None] = [None]
    cafiles += [ca for ca in CA_CANDIDATES if os.path.exists(ca)]

    last: Exception | None = None
    for ca in cafiles:
        try:
            ctx = ssl.create_default_context(cafile=ca) if ca else ssl.create_default_context()
            with urllib.request.urlopen(req, timeout=30, context=ctx) as r:
                return r.read().decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001 - 逐个 CA 试，最后统一报错
            last = e
    raise RuntimeError(f"抓取失败：{last}")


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
    """按标题切块，只保留标题是纯年份的章节（如 === 2026 ===）。

    遇到任意级别的下一个标题就收尾，避免把后面的统计表一起吞进来。
    """
    heading = re.compile(r"^={2,6}\s*.*?\s*={2,6}\s*$")
    year_head = re.compile(r"^={2,6}\s*(\d{4})\s*={2,6}\s*$")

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
        # colspan 行是分组标题，不是数据行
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


DATE_RE = re.compile(r"(\d{4})\s*年\s*(?:(\d{1,2})\s*月)?(?:\s*(\d{1,2})\s*(?:-\s*(\d{1,2}))?\s*日)?")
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


def norm_mission(s: str) -> str:
    s = re.sub(r"(载人飞船|货运飞船|运载火箭)$", "", s).strip()
    return s or "—"


def parse(text: str, years: list[int]) -> list[dict]:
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
            mission = norm_mission(mission)
            orbit = orbit.strip()
            if "返回舱" in mission or "返回轨道" in orbit:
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

            # 区间日期只给出月份时，用 1 号占位
            day = dd_i or 1
            if dd_i and dd2:
                date_text = f"{mm_i:02d}-{dd_i:02d}~{int(dd2):02d}"
            elif dd_i:
                date_text = f"{mm_i:02d}-{dd_i:02d}"
            else:
                date_text = f"{mm_i:02d} 月"
                time_text = ""

            iso = f"{int(yy):04d}-{mm_i:02d}-{day:02d}T{hh:02d}:{mi:02d}:00+08:00"

            near = group == "near"
            basis, level = ("航警推算", "mid") if near else ("待定", "low")
            tag = None

            if near and mission.startswith(CREW_PREFIX):
                basis, level, tag = "官方 + 航警", "high", "载人"
            if "首飞" in mission or "首飞" in rocket:
                tag = "首飞"

            rows.append(
                {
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
                    "_hasDay": dd_i is not None,
                }
            )
    return rows


def build(rows: list[dict]) -> dict:
    today = dt.date.today()
    # 已经过去一天以上的不再列出
    keep = [r for r in rows if dt.date.fromisoformat(r["ts"][:10]) >= today - dt.timedelta(days=1)]

    near = sorted([r for r in keep if r["_near"]], key=lambda r: r["ts"])
    later = sorted(
        [r for r in keep if not r["_near"] and r["_hasDay"]], key=lambda r: r["ts"]
    )

    def clean(rs):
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
                "note": "时刻由航行通告反推，可能在临射前微调；实际发射以官方公告为准。",
                "rows": clean(near),
            }
        )
    if later:
        sections.append(
            {
                "key": "later",
                "title": "稍后任务",
                "sub": "日期或时刻待确认",
                "note": "官方只给出日期或日期区间，时刻尚未确定；倒计时按最早可能时间估算。",
                "rows": clean(later),
            }
        )

    return {
        "fetchedAt": dt.datetime.now(dt.timezone.utc)
        .replace(microsecond=0)
        .isoformat()
        .replace("+00:00", ".000Z"),
        "sources": SOURCES,
        "sections": sections,
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="只打印，不写文件")
    args = ap.parse_args()

    wiki = fetch_wikitext()
    if len(wiki) < 500:
        print("抓取内容过短，放弃更新", file=sys.stderr)
        return 1

    this_year = dt.date.today().year
    rows = parse(wiki, [this_year, this_year + 1])
    if len(rows) < 3:
        print(f"只解析到 {len(rows)} 条，放弃更新", file=sys.stderr)
        return 1

    data = build(rows)
    total = sum(len(s["rows"]) for s in data["sections"])
    if total == 0:
        print("解析结果为空，放弃更新", file=sys.stderr)
        return 1

    out = HEADER + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"

    if args.dry_run:
        sys.stdout.write(out)
        print(f"\n--- 共 {total} 条 ---", file=sys.stderr)
        return 0

    with open(OUT, "w", encoding="utf-8") as f:
        f.write(out)
    print(f"已更新 {OUT}：{total} 条", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
