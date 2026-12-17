import type { StyledMeetingSummary } from "../styledSummary";

export const year2023: StyledMeetingSummary[] = [
  {
    "meetingId": "2023-03-22",
    "decision": {
      "text": "加息 25 个基点至 4.75%–5.00%"
    },
    "reasons": {
      "judgment": "银行业事件可能收紧信贷、压低需求，但通胀仍高且就业强劲，委员会选择继续加息 25 个基点。",
      "expanded": true,
      "passages": [
        {
          "text": "银行业压力抬高信用收缩和经济走弱的风险，一些与会者考虑暂缓加息，也有人指出在没有银行业动荡时可能支持更大幅度。委员认为稳定银行体系更适合用流动性与监管工具应对，物价压力仍需利率限制；本次采纳较温和的 25 个基点幅度。声明从此前预期持续加息改为认为可能需要再收紧，并要衡量信用收缩程度和既往加息的滞后影响。",
          "source": {
            "doc": "statement",
            "label": "3 月 22 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230322a.htm",
            "officialTextStart": "Recent indicators point to modest growth in spending and production."
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "4 月 12 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20230322.htm",
            "officialTextStart": "Given recent developments, members anticipated that some additional policy firming may be appropriate"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 3 月 22 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2023 年 1 月",
          "current": "4.7%",
          "previous": "4.6%",
          "change": "+0.1 个百分点",
          "releasedOn": "2023-02-24",
          "releaseUrl": "https://www.bea.gov/news/2023/personal-income-and-outlays-january-2023"
        },
        {
          "name": "失业率",
          "period": "2023 年 2 月",
          "current": "3.6%",
          "previous": "3.4%",
          "change": "+0.2 个百分点",
          "releasedOn": "2023-03-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03102023.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2023 年 2 月",
          "current": "+31.1 万人",
          "previous": "+50.4 万人",
          "change": "−19.3 万人",
          "releasedOn": "2023-03-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03102023.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "3 月 22 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230322a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2023-05-03",
    "decision": {
      "text": "加息 25 个基点至 5.00%–5.25%"
    },
    "reasons": {
      "judgment": "就业与通胀仍热，委员会再加息一次，同时改为依据累积紧缩与信贷条件判断是否还需行动。",
      "expanded": true,
      "passages": [
        {
          "text": "一季度经济温和增长，招聘仍强，通胀持续高于目标；银行贷款条件收紧预计会抑制需求与就业，程度尚不清楚。委员会一致加息 25 个基点，并不再表示预计需要进一步收紧，改为评估累积加息、工具滞后和金融变化后决定是否、以及多大幅度加息。纪要显示，委员强调这既保留加息选择，也不表明年内将降息。",
          "source": {
            "doc": "statement",
            "label": "5 月 3 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230503a.htm",
            "officialTextStart": "Economic activity expanded at a modest pace in the first quarter."
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 24 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20230503.htm",
            "officialTextStart": "Some participants stressed that it was crucial to communicate"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 5 月 3 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2023 年 3 月",
          "current": "4.6%",
          "previous": "4.7%",
          "change": "−0.1 个百分点",
          "releasedOn": "2023-04-28",
          "releaseUrl": "https://www.bea.gov/news/2023/personal-income-and-outlays-march-2023"
        },
        {
          "name": "失业率",
          "period": "2023 年 3 月",
          "current": "3.5%",
          "previous": "3.6%",
          "change": "−0.1 个百分点",
          "releasedOn": "2023-04-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04072023.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2023 年 3 月",
          "current": "+23.6 万人",
          "previous": "+32.6 万人",
          "change": "−9.0 万人",
          "releasedOn": "2023-04-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04072023.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "5 月 3 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230503a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2023-06-14",
    "decision": {
      "text": "维持联邦基金利率目标区间在 5.00%–5.25%"
    },
    "reasons": {
      "judgment": "委员会在通胀仍高时暂停一次，给累积紧缩和信贷转弱留出更多显效及观察时间。",
      "expanded": true,
      "passages": [
        {
          "text": "实际活动仍温和扩张，招聘与通胀偏强，但快速加息和银行信用收紧可能尚未充分反映在需求和物价上。多数与会者认为暂维持当时利率可以收集更多信息，一些与会者表示当次也可支持加息。最终正式表决一致按兵不动，同时继续缩表并保留进一步收紧选项。",
          "source": {
            "doc": "statement",
            "label": "6 月 14 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230614a.htm",
            "officialTextStart": "Recent indicators suggest that economic activity has continued to expand at a modest pace."
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "7 月 5 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20230614.htm",
            "officialTextStart": "Some participants indicated that they favored raising the target range"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 6 月 14 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2023 年 4 月",
          "current": "4.7%",
          "previous": "4.6%",
          "change": "+0.1 个百分点",
          "releasedOn": "2023-05-26",
          "releaseUrl": "https://www.bea.gov/news/2023/personal-income-and-outlays-april-2023"
        },
        {
          "name": "失业率",
          "period": "2023 年 5 月",
          "current": "3.7%",
          "previous": "3.4%",
          "change": "+0.3 个百分点",
          "releasedOn": "2023-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06022023.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2023 年 5 月",
          "current": "+33.9 万人",
          "previous": "+29.4 万人",
          "change": "+4.5 万人",
          "releasedOn": "2023-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06022023.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "6 月 14 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230614a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2023-07-26",
    "decision": {
      "text": "加息 25 个基点至 5.25%–5.50%"
    },
    "reasons": {
      "judgment": "6 月暂停后，委员会认为高通胀与韧性就业仍需要再加息，并保留日后逐次审视的空间。",
      "expanded": true,
      "passages": [
        {
          "text": "经济活动温和扩张、就业仍稳健、失业率较低，通胀虽有所缓和仍明显高于 2%。与会者认为，银行信贷收紧与已加利率将逐渐拖累活动，但其效果不确定；多数支持上调 25 个基点，继续缩表。两位与会者表示可支持不动以观察更多数据，正式表决一致赞成此次加息。",
          "source": {
            "doc": "statement",
            "label": "7 月 26 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230726a.htm",
            "officialTextStart": "Recent indicators suggest that economic activity has been expanding at a moderate pace."
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 16 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20230726.htm",
            "officialTextStart": "A couple of participants indicated that they favored leaving the target range"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 7 月 26 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2023 年 5 月",
          "current": "4.6%",
          "previous": "4.7%",
          "change": "−0.1 个百分点",
          "releasedOn": "2023-06-30",
          "releaseUrl": "https://www.bea.gov/news/2023/personal-income-and-outlays-may-2023"
        },
        {
          "name": "失业率",
          "period": "2023 年 6 月",
          "current": "3.6%",
          "previous": "3.7%",
          "change": "−0.1 个百分点",
          "releasedOn": "2023-07-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07072023.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2023 年 6 月",
          "current": "+20.9 万人",
          "previous": "+30.6 万人",
          "change": "−9.7 万人",
          "releasedOn": "2023-07-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07072023.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "7 月 26 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230726a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2023-09-20",
    "decision": {
      "text": "维持联邦基金利率目标区间在 5.25%–5.50%"
    },
    "reasons": {
      "judgment": "活动强劲但就业增速有所回落，委员会维持限制性利率，让已有紧缩继续传导，同时保留再加息选项。",
      "expanded": true,
      "passages": [
        {
          "text": "增长和消费比此前预计更有韧性，失业率仍低；就业增速回落，通胀已改善但尚未回到目标，银行信贷趋紧的影响也未明朗。委员一致维持利率和缩表，强调谨慎观察数据以判断已有紧缩是否足够。纪要显示，多数与会者预计未来一次加息可能仍合适，也有人认为或无需再加息。",
          "source": {
            "doc": "statement",
            "label": "9 月 20 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230920a.htm",
            "officialTextStart": "Recent indicators suggest that economic activity has been expanding at a solid pace."
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 11 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20230920.htm",
            "officialTextStart": "A majority of participants judged that one more increase"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 9 月 20 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2023 年 7 月",
          "current": "4.2%",
          "previous": "4.1%",
          "change": "+0.1 个百分点",
          "releasedOn": "2023-08-31",
          "releaseUrl": "https://www.bea.gov/news/2023/personal-income-and-outlays-july-2023"
        },
        {
          "name": "失业率",
          "period": "2023 年 8 月",
          "current": "3.8%",
          "previous": "3.5%",
          "change": "+0.3 个百分点",
          "releasedOn": "2023-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09012023.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2023 年 8 月",
          "current": "+18.7 万人",
          "previous": "+15.7 万人",
          "change": "+3.0 万人",
          "releasedOn": "2023-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09012023.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "9 月 20 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20230920a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2023-12-13",
    "decision": {
      "text": "维持联邦基金利率目标区间在 5.25%–5.50%"
    },
    "reasons": {
      "judgment": "增长放慢、通胀回落，委员会维持利率并认为已接近本轮紧缩高点，仍保留应对通胀反复的选项。",
      "expanded": true,
      "passages": [
        {
          "text": "经济活动较第三季度强劲增速回落，新增就业趋缓而失业率仍低，通胀较一年前明显改善但仍偏高。委员会一致保留限制性利率，使既往紧缩和较紧信贷继续发挥作用。声明将未来是否进一步收紧表述得更有条件；纪要显示与会者判断利率已在或接近本轮高点，后续路径仍取决于通胀与就业。",
          "source": {
            "doc": "statement",
            "label": "12 月 13 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20231213a.htm",
            "officialTextStart": "Recent indicators suggest that growth of economic activity has slowed from its strong pace in the third quarter."
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2024 年 1 月 3 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20231213.htm",
            "officialTextStart": "at or near its peak"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 12 月 13 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2023 年 10 月",
          "current": "3.5%",
          "previous": "3.7%",
          "change": "−0.2 个百分点",
          "releasedOn": "2023-11-30",
          "releaseUrl": "https://www.bea.gov/news/2023/personal-income-and-outlays-october-2023"
        },
        {
          "name": "失业率",
          "period": "2023 年 11 月",
          "current": "3.7%",
          "previous": "3.9%",
          "change": "−0.2 个百分点",
          "releasedOn": "2023-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12082023.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2023 年 11 月",
          "current": "+19.9 万人",
          "previous": "+15.0 万人",
          "change": "+4.9 万人",
          "releasedOn": "2023-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12082023.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "12 月 13 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20231213a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  }
];
