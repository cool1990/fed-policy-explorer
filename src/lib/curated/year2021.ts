import type { StyledMeetingSummary } from "../styledSummary";

export const year2021: StyledMeetingSummary[] = [
  {
    "meetingId": "2021-01-27",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%"
    },
    "reasons": {
      "judgment": "疫情再度拖慢复苏、通胀仍受压，委员会保留近零利率和原有购债力度。",
      "expanded": true,
      "passages": [
        {
          "text": "就业和活动恢复在最近几个月放慢，疲弱集中于疫情冲击最大的部门；较弱的需求及此前油价下跌抑制通胀。尽管金融条件仍宽松，委员会认为复苏取决于疫情及接种进展。为弥补长期通胀偏低，政策容许通胀在一段时间适度超过 2%。当时维持近零利率，并继续每月至少购入 800 亿美元国债与 400 亿美元机构 MBS，直至就业和价格目标取得实质性进一步进展。",
          "source": {
            "doc": "statement",
            "label": "1 月 27 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210127a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2 月 17 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20210127.htm",
            "officialTextStart": "The Committee decided to keep the target range for the federal funds rate"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 1 月 27 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 11 月",
          "current": "1.4%",
          "previous": "1.4%",
          "change": "0.0 个百分点",
          "releasedOn": "2020-12-23",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-november-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 12 月",
          "current": "6.7%",
          "previous": "6.7%",
          "change": "0.0 个百分点",
          "releasedOn": "2021-01-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01082021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 12 月",
          "current": "−14.0 万人",
          "previous": "+33.6 万人",
          "change": "−47.6 万人",
          "releasedOn": "2021-01-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01082021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "1 月 27 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210127a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-03-17",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%"
    },
    "reasons": {
      "judgment": "活动与就业在放缓后有所反弹，但受疫情冲击行业仍弱、通胀仍低，委员会维持原有宽松。",
      "expanded": true,
      "passages": [
        {
          "text": "近期消费、活动和就业数据转好，油价已大致恢复疫情前的跌幅，声明相应不再把早先的油价下跌列作压低物价的因素。接触密集行业尚未恢复，通胀依然低于目标，疫苗与疫情仍决定恢复前景。委员会继续维持近零利率和每月 1,200 亿美元的最低购债步伐，按实际就业和通胀进展判断何时调整。",
          "source": {
            "doc": "statement",
            "label": "3 月 17 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210317a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "4 月 7 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20210317.htm",
            "officialTextStart": "With regard to the postmeeting statement, in light of the notably positive tone"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 3 月 17 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 1 月",
          "current": "1.5%",
          "previous": "1.4%",
          "change": "+0.1 个百分点",
          "releasedOn": "2021-02-26",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-january-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 2 月",
          "current": "6.2%",
          "previous": "6.3%",
          "change": "−0.1 个百分点",
          "releasedOn": "2021-03-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03052021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 2 月",
          "current": "+37.9 万人",
          "previous": "+16.6 万人",
          "change": "+21.3 万人",
          "releasedOn": "2021-03-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03052021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "3 月 17 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210317a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-04-28",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%"
    },
    "reasons": {
      "judgment": "疫苗接种和政策支持加强复苏，但受冲击行业仍偏弱，委员会判断通胀上升主要由暂时因素推动。",
      "expanded": true,
      "passages": [
        {
          "text": "经济与就业指标明显回升，疫情冲击最重的行业有所改善却仍未完全恢复。委员会将通胀上升主要归因于暂时因素，保留近零利率和每月 800 亿美元国债、400 亿美元机构 MBS 的最低购买速度，仍以实际进展而非前景本身作为减购条件。纪要显示，一些与会者认为若快速改善持续，可在今后的会议开始讨论购债调整，这次没有改变安排。",
          "source": {
            "doc": "statement",
            "label": "4 月 28 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210428a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 19 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20210428.htm",
            "officialTextStart": "A number of participants suggested that if the economy continued to make rapid progress"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 4 月 28 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 2 月",
          "current": "1.4%",
          "previous": "1.5%",
          "change": "−0.1 个百分点",
          "releasedOn": "2021-03-26",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-february-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 3 月",
          "current": "6.0%",
          "previous": "6.2%",
          "change": "−0.2 个百分点",
          "releasedOn": "2021-04-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04022021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 3 月",
          "current": "+91.6 万人",
          "previous": "+46.8 万人",
          "change": "+44.8 万人",
          "releasedOn": "2021-04-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04022021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "4 月 28 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210428a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-06-16",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%"
    },
    "reasons": {
      "judgment": "就业与活动继续回升、通胀明显升高，委员会仍把主要推动因素视为暂时因素，并开始讨论日后减购。",
      "expanded": true,
      "passages": [
        {
          "text": "接种降低了病毒传播，财政与货币支持推动活动和就业。受疫情影响最深的领域继续改善，恢复仍不完全。物价上涨超出此前部分预期，纪要指出基数效应、瓶颈和重新开放行业需求反弹是重要原因，并承认部分供给约束可能持续较久。委员会维持利率和每月最低 1,200 亿美元购债；与会者开始讨论今后何时、如何放慢购买，实际进展仍是决定标准。",
          "source": {
            "doc": "statement",
            "label": "6 月 16 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210616a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "7 月 7 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20210616.htm",
            "officialTextStart": "However, participants remarked that the actual rise in inflation was larger than anticipated"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 6 月 16 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 4 月",
          "current": "3.1%",
          "previous": "1.9%",
          "change": "+1.2 个百分点",
          "releasedOn": "2021-05-28",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-april-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 5 月",
          "current": "5.8%",
          "previous": "6.1%",
          "change": "−0.3 个百分点",
          "releasedOn": "2021-06-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06042021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 5 月",
          "current": "+55.9 万人",
          "previous": "+27.8 万人",
          "change": "+28.1 万人",
          "releasedOn": "2021-06-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06042021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "6 月 16 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210616a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-07-28",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%"
    },
    "reasons": {
      "judgment": "委员会首次明确指出自上年 12 月以来已取得进展，购债仍照常执行，后续取决于进展是否足够。",
      "expanded": true,
      "passages": [
        {
          "text": "接种和政策支持继续带动就业与需求，但服务业未完全恢复，委员会仍认为物价上涨主要来自暂时因素。声明增加已朝就业与通胀目标取得进展的表述，并保留每月 800 亿美元国债、400 亿美元机构 MBS 的最低购买速度。纪要显示，部分与会者因通胀持续风险倾向较早准备减购，另一些担心德尔塔变种拖延返工、返校并压制复苏。",
          "source": {
            "doc": "statement",
            "label": "7 月 28 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210728a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 18 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20210728.htm",
            "officialTextStart": "Some participants suggested that it would be prudent for the Committee"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 7 月 28 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 5 月",
          "current": "3.4%",
          "previous": "3.1%",
          "change": "+0.3 个百分点",
          "releasedOn": "2021-06-25",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-may-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 6 月",
          "current": "5.9%",
          "previous": "5.8%",
          "change": "+0.1 个百分点",
          "releasedOn": "2021-07-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07022021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 6 月",
          "current": "+85.0 万人",
          "previous": "+58.3 万人",
          "change": "+26.7 万人",
          "releasedOn": "2021-07-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07022021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "7 月 28 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210728a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-09-22",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%，预告可能很快减购"
    },
    "reasons": {
      "judgment": "就业与价格目标已有进一步进展，委员会预告减购可能很快合适，但未决定何时开始。",
      "expanded": true,
      "passages": [
        {
          "text": "经济与就业总体增强，病例回升拖慢了受疫情影响行业的复苏，物价仍高，委员会主要归因于暂时因素。声明表示若进展大体符合预期，可能很快降低购买速度。纪要讨论过从当年稍晚启动、至次年年中附近结束的预案，但本次仍维持既定购买速度和目标利率，减购条件与加息标准继续分别评估。",
          "source": {
            "doc": "statement",
            "label": "9 月 22 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210922a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 13 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20210922.htm",
            "officialTextStart": "The illustrative tapering path"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 9 月 22 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 7 月",
          "current": "3.6%",
          "previous": "3.6%",
          "change": "0.0 个百分点",
          "releasedOn": "2021-08-27",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-july-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 8 月",
          "current": "5.2%",
          "previous": "5.4%",
          "change": "−0.2 个百分点",
          "releasedOn": "2021-09-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09032021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 8 月",
          "current": "+23.5 万人",
          "previous": "+105.3 万人",
          "change": "−81.8 万人",
          "releasedOn": "2021-09-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09032021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "9 月 22 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20210922a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-11-03",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%，启动减购"
    },
    "reasons": {
      "judgment": "委员会认定就业与物价目标已取得实质性进一步进展，开始放缓净购债，政策利率仍处近零。",
      "expanded": true,
      "passages": [
        {
          "text": "受疫情冲击行业有所好转，夏季病例回升拖慢其复苏，重启造成的供需失衡推高部分价格。委员会仍预计通胀的主要推动因素是暂时的，但认为已达到减购门槛。月度净购债每步减少国债 100 亿美元和机构 MBS 50 亿美元，11 月后段购债最低额分别降至 700 亿和 350 亿美元，12 月起进一步降至 600 亿和 300 亿美元。若前景变化可调整步伐，证券存量也会继续影响金融条件。",
          "source": {
            "doc": "statement",
            "label": "11 月 3 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20211103a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "11 月 24 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20211103.htm",
            "officialTextStart": "Additionally, members decided to introduce into the postmeeting statement"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 11 月 3 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 9 月",
          "current": "3.6%",
          "previous": "3.6%",
          "change": "0.0 个百分点",
          "releasedOn": "2021-10-29",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-september-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 9 月",
          "current": "4.8%",
          "previous": "5.2%",
          "change": "−0.4 个百分点",
          "releasedOn": "2021-10-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10082021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 9 月",
          "current": "+19.4 万人",
          "previous": "+36.6 万人",
          "change": "−17.2 万人",
          "releasedOn": "2021-10-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10082021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "11 月 3 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20211103a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2021-12-15",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.00%–0.25%，加快减购"
    },
    "reasons": {
      "judgment": "通胀持续超标、失业率显著下降，委员会将减购速度加倍，近零利率接下来主要取决于就业条件。",
      "expanded": true,
      "passages": [
        {
          "text": "就业增加稳健、失业率明显下降，疫情与重启产生的供需失衡仍使通胀偏高。委员会删除此前有关通胀推动因素预计为暂时性的说法，并指出通胀已超过 2% 一段时间，维持目标区间直至劳动市场达到最大就业。每月净购买额的减幅加倍为国债 200 亿美元、机构 MBS 100 亿美元，2022 年 1 月起最低购买额分别降至 400 亿和 200 亿美元。纪要显示，多位与会者认为可能需要比此前预期更早或更快加息。",
          "source": {
            "doc": "statement",
            "label": "12 月 15 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20211215a.htm",
            "officialTextStart": "The Federal Reserve is committed"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2022 年 1 月 5 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20211215.htm",
            "officialTextStart": "Participants generally noted that, given their individual outlooks"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 12 月 15 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 10 月",
          "current": "4.1%",
          "previous": "3.7%",
          "change": "+0.4 个百分点",
          "releasedOn": "2021-11-24",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-october-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 11 月",
          "current": "4.2%",
          "previous": "4.6%",
          "change": "−0.4 个百分点",
          "releasedOn": "2021-12-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12032021.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 11 月",
          "current": "+21.0 万人",
          "previous": "+54.6 万人",
          "change": "−33.6 万人",
          "releasedOn": "2021-12-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12032021.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "12 月 15 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20211215a.htm",
        "officialTextStart": "Voting for the monetary policy action"
      },
      "dissents": []
    }
  }
];
