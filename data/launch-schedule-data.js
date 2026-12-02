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
  "fetchedAt": "2026-12-02T06:13:30.000Z",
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
            "summary": "紫微科技研制的两艘小型飞船：迪迩六号（B300-L03，留轨版）与迪迩十一号（B300-F01，返回版）。两者计划由快舟十一号发射，运行在约 360 公里、倾角 41.5° 的近地轨道，发射总质量约 1400 千克。",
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
          "state": "upcoming",
          "confirmed": true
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
          "ts": "2026-12-06T00:00:00+08:00",
          "dateText": "12-06",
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
          "id": "星网低轨32A-I",
          "ts": "2026-12-21T00:00:00+08:00",
          "dateText": "12-21",
          "timeText": "",
          "mission": "星网低轨32A-I",
          "rocket": "长征八号甲",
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
          "id": "天罡系统01组",
          "ts": "2026-12-01T09:49:00+08:00",
          "dateText": "12-01",
          "timeText": "09:49",
          "mission": "天罡系统01组",
          "rocket": "力箭一号",
          "orbit": "太阳同步轨道",
          "site": "广东 · 阳江近海",
          "basis": "航警推算",
          "level": "mid",
          "tag": "首飞",
          "detail": {
            "news": [
              {
                "title": "“一箭3星” 力箭一号首次海上发射任务取得成功",
                "url": "http://www.news.cn/tech/20261202/4ef73363351448388cf860f9c80a7ed0/c.html",
                "source": "新华网",
                "date": "2026-12-02"
              },
              {
                "title": "一箭3星，力箭一号首次海射圆满成功",
                "url": "https://www.stdaily.com/web/gdxw/2026-12/01/content_622269.html",
                "source": "科技日报",
                "date": "2026-12-01"
              },
              {
                "title": "一箭三星！力箭一号运载火箭首次海上发射任务成功",
                "url": "https://finance.cnr.cn/ycbd/20261201/t20261201_527888548.shtml",
                "source": "央广网",
                "date": "2026-12-01"
              },
              {
                "title": "新华社消息丨我国成功发射天罡系统01组卫星",
                "url": "http://www.news.cn/tech/20261201/cc8750ac73a1456bb74a4f35ca24c022/c.html",
                "source": "新华网",
                "date": "2026-12-01"
              }
            ],
            "summary": "力箭一号遥十七的首次海上发射，一箭三星，把天罡系统 01 组送入约 1100 公里的太阳同步轨道。该批卫星主要用于开展基于低轨卫星的高精度导航增强试验。这是力箭一号第 17 次飞行，也是它第一次从海上平台起飞。",
            "blocks": [
              {
                "title": "任务信息",
                "items": [
                  {
                    "k": "火箭",
                    "v": "力箭一号遥十七 · 中科宇航"
                  },
                  {
                    "k": "方式",
                    "v": "海上机动发射 · 一箭 3 星"
                  },
                  {
                    "k": "轨道",
                    "v": "约 1100 km 太阳同步轨道"
                  },
                  {
                    "k": "载荷用途",
                    "v": "低轨卫星高精度导航增强试验"
                  }
                ]
              }
            ]
          },
          "state": "done",
          "confirmed": true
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
          "detail": {
            "news": [
              {
                "title": "一箭四星 长征六号丙遥三运载火箭发射成功",
                "url": "https://www.news.cn/20261129/efa8d9a2f59249778c752d2d56373b84/c.html",
                "source": "新华社",
                "date": "2026-11-29"
              },
              {
                "title": "长征六号丙遥三运载火箭发射成功",
                "url": "https://news.cnr.cn/native/gd/kx/20261129/t20261129_527886803.shtml",
                "source": "央视新闻",
                "date": "2026-11-29"
              },
              {
                "title": "一箭四星！长征六号丙运载火箭发射成...",
                "url": "https://www.spacechina.com/n25/n2014789/n2014804/c4767221/content.html",
                "source": "中国航天科技集团"
              }
            ],
            "summary": "一箭四星。长征六号丙遥三在太原发射，将天基云技术验证 01、02 星与中科卫星 12 星（天合 02 星）、13 星（北部湾 3 号）共 4 颗卫星送入预定轨道。此次任务是长征系列运载火箭的第 683 次飞行。",
            "blocks": [
              {
                "title": "一箭四星",
                "items": [
                  {
                    "k": "天基云技术验证 01 / 02",
                    "v": "银河航天研制"
                  },
                  {
                    "k": "中科卫星 12",
                    "v": "天合 02 星"
                  },
                  {
                    "k": "中科卫星 13",
                    "v": "北部湾 3 号"
                  }
                ]
              }
            ]
          },
          "state": "done",
          "confirmed": true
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
          "detail": {
            "news": [
              {
                "title": "长六改火箭成功发射遥感五十号04星",
                "url": "https://www.spacechina.com/n25/n2014789/n2014804/c4766809/content.html",
                "source": "中国航天科技集团"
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
        },
        {
          "id": "遥感四十九号01组",
          "ts": "2026-11-26T17:38:00+08:00",
          "dateText": "11-26",
          "timeText": "17:38",
          "mission": "遥感四十九号01组",
          "rocket": "长征二号丁",
          "orbit": "近地轨道",
          "site": "西昌",
          "basis": "航警推算",
          "level": "mid",
          "detail": {
            "news": [
              {
                "title": "长二丁火箭成功发射遥感四十九号01组卫星",
                "url": "https://mp.weixin.qq.com/s/iC6bFXZK0v6Wq9eb4wytFQ",
                "source": "科技日报"
              },
              {
                "title": "长二丁火箭成功发射遥感四十九号01...",
                "url": "https://www.spacechina.com/n25/n2014789/n2014804/c4765681/content.html",
                "source": "中国航天科技集团"
              }
            ],
            "summary": "遥感四十九号01组卫星主要用于科学试验、国土资源普查、农产品估产和防灾减灾等领域（新华社口径）。此次发射是长征系列运载火箭的第 681 次飞行。"
          },
          "state": "done",
          "confirmed": true
        },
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
            "news": [
              {
                "title": "神舟二十三号和神舟二十四号航天员完成在轨交接",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261128_57909.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-28"
              },
              {
                "title": "神舟二十四号航天员乘组顺利进驻“天宫” 中外航天员实现首次“太空握手”",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261125_57903.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-25"
              },
              {
                "title": "神舟二十四号载人飞船与空间站组合体完成自主快速交会对接",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261125_57897.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-25"
              },
              {
                "title": "神舟二十四号载人飞船发射取得圆满成功",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261125_57891.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-25"
              },
              {
                "title": "神舟二十四号载人飞行任务航天员乘组出征仪式在酒泉卫星发射中心举行",
                "url": "https://www.cmse.gov.cn/xwzx/202611/t20261125_57886.html",
                "source": "中国载人航天工程办公室",
                "date": "2026-11-25"
              },
              {
                "title": "神舟二十四号载人飞船发射取得圆满成功",
                "url": "https://www.cnsa.gov.cn/n6758823/n6758838/c10818580/content.html",
                "source": "国家航天局",
                "date": "2026-11-25"
              }
            ],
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
                "text": "神舟二十三号返回舱着陆东风着陆场，3 名航天员安全出舱"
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
                    "v": "11-30 05:06-06:36 · 东风着陆场"
                  },
                  {
                    "k": "着陆",
                    "v": "返回舱成功着陆",
                    "url": "https://www.cmse.gov.cn/xwzx/202611/t20261130_57959.html"
                  },
                  {
                    "k": "出舱",
                    "v": "3 名航天员安全顺利出舱",
                    "url": "https://www.cmse.gov.cn/xwzx/202611/t20261130_57963.html"
                  },
                  {
                    "k": "抵京",
                    "v": "3 名航天员平安抵京",
                    "url": "https://www.cmse.gov.cn/xwzx/202611/t20261130_57964.html"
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
