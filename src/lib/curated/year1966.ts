import type { StyledMeetingSummary } from "../styledSummary";

export const year1966: StyledMeetingSummary[] = [
  {
    "meetingId": "1966-11-01",
    "decision": {
      "text": "维持货币市场总体稳定，随银行信贷变化调整操作",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "国防支出仍在拉动增长，但住房、零售和银行信贷趋弱，委员会允许此前紧张程度缓解，并避免在财政部融资期间作大幅调整。",
      "expanded": true,
      "passages": [
        {
          "text": "国防订单和支出继续推升总需求，制造业产能利用率较高，技能工人短缺，许多制成品和服务仍有成本与价格压力。但民间需求已经分化，住宅开工接近此前衰退低点，零售销售走弱，9 月工业生产和就业缺乏增长。委员认为，在银行信贷停滞时让市场稍少紧张是合适的。考虑财政部正在融资、预算前景未明，委员会要求纽约联储保持货币市场总体稳定，并在融资条件允许时，随银行信贷继续下滑或扩张过快而调整操作。另项针对政府机构债务的回购授权也一致通过。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "公开市场操作与政策权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661101.pdf#page=6"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "失业率取会议前已公开的劳工统计局报告，季节调整。核心 PCE 和新增非农就业的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1966 年 9 月",
          "current": "3.8%",
          "previous": "3.9%",
          "change": "−0.1 个百分点",
          "releasedOn": "1966-10-10",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/releases/bls/bls_employnews_196609.pdf"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "当期经济政策指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661101.pdf#page=6"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "1966-11-22",
    "decision": {
      "text": "温和减轻货币约束，信用若恢复快速扩张则停止放松",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "民间需求降温范围扩大，货币和银行信用近月停滞，委员会从维稳转为主动寻求略宽松的资金条件。",
      "expanded": true,
      "passages": [
        {
          "text": "第三季度产出增幅下修，消费预测偏弱，10 月住房开工进一步跌至战后低点，零售近乎持平；非农就业恢复增长，国防与企业固定投资仍可支撑经济。多数委员认为，银行信贷和货币供给多月未增长，此时有必要明确、温和且逐步减轻限制。指令保留银行信用一旦重新快速扩张就停止寻求更宽松条件的限制。海斯和达恩主张维持已经取得的稍宽松程度，在疑难时偏宽松，并等待更明确的税收和政府支出信号。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "公开市场操作与政策权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661122.pdf#page=6"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "失业率取会议前已公开的劳工统计局报告，季节调整。核心 PCE 和新增非农就业的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1966 年 10 月",
          "current": "3.9%",
          "previous": "3.8%",
          "change": "+0.1 个百分点",
          "releasedOn": "1966-11-04",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/october-1966-496917"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 2,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "当期经济政策指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661122.pdf#page=6"
      },
      "dissents": [
        {
          "name": "阿尔弗雷德·海斯",
          "alternative": "维持已经取得的较宽松条件，暂不主动继续放松。",
          "reason": "记录合并陈述两人的理由：国防支出上升、通胀和国际收支压力持续，应等待更明确的财政政策。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661122.pdf#page=6"
          }
        },
        {
          "name": "J. 杜威·达恩",
          "alternative": "维持已经取得的较宽松条件，暂不主动继续放松。",
          "reason": "记录合并陈述两人的理由：国防支出上升、通胀和国际收支压力持续，应等待更明确的财政政策。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661122.pdf#page=6"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1966-12-13",
    "decision": {
      "text": "继续寻求货币市场略为宽松，银行信用若重新快速扩张则停止",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "企业投资与消费再现降温，信用并未明显恢复，多数委员支持继续放松，四位委员则主张在已有程度上观察。",
      "expanded": true,
      "passages": [
        {
          "text": "企业厂房和设备支出调查出现三年来首次明显下修，消费者购买意向转弱，国防支出增势也可能放慢。就业仍增加，11 月失业率降至 3.7%，制成品和服务仍有成本压力，国际收支仍不稳。多数委员认为，增长持续减速而银行信用未扩张，进一步温和放松有助于支撑需求。对如何设定操作目标虽有不同看法，多数最终采用与 11 月相同的条件式指令。反对者认为应先观察此前宽松如何传导到银行信贷，并担心财政和国防支出仍可能重新推高成本与资金外流压力。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "公开市场操作与政策权衡",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661213.pdf#page=7"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "失业率取会议前已公开的劳工统计局报告，季节调整。核心 PCE 和新增非农就业的会前公开版本尚未核实。",
      "rows": [
        {
          "name": "失业率（季调）",
          "period": "1966 年 11 月",
          "current": "3.7%",
          "previous": "3.9%",
          "change": "−0.2 个百分点",
          "releasedOn": "1966-12-02",
          "releaseUrl": "https://fraser.stlouisfed.org/title/employment-situation-144/november-1966-496918"
        }
      ]
    },
    "vote": {
      "yes": 8,
      "no": 4,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "当期经济政策指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661213.pdf#page=7"
      },
      "dissents": [
        {
          "name": "阿尔弗雷德·海斯",
          "alternative": "维持已经取得的较宽松条件，暂不主动继续放松。",
          "reason": "记录合并陈述四人的理由：经济基本面与公共开支仍有支撑，成本、物价及资金外流有上行风险，应先观察已有宽松的传导。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661213.pdf#page=7"
          }
        },
        {
          "name": "J. 杜威·达恩",
          "alternative": "维持已经取得的较宽松条件，暂不主动继续放松。",
          "reason": "记录合并陈述四人的理由：经济基本面与公共开支仍有支撑，成本、物价及资金外流有上行风险，应先观察已有宽松的传导。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661213.pdf#page=7"
          }
        },
        {
          "name": "沃特罗斯·艾恩斯",
          "alternative": "维持已经取得的较宽松条件，暂不主动继续放松。",
          "reason": "记录合并陈述四人的理由：经济基本面与公共开支仍有支撑，成本、物价及资金外流有上行风险，应先观察已有宽松的传导。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661213.pdf#page=7"
          }
        },
        {
          "name": "查尔斯·谢泼德森",
          "alternative": "维持已经取得的较宽松条件，暂不主动继续放松。",
          "reason": "记录合并陈述四人的理由：经济基本面与公共开支仍有支撑，成本、物价及资金外流有上行风险，应先观察已有宽松的传导。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "正式反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19661213.pdf#page=7"
          }
        }
      ]
    }
  }
];
