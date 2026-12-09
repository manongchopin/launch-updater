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
  "fetchedAt": "2026-12-09T18:13:31.000Z",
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
          "id": "遥感五十三号04-06 遥感五十六号16-18",
          "ts": "2026-12-10T07:27:00+08:00",
          "dateText": "12-10",
          "timeText": "07:27",
          "mission": "遥感五十三号04-06 遥感五十六号16-18",
          "rocket": "长征四号乙",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "遥感四十八号",
          "ts": "2026-12-11T11:10:00+08:00",
          "dateText": "12-11",
          "timeText": "11:10",
          "mission": "遥感四十八号",
          "rocket": "长征四号丙",
          "orbit": "极地轨道",
          "site": "太原",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "星网低轨31A-I",
          "ts": "2026-12-14T15:25:00+08:00",
          "dateText": "12-14",
          "timeText": "15:25",
          "mission": "星网低轨31A-I",
          "rocket": "长征十二号",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "航警推算",
          "level": "mid",
          "detail": {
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
          "id": "2星微厘空间03A-J吉利07A-H",
          "ts": "2026-12-17T11:00:00+08:00",
          "dateText": "12-17~22",
          "timeText": "11:00",
          "mission": "2星微厘空间03A-J吉利07A-H",
          "rocket": "力箭一号捷龙三号",
          "orbit": "近地轨道",
          "site": "海上平台",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "星网低轨32A-I",
          "ts": "2026-12-21T08:00:00+08:00",
          "dateText": "12-21~24",
          "timeText": "08:00",
          "mission": "星网低轨32A-I",
          "rocket": "长征八号甲",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "航警推算",
          "level": "mid",
          "detail": {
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
          "id": "风云四号M",
          "ts": "2026-12-24T00:00:00+08:00",
          "dateText": "12-24",
          "timeText": "",
          "mission": "风云四号M",
          "rocket": "长征三号乙",
          "orbit": "地球同步转移轨道",
          "site": "西昌",
          "basis": "待定",
          "level": "low",
          "detail": {
            "summary": "风云四号是中国第二代静止轨道气象卫星系列。M 星搭载微波探测载荷，用于全天候获取大气温度、湿度、风、云和降水等信息，弥补光学载荷受云层限制的不足。",
            "blocks": [
              {
                "title": "任务信息",
                "items": [
                  {
                    "k": "系列",
                    "v": "风云四号 · 第二代静止轨道气象卫星"
                  },
                  {
                    "k": "载荷定位",
                    "v": "微波探测，可穿透云层"
                  },
                  {
                    "k": "目标轨道",
                    "v": "地球同步转移轨道"
                  }
                ]
              }
            ]
          },
          "state": "upcoming",
          "confirmed": true
        },
        {
          "id": "星网低轨33A-I",
          "ts": "2026-12-29T00:00:00+08:00",
          "dateText": "12-29",
          "timeText": "",
          "mission": "星网低轨33A-I",
          "rocket": "长征十二号",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "待定",
          "level": "low",
          "detail": {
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
      "key": "done",
      "title": "已发射",
      "sub": "保留 7 天",
      "note": "发射后保留七天，期间会持续补充官方报道。",
      "rows": [
        {
          "id": "迪迩六号(B300-L03) 迪迩十一号(B300-F01)",
          "ts": "2026-12-02T19:56:00+08:00",
          "dateText": "12-02",
          "timeText": "19:56",
          "mission": "迪迩六号(B300-L03) 迪迩十一号(B300-F01)",
          "rocket": "快舟十一号",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "航警推算",
          "level": "mid",
          "detail": {
            "news": [
              {
                "title": "我国成功发射迪迩六号、迪迩十一号空间试验器组合体",
                "url": "http://news.cnr.cn/native/gd/20261203/t20261203_527890563.shtml",
                "source": "央视新闻",
                "date": "2026-12-03"
              },
              {
                "title": "我国成功发射迪迩六号、迪迩十一号空间试验器组合体",
                "url": "http://www1.xinhuanet.com/tech/20261202/d99c918ffd514c799cd216250b94bea9/c.html",
                "source": "新华网",
                "date": "2026-12-02"
              }
            ],
            "summary": "快舟十一号遥十从酒泉发射，把迪迩六号、迪迩十一号组成的空间试验器组合体送入预定轨道。这是快舟十一号的第 8 次飞行；两器由紫微科技研制，分别承担留轨与返回任务。",
            "blocks": [
              {
                "title": "任务信息",
                "items": [
                  {
                    "k": "迪迩六号",
                    "v": "B300-L03 · 留轨版"
                  },
                  {
                    "k": "迪迩十一号",
                    "v": "B300-F01 · 返回版"
                  },
                  {
                    "k": "轨道",
                    "v": "约 360 km · 倾角 41.5°"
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
