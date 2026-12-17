import type { StyledMeetingSummary } from "../styledSummary";

export const year2003: StyledMeetingSummary[] = [
  {
    "meetingId": "2003-05-06",
    "decision": {
      "text": "维持利率在 1.25%"
    },
    "reasons": {
      "judgment": "经济表现不及预期、低通胀仍有下探风险，但委员会想先看战事不确定性消退后需求会否反弹。",
      "expanded": true,
      "passages": [
        {
          "text": "经济活动和用工仍弱，已有较低的通胀继续减速，闲置产能也可能持续。委员承认这些因素支持立即降息。不过，伊拉克战事刚告一段落，尚难分辨此前疲软有多少来自暂时的不确定性；多数愿等更多数据，观察信心改善能否带动消费和投资。一些委员也强调，等待不能无限延长，若复苏缺乏迹象，很快便可能需要降息。委员会一致维持 1.25%，并在声明中分别判断增长和物价风险：可持续增长的风险大致平衡，而通胀从低位进一步回落的可能性高于回升。",
          "source": {
            "doc": "minutes",
            "label": "6 月 26 日公布的纪要",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20030506.htm",
            "officialTextStart": "In the Committee's discussion of policy for the intermeeting period ahead",
            "locator": "站内第 27–28 段",
            "paragraphs": {
              "start": 27,
              "end": 28
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决议时可获得的当期公报，前值按同一公布版本。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2003 年 3 月",
          "current": "1.5%",
          "previous": "1.5%",
          "change": "0.0 个百分点",
          "releasedOn": "2003-04-28",
          "releaseUrl": "https://www.bea.gov/news/2003/personal-income-march-2003"
        },
        {
          "name": "失业率",
          "period": "2003 年 4 月",
          "current": "6.0%",
          "previous": "5.8%",
          "change": "+0.2 个百分点",
          "releasedOn": "2003-05-02",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_05022003.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2003 年 4 月",
          "current": "−4.8 万人",
          "previous": "−12.4 万人",
          "change": "+7.6 万人",
          "releasedOn": "2003-05-02",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_05022003.txt"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "6 月 26 日公布的纪要",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20030506.htm",
        "officialTextStart": "Votes for this action",
        "locator": "正式表决",
        "paragraphs": {
          "start": 30,
          "end": 30
        }
      },
      "dissents": []
    }
  }
];
