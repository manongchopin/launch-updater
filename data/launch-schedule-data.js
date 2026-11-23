/* 航天发射预告：数据（由 update-launch-schedule.py 自动生成，不要手改）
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

window.LAUNCH_SCHEDULE = {
  "fetchedAt": "2026-11-23T22:56:02.000Z",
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
    }
  ],
  "sections": [
    {
      "key": "near",
      "title": "近期发射",
      "sub": "时刻已定 · 北京时间",
      "note": "时刻由航行通告反推，可能在临射前微调；实际发射以官方公告为准。",
      "rows": [
        {
          "ts": "2026-11-25T08:18:00+08:00",
          "dateText": "11-25",
          "timeText": "08:18",
          "mission": "神舟二十四号",
          "rocket": "长征二号F",
          "orbit": "近地轨道",
          "site": "酒泉",
          "basis": "官方 + 航警",
          "level": "high",
          "tag": "载人"
        },
        {
          "ts": "2026-11-26T17:38:00+08:00",
          "dateText": "11-26",
          "timeText": "17:38",
          "mission": "试验三十号05-06",
          "rocket": "长征二号丁",
          "orbit": "近地轨道",
          "site": "西昌",
          "basis": "航警推算",
          "level": "mid"
        },
        {
          "ts": "2026-11-27T21:01:00+08:00",
          "dateText": "11-27",
          "timeText": "21:01",
          "mission": "遥感五十号04",
          "rocket": "长征六号甲",
          "orbit": "太阳同步轨道",
          "site": "太原",
          "basis": "航警推算",
          "level": "mid"
        },
        {
          "ts": "2026-11-29T11:54:00+08:00",
          "dateText": "11-29",
          "timeText": "11:54",
          "mission": "中科卫星12-13",
          "rocket": "长征六号丙",
          "orbit": "太阳同步轨道",
          "site": "太原",
          "basis": "航警推算",
          "level": "mid"
        },
        {
          "ts": "2026-12-01T09:40:00+08:00",
          "dateText": "12-01",
          "timeText": "09:40",
          "mission": "海上首飞 3星",
          "rocket": "力箭一号",
          "orbit": "太阳同步轨道",
          "site": "南海 · 江门近海",
          "basis": "航警推算",
          "level": "mid",
          "tag": "首飞"
        },
        {
          "ts": "2026-12-10T16:00:00+08:00",
          "dateText": "12-10~13",
          "timeText": "16:00",
          "mission": "星网低轨31A-I",
          "rocket": "长征十二号",
          "orbit": "近地轨道",
          "site": "海南商业航天发射场",
          "basis": "航警推算",
          "level": "mid"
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
          "ts": "2026-12-06T00:00:00+08:00",
          "dateText": "12-06",
          "timeText": "",
          "mission": "风云四号M",
          "rocket": "长征三号乙",
          "orbit": "地球同步转移轨道",
          "site": "西昌",
          "basis": "待定",
          "level": "low"
        }
      ]
    }
  ]
};
