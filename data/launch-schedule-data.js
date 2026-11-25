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
  "fetchedAt": "2026-11-25T00:53:27.000Z",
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
    }
  ],
  "sections": [
    {
      "key": "near",
      "title": "近期发射",
      "sub": "时刻已定 · 北京时间",
      "note": "时刻由航行通告反推，可能在临射前微调；实际发射以官方公告为准。点击任意一行查看详情。",
      "rows": [
        {
          "id": "试验三十号05-06",
          "ts": "2026-11-26T17:38:00+08:00",
          "dateText": "11-26",
          "timeText": "17:38",
          "mission": "试验三十号05-06",
          "rocket": "长征二号丁",
          "orbit": "近地轨道",
          "site": "西昌",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming"
        },
        {
          "id": "遥感五十号04",
          "ts": "2026-11-27T21:01:00+08:00",
          "dateText": "11-27",
          "timeText": "21:01",
          "mission": "遥感五十号04",
          "rocket": "长征六号甲",
          "orbit": "太阳同步轨道",
          "site": "太原",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming"
        },
        {
          "id": "中科卫星12-13",
          "ts": "2026-11-29T11:54:00+08:00",
          "dateText": "11-29",
          "timeText": "11:54",
          "mission": "中科卫星12-13",
          "rocket": "长征六号丙",
          "orbit": "太阳同步轨道",
          "site": "太原",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming"
        },
        {
          "id": "海上首飞 3星",
          "ts": "2026-12-01T09:40:00+08:00",
          "dateText": "12-01",
          "timeText": "09:40",
          "mission": "海上首飞 3星",
          "rocket": "力箭一号",
          "orbit": "太阳同步轨道",
          "site": "南海 · 江门近海",
          "basis": "航警推算",
          "level": "mid",
          "tag": "首飞",
          "state": "upcoming"
        },
        {
          "id": "迪迩六号(B300-L03) 迪迩十一号(B300-F01)",
          "ts": "2026-12-01T17:00:00+08:00",
          "dateText": "12-01~05",
          "timeText": "17:00",
          "mission": "迪迩六号(B300-L03) 迪迩十一号(B300-F01)",
          "rocket": "快舟十一号",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming"
        },
        {
          "id": "星网低轨31A-I",
          "ts": "2026-12-10T16:00:00+08:00",
          "dateText": "12-10~13",
          "timeText": "16:00",
          "mission": "星网低轨31A-I",
          "rocket": "长征十二号",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "航警推算",
          "level": "mid",
          "state": "upcoming"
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
          "ts": "2026-12-06T00:00:00+08:00",
          "dateText": "12-06",
          "timeText": "",
          "mission": "风云四号M",
          "rocket": "长征三号乙",
          "orbit": "地球同步转移轨道",
          "site": "西昌",
          "basis": "待定",
          "level": "low",
          "state": "upcoming"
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
          "id": "神舟二十四号",
          "ts": "2026-11-25T08:18:00+08:00",
          "dateText": "11-25",
          "timeText": "08:18",
          "mission": "神舟二十四号",
          "rocket": "长征二号F",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "官方 + 航警",
          "level": "high",
          "tag": "载人",
          "detail": {
            "summary": "中国空间站首次迎来外籍航天员。神舟二十四号乘组由汤洪波、武毅与巴基斯坦载荷专家穆罕默德·齐尚·阿里组成，汤洪波担任指令长。本次任务同时完成乘组轮换：神舟二十三号乘组部分成员将乘返回舱下行，一名航天员转入长期驻留。",
            "crew": [
              {
                "name": "汤洪波",
                "role": "指令长"
              },
              {
                "name": "武毅",
                "role": "航天飞行工程师"
              },
              {
                "name": "穆罕默德·齐尚·阿里",
                "role": "载荷专家 · 巴基斯坦"
              }
            ],
            "timeline": [
              {
                "date": "05-24",
                "text": "神舟二十三号发射，首位来自香港的航天员黎家盈进入空间站"
              },
              {
                "date": "11-07",
                "text": "神舟二十四号任务标识发布，确认巴基斯坦航天员参加"
              },
              {
                "date": "11-17",
                "text": "神舟二十四号船箭组合体垂直转运至发射区"
              },
              {
                "date": "11-24",
                "text": "乘组公布，与中外媒体见面；发布会说明轮换与返回安排"
              },
              {
                "date": "11-25",
                "text": "神舟二十四号发射（计划）"
              },
              {
                "date": "11-30",
                "text": "神舟二十三号返回舱着陆东风着陆场，张志远、黎家盈与齐尚·阿里返回（预计）"
              }
            ],
            "news": [
              {
                "title": "神舟二十四号载人飞行任务航天员乘组出征仪式在酒泉卫星发射中心举行",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261125_57886.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-25"
              },
              {
                "title": "神舟二十四号载人飞行任务新闻发布会召开",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261124_57876.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-24"
              },
              {
                "title": "官方发布！神舟二十四号飞行乘组简介来了！",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261123_57873.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-24"
              },
              {
                "title": "执行神舟二十四号载人飞行任务的航天员乘组确定 “天宫”将迎来首位外籍航天员",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261123_57872.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-24"
              },
              {
                "title": "神舟二十四号船箭组合体转运至发射区 计划近日择机实施发射",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261117_57861.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-17"
              },
              {
                "title": "神舟二十四号载人飞行任务标识发布",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261106_57849.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-07"
              }
            ],
            "blocks": [
              {
                "title": "乘组轮换",
                "items": [
                  {
                    "k": "上行 · 神舟二十四号",
                    "v": "汤洪波、武毅、穆罕默德·齐尚·阿里"
                  },
                  {
                    "k": "下行 · 神舟二十三号",
                    "v": "张志远、黎家盈、穆罕默德·齐尚·阿里"
                  },
                  {
                    "k": "继续驻留",
                    "v": "汤洪波、武毅、朱杨柱"
                  }
                ]
              },
              {
                "title": "神舟二十三号",
                "items": [
                  {
                    "k": "发射",
                    "v": "2026-05-24 23:08 · 酒泉"
                  },
                  {
                    "k": "乘组",
                    "v": "朱杨柱（指令长）、张志远、黎家盈"
                  },
                  {
                    "k": "返回",
                    "v": "东风着陆场 · 预计 11-30 05:06–06:36"
                  }
                ]
              }
            ]
          },
          "state": "done"
        }
      ]
    }
  ]
};
