# 航天发射预告 · 数据更新器

每 2 小时抓一次中国航天发射计划，生成 `launch-schedule-data.js`，通过 SSH 推送到
`120.55.164.115:/var/www/chopinfisher/world/`。网站的 `launch-schedule.html` 读这个文件。

## 一次运行做四件事

1. 抓维基百科「中国运载火箭发射列表」，解析当年 + 次年的未来发射任务
2. 抓两个官方新闻源（载人航天办公室、航天科技集团），按任务名匹配成「相关报道」
3. 合并 `launch-notes.json` 里人工维护的背景资料（乘组、简介、时间轴）
4. 生成数据文件，并维护一份 7 天存档

## 为什么必须跑在境外

用户常驻上海。`zh.wikipedia.org` 在上海连不上，所以抓取这一步**不能**跑在用户机器或 ECS 上。
GitHub Actions 的 runner 在境外，正好承担这一步。推送方向是「境外 → 境内」，
ECS 不需要任何出境能力。

访客侧完全不出境：页面读的是同域文件。

## 仓库内容

```
update-launch-schedule.py                       抓取 + 解析 + 生成
launch-notes.json                               人工维护的背景资料，自动更新不会覆盖
.github/workflows/update-launch-schedule.yml    每 2 小时运行一次
data/launch-archive.json                        自动生成的 7 天存档，不要手改
data/launch-schedule-data.js                    每次生成的留档
```

## 7 天保留是怎么实现的

维基百科会把**已发射**的任务从未来表里移走。如果只依赖维基，发射当天这条任务就会消失。

所以脚本自己存档：每次运行把当前所有条目写进 `data/launch-archive.json`，
下次运行先读存档、再合并新数据。这样任务离开维基之后，仍能继续保留 7 天，
期间的官方报道也会持续追加。

**注意：`data/launch-archive.json` 不要删除。** 删了之后，正在保留期内的已发射任务会一次性丢失。

## 给新任务补背景

新任务出现时，在 `launch-notes.json` 的 `entries` 里加一条即可：

```json
{
  "match": ["神舟二十五", "神二十五"],
  "summary": "一段 150–200 字的背景，讲清楚这次任务为什么值得看。",
  "crew": [
    { "name": "某某", "role": "指令长" }
  ],
  "timeline": [
    { "date": "11-20", "text": "船箭组合体转运至发射区" }
  ],
  "blocks": [
    {
      "title": "乘组轮换",
      "items": [
        { "k": "上行", "v": "某某、某某" },
        { "k": "下行", "v": "某某" }
      ]
    }
  ]
}
```

- `match` 是匹配关键词，任意一个出现在任务名里就算命中
- `crew` / `timeline` / `blocks` 都可以不写；`blocks` 是任意「标题 + 键值列表」，按顺序渲染
- 写了就会出现在灯箱里；没写的任务，灯箱只显示自动抓到的火箭、发射场、轨道和报道

## 一次性配置（已完成，留档备查）

1. 私有仓库 `launch-updater`
2. 生成 ed25519 密钥，公钥加到 ECS 的 `/root/.ssh/authorized_keys`
3. GitHub Secrets：`ECS_HOST`、`ECS_SSH_KEY`

## 维护注意

1. **定时任务会被 GitHub 自动停用**：仓库连续 60 天没有提交时。workflow 每次会自动提交
   `data/`，正常情况下不会触发；如果真被停用了，Actions 页面点一下 Enable。
2. **schedule 不是精确时间**：GitHub 高峰期可能延迟几十分钟。2 小时一次的频率下无影响。
3. **新闻源有两个**：
   - 中国载人航天工程办公室（带日期）：覆盖神舟、天舟
   - 中国航天科技集团要闻（无日期，按页面顺序）：覆盖长二丁、长六甲等所有 CASC 火箭

   两个源合并后按标题去重。航天科技集团的列表页混着党建、院厂新闻，
   所以用 `LAUNCH_WORDS` 做了一层关键词过滤。要再加源，在 `fetch_news()` 里追加，
   注意每个站的列表页结构不同，需要单独写解析。
4. **版权**：只抓标题 + 链接 + 来源，不复制正文。背景文字由人工撰写。
5. **缓存**：站点 Nginx 给 `.js` 设了 7 天缓存。`launch-schedule.html` 里用
   `?v=<时间戳>` 读数据文件绕开了它；但如果改了 `assets/launch-schedule.js` / `.css` 本身，
   要把 HTML 里的版本号换成新日期（例如 `?v=20261124`）。
6. **解析规则依赖维基的 wikitext 表格结构**。若那边改版，脚本会解析出 0 条并安全退出，
   线上文件保持不变。此时需要对照表格调整 `table_rows()` / `parse()`。
