/* 航天发射预告：数据（由 update-launch-schedule.py 自动生成，不要手改）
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

window.LAUNCH_SCHEDULE = {
  "fetchedAt": "2026-12-24T18:13:50.000Z",
  "sources": [
    {
      "label": "中国载人航天工程办公室",
      "url": "https://www.cmse.gov.cn/"
    },
    {
      "label": "交通运输部海事局 · 航行警告",
      "url": "https://www.msa.gov.cn/"
    },
    {
      "label": "国家航天局",
      "url": "https://www.cnsa.gov.cn/"
    },
    {
      "label": "中国航天科技集团",
      "url": "https://www.spacechina.com/"
    },
    {
      "label": "中国航天科技集团 · 发射序号",
      "url": "https://www.spacechina.com/n25/n142/n152/n657792/c3556658/content.html"
    },
    {
      "label": "Launch Library 2",
      "url": "https://thespacedevs.com/llapi"
    },
    {
      "label": "新华网",
      "url": "http://www.news.cn/"
    },
    {
      "label": "科技日报",
      "url": "https://www.stdaily.com/"
    }
  ],
  "events": [],
  "sections": [
    {
      "key": "near",
      "title": "近期发射",
      "sub": "时刻已定 · 北京时间",
      "note": "时刻由航行通告反推，可能在临射前微调；实际发射以官方公告为准。点击任意一行查看详情。",
      "rows": [
        {
          "id": "遥感五十六号16-21",
          "ts": "2026-12-26T19:40:00+08:00",
          "dateText": "12-26",
          "timeText": "19:40",
          "mission": "遥感五十六号16-21",
          "rocket": "长征四号乙",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "航警推算",
          "level": "mid",
          "detail": {
            "news": [
              {
                "title": "我国成功发射遥感五十六号22-27星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10822520/content.html",
                "source": "国家航天局",
                "date": "2026-12-10"
              }
            ]
          },
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "吉利07A-L",
          "ts": "2026-12-27T08:50:00+08:00",
          "dateText": "12-27",
          "timeText": "08:50",
          "mission": "吉利07A-L",
          "rocket": "捷龙三号",
          "orbit": "近地轨道",
          "site": "黄海 · 海阳近海",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "星网低轨33A-I",
          "ts": "2027-01-16T23:00:00+08:00",
          "dateText": "01-16~20",
          "timeText": "23:00",
          "mission": "星网低轨33A-I",
          "rocket": "长征十二号",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "航警推算",
          "level": "mid",
          "detail": {
            "news": [
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "我国成功发射卫星互联网低轨32组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10829720/content.html",
                "source": "国家航天局",
                "date": "2026-12-21"
              },
              {
                "title": "我国成功发射卫星互联网低轨31组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10827680/content.html",
                "source": "国家航天局",
                "date": "2026-12-16"
              }
            ],
            "summary": "卫星互联网低轨星座的组网批次之一，由长征十二号在海南商业航天发射场发射，用于构建低轨宽带通信网络。此前的 29 组卫星于 2026-11-09 由同一型火箭、在同一发射场送入轨道。",
            "blocks": [
              {
                "title": "此前批次",
                "items": [
                  {
                    "k": "低轨 29 组",
                    "v": "2026-11-09 04:24 · 长征十二号 · 海南商业航天发射场"
                  }
                ]
              }
            ]
          },
          "state": "upcoming",
          "confirmed": true
        }
      ]
    },
    {
      "key": "later",
      "title": "稍后任务",
      "sub": "日期或时刻待确认",
      "note": "官方只给出日期或日期区间，时刻尚未确定；倒计时按最早可能时间估算。",
      "rows": [
        {
          "id": "云遥二号",
          "ts": "2027-01-13T00:00:00+08:00",
          "dateText": "01-13",
          "timeText": "",
          "mission": "云遥二号",
          "rocket": "智神星一号",
          "orbit": "太阳同步轨道",
          "site": "酒泉",
          "basis": "待定",
          "level": "low",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "星网低轨34A-I",
          "ts": "2027-01-20T00:00:00+08:00",
          "dateText": "01-20",
          "timeText": "",
          "mission": "星网低轨34A-I",
          "rocket": "长征八号甲",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "待定",
          "level": "low",
          "detail": {
            "news": [
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "我国成功发射卫星互联网低轨32组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10829720/content.html",
                "source": "国家航天局",
                "date": "2026-12-21"
              },
              {
                "title": "我国成功发射卫星互联网低轨31组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10827680/content.html",
                "source": "国家航天局",
                "date": "2026-12-16"
              }
            ],
            "summary": "卫星互联网低轨星座的组网批次之一，由长征十二号在海南商业航天发射场发射，用于构建低轨宽带通信网络。此前的 29 组卫星于 2026-11-09 由同一型火箭、在同一发射场送入轨道。",
            "blocks": [
              {
                "title": "此前批次",
                "items": [
                  {
                    "k": "低轨 29 组",
                    "v": "2026-11-09 04:24 · 长征十二号 · 海南商业航天发射场"
                  }
                ]
              }
            ]
          },
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "遥感五十号06",
          "ts": "2027-01-21T00:00:00+08:00",
          "dateText": "01-21",
          "timeText": "",
          "mission": "遥感五十号06",
          "rocket": "长征六号甲",
          "orbit": "高逆行轨道",
          "site": "太原",
          "basis": "待定",
          "level": "low",
          "detail": {
            "news": [
              {
                "title": "我国成功发射遥感五十号05星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10829760/content.html",
                "source": "国家航天局",
                "date": "2026-12-19"
              },
              {
                "title": "我国成功发射遥感五十号05星",
                "url": "https://www.stdaily.com/web/gdxw/2026-12/19/content_632739.html",
                "source": "科技日报",
                "date": "2026-12-19"
              },
              {
                "title": "我国成功发射遥感五十号05星",
                "url": "https://www.stdaily.com/web/gdxw/2026-12/19/content_632731.html",
                "source": "科技日报",
                "date": "2026-12-19"
              },
              {
                "title": "长六改火箭成功发射遥感五十号05星",
                "url": "https://www.spacechina.com/n25/n2014789/n2014804/c4785563/content.html",
                "source": "中国航天科技集团"
              },
              {
                "title": "长六改火箭成功发射遥感五十号05星",
                "url": "https://mp.weixin.qq.com/s/_mc1cU0JVJwY_SXDpj8-Ig",
                "source": "科技日报"
              }
            ],
            "summary": "遥感五十号属于中国遥感系列卫星。同系列 03 星于 2026-10-23 由长征六号改在太原发射时，官方说明其「主要用于国土普查、农作物估产和防灾减灾等领域」；本次发射的是 04 星。",
            "blocks": [
              {
                "title": "遥感五十号系列",
                "items": [
                  {
                    "k": "03 星",
                    "v": "2026-10-23 · 太原 · 长征六号改 · 成功"
                  },
                  {
                    "k": "04 星",
                    "v": "本次任务"
                  }
                ]
              }
            ]
          },
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "遥感四十九号02A-C",
          "ts": "2027-01-21T00:00:00+08:00",
          "dateText": "01-21",
          "timeText": "",
          "mission": "遥感四十九号02A-C",
          "rocket": "长征二号丁",
          "orbit": "近地轨道",
          "site": "西昌",
          "basis": "待定",
          "level": "low",
          "detail": {
            "summary": "遥感四十九号01组卫星主要用于科学试验、国土资源普查、农产品估产和防灾减灾等领域（新华社口径）。此次发射是长征系列运载火箭的第 681 次飞行。"
          },
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "星网低轨35A-I",
          "ts": "2027-01-24T00:00:00+08:00",
          "dateText": "01-24",
          "timeText": "",
          "mission": "星网低轨35A-I",
          "rocket": "长征十二号",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "待定",
          "level": "low",
          "detail": {
            "news": [
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "我国成功发射卫星互联网低轨32组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10829720/content.html",
                "source": "国家航天局",
                "date": "2026-12-21"
              },
              {
                "title": "我国成功发射卫星互联网低轨31组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10827680/content.html",
                "source": "国家航天局",
                "date": "2026-12-16"
              }
            ],
            "summary": "卫星互联网低轨星座的组网批次之一，由长征十二号在海南商业航天发射场发射，用于构建低轨宽带通信网络。此前的 29 组卫星于 2026-11-09 由同一型火箭、在同一发射场送入轨道。",
            "blocks": [
              {
                "title": "此前批次",
                "items": [
                  {
                    "k": "低轨 29 组",
                    "v": "2026-11-09 04:24 · 长征十二号 · 海南商业航天发射场"
                  }
                ]
              }
            ]
          },
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "天舟十一号",
          "ts": "2027-05-10T00:00:00+08:00",
          "dateText": "05-10",
          "timeText": "",
          "mission": "天舟十一号",
          "rocket": "长征七号",
          "orbit": "近地轨道",
          "site": "文昌",
          "basis": "待定",
          "level": "low",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "神舟二十五号",
          "ts": "2027-05-29T00:00:00+08:00",
          "dateText": "05-29",
          "timeText": "",
          "mission": "神舟二十五号",
          "rocket": "长征二号己",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "待定",
          "level": "low",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "神舟二十六号",
          "ts": "2027-11-30T00:00:00+08:00",
          "dateText": "11-30",
          "timeText": "",
          "mission": "神舟二十六号",
          "rocket": "长征二号己",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "待定",
          "level": "low",
          "state": "upcoming",
          "confirmed": true
        }
      ]
    },
    {
      "key": "done",
      "title": "已发射",
      "sub": "保留 7 天",
      "note": "发射后保留七天，期间会持续补充官方报道。",
      "rows": [
        {
          "id": "遥感五十一号01-03星",
          "ts": "2026-12-24T22:27:00+08:00",
          "dateText": "12-24",
          "timeText": "22:27",
          "mission": "遥感五十一号01-03星",
          "rocket": "长征二号丙",
          "orbit": "近地轨道",
          "site": "西昌",
          "basis": "LL2 确认",
          "level": "high",
          "state": "done",
          "confirmed": true
        },
        {
          "id": "CentiSpace-1 Group 07-01 & 02",
          "ts": "2026-12-22T02:37:00+08:00",
          "dateText": "12-22",
          "timeText": "02:37",
          "mission": "CentiSpace-1 Group 07-01 & 02",
          "rocket": "快舟一号甲",
          "orbit": "",
          "site": "酒泉",
          "basis": "LL2 确认",
          "level": "high",
          "state": "done",
          "confirmed": true
        },
        {
          "id": "卫星互联网低轨32组卫星",
          "ts": "2026-12-21T08:46:00+08:00",
          "dateText": "12-21",
          "timeText": "08:46",
          "mission": "卫星互联网低轨32组卫星",
          "rocket": "长征八号甲",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "官方确认",
          "level": "high",
          "detail": {
            "news": [
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        11.34亿人“在线” 互联网发展呈现新图景",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-24"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.news.cn/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "镜观中国·年度记忆丨科技，承载向上向善的力量（组图） 老字号焕“新”颜，走进郑福兰堂 我国成功发射卫星互联网低轨31组卫星 WorkBuddy开放平台上线第三方应用分享能力 不建大团队，OPC如何帮企业用AI？ 航天高新科技成果亮相中国航展 《人工智能赋能重点行业实践报告（2026）》发布 WorkBuddy宣布接入苹果“办公三件套” 月球正面、背面月壤同框亮相中国航展 特惠促销进行中，速来抢购!        工业和信息化部：强化电子信息产业重点领域标准供给",
                "url": "http://www.xinhuanet.com/tech/20261223/b89d2206ca78491395dbaf4ca51cd9df/c.html",
                "source": "新华网",
                "date": "2026-12-23"
              },
              {
                "title": "我国成功发射卫星互联网低轨32组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10829720/content.html",
                "source": "国家航天局",
                "date": "2026-12-21"
              },
              {
                "title": "我国成功发射卫星互联网低轨31组卫星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10827680/content.html",
                "source": "国家航天局",
                "date": "2026-12-16"
              }
            ],
            "summary": "卫星互联网低轨星座的组网批次之一，由长征十二号在海南商业航天发射场发射，用于构建低轨宽带通信网络。此前的 29 组卫星于 2026-11-09 由同一型火箭、在同一发射场送入轨道。",
            "blocks": [
              {
                "title": "此前批次",
                "items": [
                  {
                    "k": "低轨 29 组",
                    "v": "2026-11-09 04:24 · 长征十二号 · 海南商业航天发射场"
                  }
                ]
              }
            ]
          },
          "state": "done",
          "confirmed": true
        },
        {
          "id": "遥感五十号05星",
          "ts": "2026-12-19T01:12:00+08:00",
          "dateText": "12-19",
          "timeText": "01:12",
          "mission": "遥感五十号05星",
          "rocket": "长征六号甲",
          "orbit": "高逆行轨道",
          "site": "太原",
          "basis": "官方确认",
          "level": "high",
          "detail": {
            "news": [
              {
                "title": "我国成功发射遥感五十号05星",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10829760/content.html",
                "source": "国家航天局",
                "date": "2026-12-19"
              },
              {
                "title": "我国成功发射遥感五十号05星",
                "url": "https://www.stdaily.com/web/gdxw/2026-12/19/content_632739.html",
                "source": "科技日报",
                "date": "2026-12-19"
              },
              {
                "title": "我国成功发射遥感五十号05星",
                "url": "https://www.stdaily.com/web/gdxw/2026-12/19/content_632731.html",
                "source": "科技日报",
                "date": "2026-12-19"
              },
              {
                "title": "长六改火箭成功发射遥感五十号05星",
                "url": "https://www.spacechina.com/n25/n2014789/n2014804/c4785563/content.html",
                "source": "中国航天科技集团"
              },
              {
                "title": "长六改火箭成功发射遥感五十号05星",
                "url": "https://mp.weixin.qq.com/s/_mc1cU0JVJwY_SXDpj8-Ig",
                "source": "科技日报"
              }
            ],
            "summary": "遥感五十号属于中国遥感系列卫星。同系列 03 星于 2026-10-23 由长征六号改在太原发射时，官方说明其「主要用于国土普查、农作物估产和防灾减灾等领域」；本次发射的是 04 星。",
            "blocks": [
              {
                "title": "遥感五十号系列",
                "items": [
                  {
                    "k": "03 星",
                    "v": "2026-10-23 · 太原 · 长征六号改 · 成功"
                  },
                  {
                    "k": "04 星",
                    "v": "本次任务"
                  }
                ]
              }
            ]
          },
          "state": "done",
          "confirmed": true
        }
      ]
    }
  ]
};
