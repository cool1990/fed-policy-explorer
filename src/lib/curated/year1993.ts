import type { StyledMeetingSummary } from "../styledSummary";

export const year1993: StyledMeetingSummary[] = [
  {
    "meetingId": "1993-12-21",
    "decision": {
      "text": "维持联邦基金利率在 3.00% 附近"
    },
    "reasons": {
      "judgment": "经济明显走强使紧缩成为现实选项，但多数希望在政策转向前确认年初需求能否延续。",
      "expanded": true,
      "passages": [
        {
          "text": "近月工业生产、就业、住房及设备支出改善，失业率降至 6.4%，一些原材料价格也在上涨。但总体物价趋势暂未明显改变，多数更关心四季度增长能否延续到新年。由于首次收紧可能比平常更冲击市场，特别是年末交易清淡，一些委员即便倾向加息也愿意等到有完整讨论机会的例会。多数因此维持准备金压力和双向操作余地；两张正式反对票认为政策已经过于宽松，等待可能使之后压住通胀的代价更大。",
          "source": {
            "doc": "minutes",
            "label": "1994 年 2 月 4 日公布的纪要",
            "officialUrl": "https://www.federalreserve.gov/fomc/MINUTES/1993/19931221min.htm",
            "officialTextStart": "Two members expressed a strong preference for a prompt move",
            "paragraphs": {
              "start": 46,
              "end": 49
            },
            "locator": "政策讨论"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业来自会前 BLS 原始公报。核心 PCE 同比未核实会前版本。",
      "rows": [
        {
          "name": "失业率",
          "period": "1993 年 11 月",
          "current": "6.4%",
          "previous": "",
          "change": "",
          "releasedOn": "1993-12-03",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/releases/bls/bls_employnews_199311.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "1993 年 11 月",
          "current": "+20.8 万人",
          "previous": "",
          "change": "",
          "releasedOn": "1993-12-03",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/releases/bls/bls_employnews_199311.pdf"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 2,
      "source": {
        "doc": "minutes",
        "label": "1994 年 2 月 4 日公布的纪要",
        "officialUrl": "https://www.federalreserve.gov/fomc/MINUTES/1993/19931221min.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Boehne",
        "paragraphs": {
          "start": 56,
          "end": 57
        },
        "locator": "当期指令表决"
      },
      "dissents": [
        {
          "name": "韦恩·安杰尔（Wayne Angell）",
          "alternative": "倾向立即加息 50 个基点",
          "reason": "政策作用有明显时滞，当前过度宽松可能累积通胀；他希望更关注黄金价格等前瞻信号。",
          "source": {
            "doc": "minutes",
            "label": "公布的纪要",
            "officialUrl": "https://www.federalreserve.gov/fomc/MINUTES/1993/19931221min.htm",
            "officialTextStart": "Mr. Angell also stressed",
            "paragraphs": {
              "start": 58,
              "end": 59
            },
            "locator": "反对理由"
          }
        },
        {
          "name": "劳伦斯·林赛（Lawrence Lindsey）",
          "alternative": "倾向立即向中性立场收紧",
          "reason": "他认为当前条件已适合收紧，推迟可能积累通胀压力。",
          "source": {
            "doc": "minutes",
            "label": "公布的纪要",
            "officialUrl": "https://www.federalreserve.gov/fomc/MINUTES/1993/19931221min.htm",
            "officialTextStart": "Messrs. Angell and Lindsey dissented",
            "paragraphs": {
              "start": 58,
              "end": 58
            },
            "locator": "反对理由"
          }
        }
      ]
    }
  }
];
