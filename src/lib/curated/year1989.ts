import type { StyledMeetingSummary } from "../styledSummary";

export const year1989: StyledMeetingSummary[] = [
  {
    "meetingId": "1989-05-16",
    "decision": {
      "text": "维持银行准备金约束，取消会间单向收紧倾向",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "增长和货币增速放缓，但通胀仍高，委员会维持准备金约束，把会间可调整方向改为双向。",
      "expanded": true,
      "passages": [
        {
          "text": "生产和就业增速都有降温迹象，M2 低于长期目标区间，美元升值也可能抑制需求。与此同时，能源等价格涨幅近期较高，部分委员担心过早放松会削弱遏制通胀的效果。多数委员希望继续观察此前收紧的影响，允许在通胀、经济增长、货币或金融市场出现新信号时向任一方向微调。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会决策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890516.pdf",
            "paragraphs": {
              "start": 245,
              "end": 286
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890516.pdf",
            "paragraphs": {
              "start": 309,
              "end": 322
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业数据采用会前已公布的版本，新增非农的上期值采用同一期报告的修订值。核心 PCE 会前版本未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1989 年 4 月",
          "current": "5.3%",
          "previous": "5.0%",
          "change": "+0.3 个百分点",
          "releasedOn": "1989-05-05",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/april-1989-56205"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1989 年 4 月",
          "current": "+11.7 万",
          "previous": "+17.1 万",
          "change": "-5.4 万",
          "releasedOn": "1989-05-05",
          "releaseUrl": "https://www.bls.gov/web/empsit/cesnaicsrev.htm#y1989"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "最终国内政策指令及表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890516.pdf",
        "paragraphs": {
          "start": 309,
          "end": 322
        }
      },
      "dissents": [
        {
          "name": "Thomas C. Melzer",
          "alternative": "立即小幅减轻准备金约束",
          "reason": "认为此前紧政策的滞后效果将压低通胀，而准备金和货币增长过慢可能加重经济下行。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890516.pdf",
            "paragraphs": {
              "start": 309,
              "end": 322
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "1989-07-06",
    "decision": {
      "text": "小幅减轻银行准备金约束",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "货币持续增长乏力、经济放缓，委员会决定小幅放松，但持续的通胀压力限制了放松幅度。",
      "expanded": true,
      "passages": [
        {
          "text": "此前的政策约束正在传导到支出、产出和就业，货币增长也持续低于部分委员预期。多数委员认为小幅减轻准备金约束，有助于避免减速进一步扩大；但由于通胀仍高，过快放松可能导致市场反应过度，随后还要逆转政策，因此只迈出一小步，并保留会间双向调整空间。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会决策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890706.pdf#page=18"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890706.pdf#page=22"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业数据采用会前已公布的版本，新增非农的上期值采用同一期报告的修订值。核心 PCE 会前版本未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1989 年 5 月",
          "current": "5.2%",
          "previous": "5.3%",
          "change": "-0.1 个百分点",
          "releasedOn": "1989-06-02",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/may-1989-56031"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1989 年 5 月",
          "current": "+10.1 万",
          "previous": "+20.6 万",
          "change": "-10.5 万",
          "releasedOn": "1989-06-02",
          "releaseUrl": "https://www.bls.gov/web/empsit/cesnaicsrev.htm#y1989"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "最终国内政策指令及表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890706.pdf#page=22"
      },
      "dissents": [
        {
          "name": "Martha R. Seger",
          "alternative": "更大幅度地减轻准备金约束",
          "reason": "认为经济转弱的程度需要更明显的放松。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890706.pdf#page=22"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1989-08-22",
    "decision": {
      "text": "维持银行准备金约束，会间调整偏向放松",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济仍在扩张且通胀偏高，委员会维持当前约束，同时为需求再次转弱预留更大的放松空间。",
      "expanded": true,
      "passages": [
        {
          "text": "广义货币在 7 月回升，但此前增速偏弱。储贷机构处置可能使存款和 M3 机械性下降，增长数据因此需要结合实际信贷状况解读。委员会认为目前没有充分理由立即加大放松幅度，但新数据若显示经济走弱，可以更容易地减轻约束。反对意见支持维持会当日政策，分歧集中在会间指令是否应偏向放松。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会决策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890822.pdf",
            "paragraphs": {
              "start": 225,
              "end": 260
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890822.pdf",
            "paragraphs": {
              "start": 293,
              "end": 304
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业数据采用会前已公布的版本，新增非农的上期值采用同一期报告的修订值。核心 PCE 会前版本未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1989 年 7 月",
          "current": "5.2%",
          "previous": "5.3%",
          "change": "-0.1 个百分点",
          "releasedOn": "1989-08-04",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/july-1989-56206"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1989 年 7 月",
          "current": "+16.9 万",
          "previous": "+25 万",
          "change": "-8.1 万",
          "releasedOn": "1989-08-04",
          "releaseUrl": "https://www.bls.gov/web/empsit/cesnaicsrev.htm#y1989"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "最终国内政策指令及表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890822.pdf",
        "paragraphs": {
          "start": 293,
          "end": 304
        }
      },
      "dissents": [
        {
          "name": "Roger Guffey",
          "alternative": "维持现有约束并保留对称调整",
          "reason": "认为扩张面临的上下行风险较为均衡，通胀仍高，偏向放松会削弱物价稳定信号。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19890822.pdf",
            "paragraphs": {
              "start": 293,
              "end": 304
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "1989-10-03",
    "decision": {
      "text": "维持银行准备金约束，保留会间放松倾向",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济增长疲弱且行业分化，通胀前景仍有压力，委员会决定先观察，并保留必要时进一步放松的余地。",
      "expanded": true,
      "passages": [
        {
          "text": "制造业、汽车等利率敏感行业比较疲弱，罢工和汽车生产波动又扰动了近期数据。M2 已恢复增长，M3 仍受储贷机构处置等因素影响，不能单凭 M3 推断信贷收缩。多数委员判断，当前增长动能不足以支持收紧，通胀也使立即再放松的理由不够充分，因此保持现有准备金压力并延续会间偏向放松的指令。两张反对票分别主张取消这个倾向和立即采取放松行动。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会决策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19891003.pdf",
            "paragraphs": {
              "start": 236,
              "end": 282
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19891003.pdf",
            "paragraphs": {
              "start": 319,
              "end": 333
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业数据采用会前已公布的版本，新增非农的上期值采用同一期报告的修订值。核心 PCE 会前版本未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1989 年 8 月",
          "current": "5.2%",
          "previous": "5.2%",
          "change": "0.0 个百分点",
          "releasedOn": "1989-09-01",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/august-1989-56207"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1989 年 8 月",
          "current": "+11 万",
          "previous": "+18.4 万",
          "change": "-7.4 万",
          "releasedOn": "1989-09-01",
          "releaseUrl": "https://www.bls.gov/web/empsit/cesnaicsrev.htm#y1989"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 2,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "最终国内政策指令及表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19891003.pdf",
        "paragraphs": {
          "start": 319,
          "end": 333
        }
      },
      "dissents": [
        {
          "name": "Roger Guffey",
          "alternative": "维持现有约束并保留对称调整",
          "reason": "担忧通胀持续高企，支持维持当前约束，但反对会间偏向放松。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19891003.pdf",
            "paragraphs": {
              "start": 319,
              "end": 333
            }
          }
        },
        {
          "name": "Martha R. Seger",
          "alternative": "立即减轻准备金约束",
          "reason": "认为汽车制造疲弱、资本开支和住宅建设可能放缓，整体经济需要更快获得支持。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "最终国内政策指令及表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19891003.pdf",
            "paragraphs": {
              "start": 319,
              "end": 333
            }
          }
        }
      ]
    }
  }
];
