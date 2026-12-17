import type { StyledMeetingSummary } from "../styledSummary";

export const year2001: StyledMeetingSummary[] = [
  {
    "meetingId": "2001-01-03",
    "decision": {
      "text": "降息 50 个基点至 6.00%"
    },
    "reasons": {
      "judgment": "新信息确认增长放缓超出 12 月预期，委员会在例会前紧急降息 50 个基点。",
      "expanded": true,
      "passages": [
        {
          "text": "12 月会议刚把风险判断从通胀转向经济疲软，此后汽车和其他制造业销售、产出、库存及企业盈利的消息继续转差。能源价格挤压家庭和企业购买力，消费者信心下降，部分信贷市场仍偏紧。与此同时，通胀压力受控，委员会也没有看到技术进步和生产率改善的长期趋势显著减弱。委员判断快速采取较大幅度行动有助于在企业削减库存和支出时支持需求，因此一致选择在下次例会前降息 50 个基点。理事会另行调整贴现率，两项行动在声明里分开公布。",
          "source": {
            "doc": "statement",
            "label": "1 月 3 日声明",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2001/20010103/",
            "officialTextStart": "These actions were taken in light of further weakening",
            "paragraphs": {
              "start": 4,
              "end": 5
            },
            "locator": "站内第 4–5 段"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2 月 1 日公布的纪要",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001219.htm",
            "officialTextStart": "On balance, the information already in hand indicated that the expansion clearly was weakening",
            "locator": "1 月 3 日电话会议"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "会前最近公布值。核心 PCE 用当期指数与同一基期的上年同月值计算。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2000 年 11 月",
          "current": "1.69%",
          "previous": "1.50%",
          "change": "+0.19 个百分点",
          "releasedOn": "2000-12-22",
          "releaseUrl": "https://www.bea.gov/sites/default/files/newsreleases/national/pi/2000/pdf/pi1100.pdf#page=6"
        },
        {
          "name": "失业率",
          "period": "2000 年 11 月",
          "current": "4.0%",
          "previous": "3.9%",
          "change": "+0.1 个百分点",
          "releasedOn": "2000-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_12082000.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2000 年 11 月",
          "current": "+9.4 万人",
          "previous": "+7.7 万人",
          "change": "+1.7 万人",
          "releasedOn": "2000-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_12082000.txt"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "2 月 1 日公布的纪要",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001219.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Ferguson, Gramlich, Hoenig",
        "locator": "1 月 3 日正式表决"
      },
      "dissents": []
    }
  }
];
