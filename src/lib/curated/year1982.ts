import type { StyledMeetingSummary } from "../styledSummary";

export const year1982: StyledMeetingSummary[] = [
  {
    "meetingId": "1982-03-30",
    "decision": {
      "text": "保留渐进放缓货币增长的路径，将联邦基金利率操作观察区间设为 12%–16%",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "衰退仍在持续、涨价明显放慢，但年初狭义货币已增长得较快，委员会选择让其逐步回到全年区间。",
      "expanded": true,
      "passages": [
        {
          "text": "实际产出在一季度继续下降，2 月消费、工业和就业虽有所回升，却只部分弥补 1 月的损失。消费和生产者价格的涨幅均放慢。委员会将 3–6 月 M1、M2 年化增速指引定为约 3% 和 8%。考虑缴税时点和 NOW 账户可能扰动 M1，若货币市场压力下降且其他指标偏强，也可接受 M1 略低于短期指引。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 239,
              "end": 243
            },
            "locator": "政策讨论与风险权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820330.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 242,
              "end": 244
            },
            "locator": "国内政策指令及正式表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820330.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业指标取当时公开的季调版本。核心 PCE 同比的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1982 年 2 月",
          "current": "8.8%",
          "previous": "8.5%",
          "change": "+0.3 个百分点",
          "releasedOn": "1982-03-05",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/february-1982-56151"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1982 年 2 月",
          "current": "约 +9.0 万人",
          "previous": "未核实",
          "change": "未列出",
          "releasedOn": "1982-03-05",
          "releaseUrl": "https://www.jec.senate.gov/reports/97th%20Congress/Employment-Unemployment%20Part%2020%20%281161%29.pdf#page=104"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 2,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 242,
          "end": 244
        },
        "locator": "国内政策指令及正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820330.pdf"
      },
      "dissents": [
        {
          "name": "Robert P. Black",
          "alternative": "降低 3–6 月货币增速，使 M1 更快回到全年区间",
          "reason": "担心狭义货币持续超出区间会抬高通胀预期、削弱长期债券市场。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 245,
              "end": 254
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820330.pdf"
          }
        },
        {
          "name": "Henry C. Wallich",
          "alternative": "降低 3–6 月货币增速",
          "reason": "希望放缓预期中的复苏，在失业率可以回落的同时维持足够压力，让基础通胀继续下降。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 245,
              "end": 257
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820330.pdf"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1982-05-18",
    "decision": {
      "text": "维持 M1、M2 近期增速指引，将联邦基金利率操作观察区间下调至 10%–15%",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "失业继续攀升、价格压力明显下降，委员会给操作利率更多下行空间，同时保留原有货币增速安排。",
      "expanded": true,
      "passages": [
        {
          "text": "一季度产出明显收缩后，二季度有望随去库存减慢而趋稳。4 月零售改善，生产和就业却继续下降，失业率进一步上行。委员会继续以 3–6 月 M1 约增 3%、M2 约增 8% 操作，并关注 NOW 账户作为储蓄工具的用途是否扭曲 M1。委员对是否主动增加流动性、加快市场利率下行有分歧。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 214,
              "end": 218
            },
            "locator": "政策讨论与风险权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820518.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 217,
              "end": 219
            },
            "locator": "国内政策指令及正式表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820518.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业指标取当时公开的季调版本。核心 PCE 同比的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1982 年 4 月",
          "current": "9.4%",
          "previous": "9.0%",
          "change": "+0.4 个百分点",
          "releasedOn": "1982-05-07",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/april-1982-56152"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1982 年 4 月",
          "current": "约 -20.0 万人",
          "previous": "未核实",
          "change": "未列出",
          "releasedOn": "1982-05-07",
          "releaseUrl": "https://www.jec.senate.gov/reports/97th%20Congress/Employment-Unemployment%20Part%2020%20%281161%29.pdf#page=191"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 217,
          "end": 219
        },
        "locator": "国内政策指令及正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820518.pdf"
      },
      "dissents": [
        {
          "name": "Nancy H. Teeters",
          "alternative": "提高近期货币增速，以压低并稳定利率",
          "reason": "认为应增加流动性、缓解融资压力，帮助产出和就业实现显著复苏。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 220,
              "end": 224
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820518.pdf"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1982-07-01",
    "decision": {
      "text": "设定 M1、M2 近期增长指引，维持 10%–15% 的联邦基金利率操作观察区间",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济尚未摆脱衰退、信用市场压力仍大，委员会在保留全年抗通胀约束的同时容许短期流动性需求推高货币增长。",
      "expanded": true,
      "passages": [
        {
          "text": "5 月零售继续回升，但工业仍降、就业基本未变，企业短期融资需求很强，市场利率和按揭利率也上行。委员会把 6–9 月 M1、M2 年化增速设为约 5% 和 9%，若经济金融不确定性引发异常流动性需求，可容忍暂时偏快。分歧在于应否防止货币超增，或更明确地压低利率以支持复苏。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 323,
              "end": 328
            },
            "locator": "政策讨论与风险权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 327,
              "end": 329
            },
            "locator": "国内政策指令及正式表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业指标取当时公开的季调版本。核心 PCE 同比的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1982 年 5 月",
          "current": "9.5%",
          "previous": "9.4%",
          "change": "+0.1 个百分点",
          "releasedOn": "1982-06-04",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/may-1982-56153"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1982 年 5 月",
          "current": "大致持平",
          "previous": "未核实",
          "change": "未列出",
          "releasedOn": "1982-06-04",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/releases/bls/bls_employnews_198205.pdf"
        }
      ]
    },
    "vote": {
      "yes": 8,
      "no": 4,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 327,
          "end": 329
        },
        "locator": "国内政策指令及正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
      },
      "dissents": [
        {
          "name": "Robert P. Black",
          "alternative": "在货币增长过快时收紧准备金条件",
          "reason": "担心容许夏季货币增速偏高使 M1 年末无法回到既定区间，并抬高通胀预期。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 330,
              "end": 338
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
          }
        },
        {
          "name": "William F. Ford",
          "alternative": "在货币增长过快时收紧准备金条件",
          "reason": "担心容许夏季货币增速偏高使 M1 年末无法回到既定区间，并抬高通胀预期。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 330,
              "end": 338
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
          }
        },
        {
          "name": "Henry C. Wallich",
          "alternative": "在货币增长过快时收紧准备金条件",
          "reason": "担心容许夏季货币增速偏高使 M1 年末无法回到既定区间，并抬高通胀预期。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 330,
              "end": 338
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
          }
        },
        {
          "name": "Nancy H. Teeters",
          "alternative": "采用更高的短期货币增速，并尽早明确释放放松信号",
          "reason": "希望通过降低短期利率带动产出和就业复苏。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 339,
              "end": 344
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820701.pdf"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1982-08-24",
    "decision": {
      "text": "维持近期货币增长指引，将联邦基金利率操作观察区间下调至 7%–11%",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "复苏乏力、信用市场仍有压力，委员会接受已经发生的利率下降，同时希望避免利率大幅波动。",
      "expanded": true,
      "passages": [
        {
          "text": "7 月失业率继续上升，虽然零售和住房有所回暖，工业和非农就业几乎没有改善。利率下行减轻融资压力，委员担忧若明显反弹会拖累利率敏感行业，若继续急降又可能推高通胀预期。委员会保留 6–9 月 M1、M2 约 5% 和 9% 的年化增速指引，并对异常流动性需求造成的短期超出保留弹性。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 166,
              "end": 202
            },
            "locator": "政策讨论与风险权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820824.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 201,
              "end": 203
            },
            "locator": "国内政策指令及正式表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820824.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业指标取当时公开的季调版本。核心 PCE 同比的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1982 年 7 月",
          "current": "9.8%",
          "previous": "9.5%",
          "change": "+0.3 个百分点",
          "releasedOn": "1982-08-06",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/july-1982-56155"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1982 年 7 月",
          "current": "大致持平",
          "previous": "约 -30.0 万人",
          "change": "未列出",
          "releasedOn": "1982-08-06",
          "releaseUrl": "https://www.jec.senate.gov/reports/97th%20Congress/Employment-Unemployment%20Part%2021%20%281168%29.pdf#page=69"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 201,
          "end": 203
        },
        "locator": "国内政策指令及正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820824.pdf"
      },
      "dissents": [
        {
          "name": "Henry C. Wallich",
          "alternative": "让近期操作减少市场短期利率低于贴现率的可能性",
          "reason": "担心利率过低先推快货币扩张，随后为抑制扩张又被迫收紧准备金、造成利率大幅反弹。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 204,
              "end": 210
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19820824.pdf"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1982-10-05",
    "decision": {
      "text": "降低 M1 在操作中的权重，将联邦基金利率操作观察区间收至 7%–10.5%",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济停滞、私人信用市场承压，而存款制度变化使 M1 难以解读，委员会转而以广义货币为近期操作重心。",
      "expanded": true,
      "passages": [
        {
          "text": "8 月零售、工业和就业转弱，初领失业救济人数随后上升。银行和墨西哥融资困难扩大部分私人信用利差。到期的储蓄凭证与即将推出的存款账户都可能推动资金迁移，因此委员会给 M1 较低权重，以 9–12 月 M2、M3 年化约增 8.5%–9.5% 指引准备金操作，并视融资状况和异常流动性需求留出上下浮动空间。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 230,
              "end": 237
            },
            "locator": "政策讨论与风险权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19821005.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 234,
              "end": 238
            },
            "locator": "国内政策指令及正式表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19821005.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业指标取当时公开的季调版本。核心 PCE 同比的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1982 年 8 月",
          "current": "9.8%",
          "previous": "9.8%",
          "change": "0.0 个百分点",
          "releasedOn": "1982-09-03",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/august-1982-56057"
        },
        {
          "name": "新增非农就业（季调）",
          "period": "1982 年 8 月",
          "current": "-21.1 万人",
          "previous": "-17.7 万人",
          "change": "-3.4 万人",
          "releasedOn": "1982-09-03",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/releases/bls/bls_employnews_198208.pdf"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 3,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 234,
          "end": 238
        },
        "locator": "国内政策指令及正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19821005.pdf"
      },
      "dissents": [
        {
          "name": "Robert P. Black",
          "alternative": "预先约束货币增长",
          "reason": "担心夏季降息的滞后作用会使已经偏强的 M1 进一步加快，增加随后采取更紧政策的压力。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 239,
              "end": 245
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19821005.pdf"
          }
        },
        {
          "name": "William F. Ford",
          "alternative": "采取更明确的货币增长限制",
          "reason": "担心在扩张性财政政策下，这份指令会被市场理解为削弱长期抗通胀承诺。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 246,
              "end": 252
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19821005.pdf"
          }
        },
        {
          "name": "Karen N. Horn",
          "alternative": "保留本季 M1 的量化增长指引",
          "reason": "可容许储蓄凭证到期后 M1 前期偏快，并在新账户推出后的数周更重视 M2。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 253,
              "end": 259
            },
            "locator": "正式反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19821005.pdf"
          }
        }
      ]
    }
  }
];
