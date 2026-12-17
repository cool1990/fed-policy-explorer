import type { StyledMeetingSummary } from "../styledSummary";

export const year1970: StyledMeetingSummary[] = [
  {
    "meetingId": "1970-01-15",
    "decision": {
      "text": "维持货币市场偏紧，强化对货币和银行信贷适度增长的关注",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "实际活动已接近停滞，但价格与成本仍涨得快，委员会延续约束并为避免货币和信用停滞增加操作弹性。",
      "expanded": true,
      "passages": [
        {
          "text": "上季度实际活动大致走平，12 月工业生产连续第五个月下降，制造业就业也持续收缩，物价压力却未同步消退。委员担心在现行存款利率上限和短期资金条件下，第一季度货币供给与银行信贷可能都不增长。有人偏向靠调整存款利率规则改善银行吸收资金的能力，另一些主张在保持偏紧区间之内选择更利于增长的市场条件。最终委员会一致维持偏紧方向，同时要求同等关注货币与银行信贷的适度增长，并允许在显著偏离预测时调整操作。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 150,
              "end": 168
            },
            "locator": "委员会政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700115.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 170,
              "end": 172
            },
            "locator": "指令与表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700115.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "失业率为该次会前公告的季调值，前值采用同批材料。核心 PCE 和新增非农就业的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1969 年 12 月",
          "current": "3.4%",
          "previous": "3.4%",
          "change": "0.0 个百分点",
          "releasedOn": "1970-01-09",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/december-1969-496955"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 170,
          "end": 172
        },
        "locator": "主政策指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700115.pdf"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "1970-02-10",
    "decision": {
      "text": "逐步减轻货币市场约束，促使货币和银行信贷适度增长",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "产出、就业和住宅继续走弱，多数委员选择谨慎减轻约束，以免晚行动时被迫采取幅度更大的宽松。",
      "expanded": true,
      "passages": [
        {
          "text": "1 月工业生产初估连续第六个月下降，制造业工时大幅缩短，失业率上升，住宅活动也偏弱。但批发和消费价格仍快速上涨，银行信贷在 1 月收缩而货币供给增加。多数委员希望从当前较紧的资金市场条件逐渐退一步，密切观察各项总量，在明显偏离适度增长路径时立即调整操作。三位委员担心此时公开转松会重新抬高通胀预期，认为 1 月指令已能兼顾适度的货币和信用增长。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 173,
              "end": 191
            },
            "locator": "委员会政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700210.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 197,
              "end": 199
            },
            "locator": "指令与表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700210.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "失业率为该次会前公告的季调值，前值采用同批材料。核心 PCE 和新增非农就业的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1970 年 1 月",
          "current": "3.9%",
          "previous": "3.5%",
          "change": "+0.4 个百分点",
          "releasedOn": "1970-02-06",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/january-1970-496956"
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
          "start": 197,
          "end": 199
        },
        "locator": "主政策指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700210.pdf"
      },
      "dissents": [
        {
          "name": "阿尔弗雷德·海斯",
          "alternative": "维持接近 1 月指令的市场约束，暂缓主动转松。",
          "reason": "反对者认为价格和工资仍在上涨、通胀预期强，提前放松可能再度刺激需求。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 200,
              "end": 215
            },
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700210.pdf"
          }
        },
        {
          "name": "安德鲁·布里默",
          "alternative": "维持接近 1 月指令的市场约束，暂缓主动转松。",
          "reason": "反对者认为价格和工资仍在上涨、通胀预期强，提前放松可能再度刺激需求。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 200,
              "end": 215
            },
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700210.pdf"
          }
        },
        {
          "name": "菲利普·科德韦尔",
          "alternative": "维持接近 1 月指令的市场约束，暂缓主动转松。",
          "reason": "反对者认为价格和工资仍在上涨、通胀预期强，提前放松可能再度刺激需求。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 200,
              "end": 215
            },
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700210.pdf"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1970-03-10",
    "decision": {
      "text": "以货币和银行信贷适度增长为公开市场操作方向",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济进一步走弱但物价仍高，委员会一致要求资金市场条件服务于货币和信用适度增长，以同时防止过快扩张和信用供给不足。",
      "expanded": true,
      "passages": [
        {
          "text": "2 月工业生产初估连续第七个月下降，非农就业近乎停滞，季调失业率升至 4.2%；住房与制造业新订单也偏弱。市场利率近周下降，存款利率上限上调后，定期和储蓄存款外流似乎停止。货币与银行信用 2 月平均水平下降，但在月末已有回升迹象。委员担心市场条件骤变，和经济疲弱时货币增长不足或反弹过快两种风险。新指令因此直接以支持未来数月货币与银行信贷适度增长界定所需的市场条件。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 137,
              "end": 149
            },
            "locator": "委员会政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700310.pdf"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "paragraphs": {
              "start": 151,
              "end": 153
            },
            "locator": "指令与表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700310.pdf"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "失业率为该次会前公告的季调值，前值采用同批材料。核心 PCE 和新增非农就业的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1970 年 2 月",
          "current": "4.2%",
          "previous": "3.9%",
          "change": "+0.3 个百分点",
          "releasedOn": "1970-03-06",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/february-1970-496957"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "paragraphs": {
          "start": 151,
          "end": 153
        },
        "locator": "主政策指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19700310.pdf"
      },
      "dissents": []
    }
  }
];
