# 航天发射预告 · 数据更新器

每天自动抓一次中国航天发射计划，生成 `launch-schedule-data.js`，并通过 SSH 推送到
`120.55.164.115:/var/www/chopinfisher/world/`。网站的 `launch-schedule.html` 读这个文件。

## 为什么必须跑在境外

用户常驻上海。`zh.wikipedia.org` 在上海连不上，所以抓取这一步**不能**跑在用户机器或这台 ECS 上。
GitHub Actions 的 runner 在境外，正好承担这一步。推送方向是「境外 → 境内」，
ECS 不需要任何出境能力。

访客侧完全不出境：页面读的是同域文件。

## 仓库内容

```
update-launch-schedule.py                 抓取 + 解析 + 生成
.github/workflows/update-launch-schedule.yml   每天 22:10 UTC 跑一次
```

`data/` 目录由 workflow 自动创建，存每次生成结果的留档，也用来避免仓库 60 天无提交被停用定时任务。

## 一次性配置

### 1. 建私有仓库并推送

在 GitHub 新建**私有**仓库 `launch-updater`（不要和网站源码仓库混在一起），然后：

```bash
cd /Users/chopinfisher/Documents/deepseek-harness/default-workspace/launch-updater
git init -b main
git add .
git commit -m "init: 航天发射预告数据更新"
git remote add origin git@github.com:<GitHub 用户名>/launch-updater.git
git push -u origin main
```

### 2. 生成一对专用密钥

```bash
ssh-keygen -t ed25519 -f /tmp/gh-actions-deploy -N "" -C "github-actions@chopinfisher"
```

### 3. 公钥装到服务器

沿用现有的 root 登录方式（部署脚本用的也是 root）：

```bash
PUB=$(cat /tmp/gh-actions-deploy.pub)
ssh -i /Users/chopinfisher/Documents/deepseek-harness/default-workspace/.ssh/chopinfisher_server \
    -o StrictHostKeyChecking=no root@120.55.164.115 \
    "grep -qF '$PUB' /root/.ssh/authorized_keys 2>/dev/null || echo 'restrict $PUB' >> /root/.ssh/authorized_keys"
```

### 4. 填两个 GitHub Secrets

仓库 → Settings → Secrets and variables → Actions：

| 名称 | 值 |
|---|---|
| `ECS_HOST` | `120.55.164.115` |
| `ECS_SSH_KEY` | `/tmp/gh-actions-deploy` 的**全部内容**（含 `BEGIN` / `END` 两行） |

填完立刻删掉本地私钥：

```bash
rm -f /tmp/gh-actions-deploy
```

### 5. 手动跑一次

仓库 → Actions → 「更新航天发射预告」→ Run workflow。

### 6. 验证

```bash
curl -s https://chopinfisher.com/world/launch-schedule-data.js | head -22 | tail -2
```

应能看到 `"fetchedAt": "..."`，且时间是刚刚。

## 失败时会发生什么

- 抓取失败、或解析出的条目少于 3 条：脚本以非零退出，**后续步骤不执行，线上文件保持原样**
- 语法检查不过：同样中止，不会推坏文件
- 推到服务器用的是 `mv` 原子替换，不会出现半截文件
- 推送成功后才会做留档提交

页面在没有新数据时会继续显示上一版，并显示它的更新时间。这是设计好的降级行为，
不是故障。

## 维护注意

1. **定时任务会被 GitHub 自动停用**：仓库连续 60 天没有提交时。workflow 每天会自动提交
   `data/`，正常情况下不会触发；如果真被停用了，Actions 页面点一下 Enable 即可。
2. **schedule 不是精确时间**：GitHub 高峰期可能延迟几十分钟，天级更新无影响。
3. **数据源是维基百科**的二手整理，页面已标注来源。个人非商业站点风险很低。
   如果要更干净，只能自己做航行通告解析，不是现在的范围。
4. **缓存**：站点 Nginx 给 `.js` 设了 7 天缓存。`launch-schedule.html` 里用
   `?v=<时间戳>` 读数据文件绕开了它，所以数据能立刻生效；
   但如果以后改了 `assets/launch-schedule.js` / `.css` 本身，要在 HTML 里加版本参数。
5. 解析规则依赖维基的 wikitext 表格结构。样式若改动，脚本会解析出 0 条并安全退出，
   需要重新对照表格调整 `table_rows()` / `parse()`。

## 另外一件事（不在本仓库）

网站那边还需要在 `bookmarks.html` 的 `bm-shelf-wrap` 里加一张入口卡片，
代码由页面作者提供。在那之前，`/world/launch-schedule.html` 可以直连访问，但站点上没有入口。
