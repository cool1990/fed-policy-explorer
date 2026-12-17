import type { StyledMeetingSummary } from "../styledSummary";

export const year2017: StyledMeetingSummary[] = [
  {
    "meetingId": "2017-03-15",
    "decision": {
      "text": "加息 25 个基点至 0.75%–1.00%"
    },
    "reasons": {
      "judgment": "就业继续增强且整体通胀接近目标，委员会再次加息，但仍保留宽松立场与资产再投资。",
      "expanded": true,
      "passages": [
        {
          "text": "就业增加稳健、失业率保持低位，消费温和增长，企业固定投资出现好转。整体通胀已接近 2%，但核心通胀仍略低，市场通胀补偿也偏低。多数委员认为温和增长与大体均衡的短期风险支持再加息 25 个基点；利率仍低于长期正常水平，证券本金继续再投资。后续步伐取决于数据，并按对称的通胀目标观察物价。",
          "source": {
            "doc": "statement",
            "label": "3 月 15 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170315a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "4 月 5 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170315.htm",
            "officialTextStart": "Mr. Kashkari dissented because he preferred to maintain"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 3 月 15 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2017 年 1 月",
          "current": "1.7%",
          "previous": "1.7%",
          "change": "0.0 个百分点",
          "releasedOn": "2017-03-01",
          "releaseUrl": "https://www.bea.gov/sites/default/files/2017-04/pi0117.pdf"
        },
        {
          "name": "失业率",
          "period": "2017 年 2 月",
          "current": "4.7%",
          "previous": "4.8%",
          "change": "−0.1 个百分点",
          "releasedOn": "2017-03-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03102017.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2017 年 2 月",
          "current": "+23.5 万人",
          "previous": "+23.8 万人",
          "change": "−0.3 万人",
          "releasedOn": "2017-03-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03102017.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "3 月 15 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170315a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "尼尔·卡什卡利（Neel Kashkari）",
          "alternative": "主张维持 0.50%–0.75%",
          "reason": "他认为当时数据尚不足以证明双重目标取得进一步进展，应观察剩余就业闲置、通胀能否稳定在 2%，并先公布详细的缩表计划。",
          "source": {
            "doc": "minutes",
            "label": "4 月 5 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170315.htm",
            "officialTextStart": "Mr. Kashkari dissented because he preferred"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2017-05-03",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0.75%–1.00%"
    },
    "reasons": {
      "judgment": "委员会认为一季度增长放慢可能是暂时的，但先等更多证据确认，再进一步加息。",
      "expanded": true,
      "passages": [
        {
          "text": "就业仍在改善，投资回升，消费增长的基本条件依然稳固，但一季度增速和消费走软，3 月核心价格环比下跌。委员会预计增长疲软可能消退、通胀中期可在 2% 附近稳定；纪要显示，委员普遍希望等待更多证据来确认增长放缓只是暂时现象。因此一致维持利率与再投资，保留未来逐步加息路径。",
          "source": {
            "doc": "statement",
            "label": "5 月 3 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170503a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 24 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170503.htm",
            "officialTextStart": "Members generally judged that it would be prudent to await additional evidence"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 5 月 3 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2017 年 3 月",
          "current": "1.6%",
          "previous": "1.8%",
          "change": "−0.2 个百分点",
          "releasedOn": "2017-05-01",
          "releaseUrl": "https://www.bea.gov/sites/default/files/2018-01/pi0317.pdf"
        },
        {
          "name": "失业率",
          "period": "2017 年 3 月",
          "current": "4.5%",
          "previous": "4.7%",
          "change": "−0.2 个百分点",
          "releasedOn": "2017-04-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04072017.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2017 年 3 月",
          "current": "+9.8 万人",
          "previous": "+21.9 万人",
          "change": "−12.1 万人",
          "releasedOn": "2017-04-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04072017.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "5 月 3 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170503a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2017-06-14",
    "decision": {
      "text": "加息 25 个基点至 1.00%–1.25%，公布缩表框架"
    },
    "reasons": {
      "judgment": "就业和支出仍在改善，多数委员在通胀回落之际继续渐进加息，并公布资产负债表正常化框架。",
      "expanded": true,
      "passages": [
        {
          "text": "劳动市场继续增强，消费较一季度回升，投资继续增长；整体和核心通胀都已回落至 2% 以下。委员会预计通胀短期偏低、但中期会稳定在目标附近，认为均衡的风险和强劲就业足以支持加息 25 个基点。再投资当时仍照常执行，不过附录规定日后缩表通过限制每月不再投资的本金来渐进展开，待经济大体符合预期时于年内启动。",
          "source": {
            "doc": "statement",
            "label": "6 月 14 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170614a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "7 月 5 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170614.htm",
            "officialTextStart": "Mr. Kashkari dissented because he preferred to maintain"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 6 月 14 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2017 年 4 月",
          "current": "1.5%",
          "previous": "1.6%",
          "change": "−0.1 个百分点",
          "releasedOn": "2017-05-30",
          "releaseUrl": "https://www.bea.gov/sites/default/files/2017-06/pi0417.pdf"
        },
        {
          "name": "失业率",
          "period": "2017 年 5 月",
          "current": "4.3%",
          "previous": "4.4%",
          "change": "−0.1 个百分点",
          "releasedOn": "2017-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06022017.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2017 年 5 月",
          "current": "+13.8 万人",
          "previous": "+17.4 万人",
          "change": "−3.6 万人",
          "releasedOn": "2017-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06022017.htm"
        }
      ]
    },
    "vote": {
      "yes": 8,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "6 月 14 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170614a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "尼尔·卡什卡利（Neel Kashkari）",
          "alternative": "主张维持 0.75%–1.00%",
          "reason": "就业转强的同时通胀走低；他希望先确认疲软是暂时的，担心过早加息使通胀预期下降。",
          "source": {
            "doc": "minutes",
            "label": "7 月 5 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170614.htm",
            "officialTextStart": "Mr. Kashkari dissented because he preferred"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2017-07-26",
    "decision": {
      "text": "维持联邦基金利率目标区间在 1.00%–1.25%"
    },
    "reasons": {
      "judgment": "就业仍强、通胀继续偏低，委员会维持利率，并把缩表启动表述提前为“相对较快”。",
      "expanded": true,
      "passages": [
        {
          "text": "年初以来就业增长稳健，消费和企业投资仍扩张，经济保持温和增长；但整体和核心通胀都下行且低于 2%。委员会认为短期风险仍大体均衡，维持现有利率以支持就业与通胀回升。本次继续将到期本金再投资，同时把资产负债表正常化的时间表表述为：若经济大体按预期发展，将相对较快启动 6 月已公布的方案。",
          "source": {
            "doc": "statement",
            "label": "7 月 26 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170726a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 16 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170726.htm",
            "officialTextStart": "The Committee expects to begin implementing its balance sheet normalization"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 7 月 26 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2017 年 5 月",
          "current": "1.4%",
          "previous": "1.5%",
          "change": "−0.1 个百分点",
          "releasedOn": "2017-06-30",
          "releaseUrl": "https://www.bea.gov/sites/default/files/2017-07/pi0517.pdf"
        },
        {
          "name": "失业率",
          "period": "2017 年 6 月",
          "current": "4.4%",
          "previous": "4.3%",
          "change": "+0.1 个百分点",
          "releasedOn": "2017-07-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07072017.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2017 年 6 月",
          "current": "+22.2 万人",
          "previous": "+15.2 万人",
          "change": "+7.0 万人",
          "releasedOn": "2017-07-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07072017.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "7 月 26 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170726a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2017-09-20",
    "decision": {
      "text": "维持利率目标区间在 1.00%–1.25%，宣布 10 月开始缩表"
    },
    "reasons": {
      "judgment": "低通胀下先维持利率，委员会同时确定 10 月起按事先公布的上限缩表。",
      "expanded": true,
      "passages": [
        {
          "text": "就业和消费总体稳健，企业投资加快；飓风预计短期扰乱经济和推高汽油价格，对全国中期前景的影响则有限。排除短期扰动，基础通胀仍低于目标，委员会维持利率。与会者认为事先公布的方案已为市场熟悉，宣布从 10 月起只再投资超过上限的到期本金，初始每月上限为国债 60 亿美元、机构债及机构 MBS 合计 40 亿美元，以渐进减少持仓。",
          "source": {
            "doc": "statement",
            "label": "9 月 20 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 5
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170920a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 11 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20170920.htm",
            "officialTextStart": "Members agreed that, in October, the Committee would initiate"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 9 月 20 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2017 年 7 月",
          "current": "1.4%",
          "previous": "1.5%",
          "change": "−0.1 个百分点",
          "releasedOn": "2017-08-31",
          "releaseUrl": "https://www.bea.gov/sites/default/files/2017-08/pi0717.pdf"
        },
        {
          "name": "失业率",
          "period": "2017 年 8 月",
          "current": "4.4%",
          "previous": "4.3%",
          "change": "+0.1 个百分点",
          "releasedOn": "2017-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09012017.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2017 年 8 月",
          "current": "+15.6 万人",
          "previous": "+18.9 万人",
          "change": "−3.3 万人",
          "releasedOn": "2017-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09012017.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "9 月 20 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 6,
          "end": 6
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20170920a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2017-12-13",
    "decision": {
      "text": "加息 25 个基点至 1.25%–1.50%"
    },
    "reasons": {
      "judgment": "经济增长稳健、就业继续收紧，多数委员再加息 25 个基点，两位委员因持续低通胀主张等待。",
      "expanded": true,
      "passages": [
        {
          "text": "撇开飓风造成的就业波动，岗位继续增加，失业率下降，消费和企业支出支撑扩张。整体和核心通胀仍低于 2%，但多数委员认为飓风没有实质改变全国前景，稳健就业与大致均衡的短期风险支持继续渐进正常化。利率上调后仍具宽松性，委员会继续密切观察低通胀是否持久。",
          "source": {
            "doc": "statement",
            "label": "12 月 13 日声明",
            "locator": "经济评估与政策措施",
            "paragraphs": {
              "start": 1,
              "end": 4
            },
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20171213a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2018 年 1 月 3 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20171213.htm",
            "officialTextStart": "In Mr. Evans's view, with inflation continuing"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 12 月 13 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2017 年 10 月",
          "current": "1.4%",
          "previous": "1.4%",
          "change": "0.0 个百分点",
          "releasedOn": "2017-11-30",
          "releaseUrl": "https://www.bea.gov/sites/default/files/2017-12/pi1017.pdf"
        },
        {
          "name": "失业率",
          "period": "2017 年 11 月",
          "current": "4.1%",
          "previous": "4.1%",
          "change": "0.0 个百分点",
          "releasedOn": "2017-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12082017.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2017 年 11 月",
          "current": "+22.8 万人",
          "previous": "+24.4 万人",
          "change": "−1.6 万人",
          "releasedOn": "2017-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12082017.htm"
        }
      ]
    },
    "vote": {
      "yes": 7,
      "no": 2,
      "source": {
        "doc": "statement",
        "label": "12 月 13 日声明",
        "locator": "正式表决",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20171213a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "查尔斯·埃文斯（Charles L. Evans）",
          "alternative": "主张维持 1.00%–1.25%",
          "reason": "他认为通胀、通胀预期都偏低，暂停有助于将通胀预期拉回，并区分通胀偏弱是暂时还是持续。",
          "source": {
            "doc": "minutes",
            "label": "2018 年 1 月 3 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20171213.htm",
            "officialTextStart": "In Mr. Evans's view, with inflation continuing"
          }
        },
        {
          "name": "尼尔·卡什卡利（Neel Kashkari）",
          "alternative": "主张维持 1.00%–1.25%",
          "reason": "他指出工资增速未明显回升、通胀偏低，收益率曲线趋平或反映较低的通胀预期或中性利率，宜等通胀持续接近目标。",
          "source": {
            "doc": "minutes",
            "label": "2018 年 1 月 3 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20171213.htm",
            "officialTextStart": "In Mr. Kashkari's view, while employment growth remained strong"
          }
        }
      ]
    }
  }
];
