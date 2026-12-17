import type { StyledMeetingSummary } from "../styledSummary";

export const year1960: StyledMeetingSummary[] = [
  {
    "meetingId": "1960-01-12",
    "decision": {
      "text": "续行限制通胀性信用扩张的公开市场指令",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "钢铁劳资争议解决后，多数经济指标走强，委员会维持此前的信用约束，观察复产后的融资与物价。",
      "expanded": true,
      "passages": [
        {
          "text": "钢铁停工结束消除了生产前景的一大不确定性，12 月工业生产和建筑均回升，批发价格与上年大体相当。年末市场一度偏紧，既来自季节性融资需要，也来自罢工期间库存下降后的补库需求，年初利率则趋稳或略降。一些委员愿在既有指令下稍松，以促成适度货币供给增长并避免利率压力过强；另一些担心市场过于乐观、信贷一旦过度扩张会带来新的物价压力。多数最终保持政策不变。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会经济评估及公开市场操作",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600112.pdf#page=4"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "工业生产为会前公开公布的季调指数（1947–49 年平均值 = 100），前值取同一版本。核心 PCE、失业率和非农新增就业的会前公开版本未核实。",
      "rows": [
        {
          "name": "工业生产指数",
          "period": "1959 年 11 月",
          "current": "148",
          "previous": "147",
          "change": "+1 点",
          "releasedOn": "1959-12-15",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/publications/FRB/1950s/frb_121959.pdf#page=36"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "公开市场指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600112.pdf#page=4"
      },
      "dissents": [
        {
          "name": "A. L. 米尔斯",
          "alternative": "将指令的重心放在支持可持续增长和就业，同时防范通胀性信用扩张。",
          "reason": "他也认可应约束商业银行信用扩张，但认为现有措辞及其执行给支持合理货币增长的新信贷留出的余地不足。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "米尔斯反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600112.pdf#page=4"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1960-01-26",
    "decision": {
      "text": "续签原公开市场指令，维持近几周信用约束",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济保持活跃，但罢工后的反弹未达到部分市场人士预想的力度。财政部大额融资在即，委员会维持既有约束。",
      "expanded": true,
      "passages": [
        {
          "text": "钢铁罢工结束后，生产和就业从低位快速回升，但企业预期较两周前降温。银行信贷大体按通常季节性收缩，非银行投资者对短期国债的需求旺盛，国库券收益率下降，但部分市场仍感觉信用偏紧。数位委员认为，若没有财政部大额融资临近，可以略减会员银行准备金压力；没有委员赞成进一步加码。最终委员会续签限制通胀性信用扩张的指令，维持近几周的操作力度。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会经济评估及公开市场操作",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600126.pdf#page=3"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "工业生产为会前公开公布的季调指数（1947–49 年平均值 = 100），前值取同一版本。核心 PCE、失业率和非农新增就业的会前公开版本未核实。",
      "rows": [
        {
          "name": "工业生产指数",
          "period": "1959 年 12 月",
          "current": "165",
          "previous": "156",
          "change": "+9 点",
          "releasedOn": "1960-01-15",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/publications/FRB/1960s/frb_011960.pdf#page=29"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "公开市场指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600126.pdf#page=3"
      },
      "dissents": [
        {
          "name": "A. L. 米尔斯",
          "alternative": "将指令的重心放在支持可持续增长和就业，同时防范通胀性信用扩张。",
          "reason": "他仍倾向于略低于过去数月的信用限制力度，希望修订措辞以体现这一操作偏好。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "米尔斯反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600126.pdf#page=3"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1960-02-09",
    "decision": {
      "text": "续签原公开市场指令，避免进一步收紧",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "经济仍在扩张，但复产后预期的过热尚未出现，委员会维持指令，同时形成避免继续收紧的共识。",
      "expanded": true,
      "passages": [
        {
          "text": "就业大体维持，1 月建筑活动走高，工业生产的内部初估也较此前强。然而，市场从年初的过度乐观回落，货币市场条件因市场自身变化转松，利率下降，银行贷款回吐此前季节性增量。货币供应略有回落，委员普遍认为温和货币增长是合适的。多数委员赞成继续观察，有些委员倾向略放松。委员会研究过把指令重心改为支持增长和就业，但多数认为当时的形势还不足以发出正式政策转向的信号。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会经济评估及公开市场操作",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600209.pdf#page=4"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "工业生产为会前公开公布的季调指数（1947–49 年平均值 = 100），前值取同一版本。核心 PCE、失业率和非农新增就业的会前公开版本未核实。",
      "rows": [
        {
          "name": "工业生产指数",
          "period": "1959 年 12 月",
          "current": "165",
          "previous": "156",
          "change": "+9 点",
          "releasedOn": "1960-01-15",
          "releaseUrl": "https://fraser.stlouisfed.org/files/docs/publications/FRB/1960s/frb_011960.pdf#page=29"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 1,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "公开市场指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600209.pdf#page=4"
      },
      "dissents": [
        {
          "name": "A. L. 米尔斯",
          "alternative": "将指令的重心放在支持可持续增长和就业，同时防范通胀性信用扩张。",
          "reason": "他延续此前意见，主张在防范通胀性信用扩张的同时，把可持续增长和就业放在指令重点。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "米尔斯反对意见",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600209.pdf#page=4"
          }
        }
      ]
    }
  },
  {
    "meetingId": "1960-03-01",
    "decision": {
      "text": "修改公开市场指令，适度减轻银行准备金压力",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "罢工后的复产动力可能消退，异常信贷扩张仍未出现。委员会将指令重心转向增长与就业，允许准备金供应略为宽裕。",
      "expanded": true,
      "passages": [
        {
          "text": "产出及零售的绝对水平仍高，但新订单回落、库存上升，2 月工业生产可能不再增加，表明复产推动的增长可能先于其他需求动力减弱。城市银行贷款增加的同时，活期存款和货币供应偏弱；3 月中旬税款和股息支付临近，也可能增加短期流动性需要。委员会一致同意适度减轻准备金约束，并将指令改为支持活动与就业的可持续增长，同时防止信用过度扩张。另项维持国债回购操作授权的表决以 11 比 1 通过，罗伯逊反对保留原授权。",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "委员会经济评估及公开市场操作",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600301.pdf#page=4"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "policy_actions",
            "label": "美联储《公开市场政策行动记录》",
            "locator": "单独的国债回购授权表决",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600301.pdf#page=5"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "工业生产为会前公开公布的季调指数（1947–49 年平均值 = 100），前值取同一版本。核心 PCE、失业率和非农新增就业的会前公开版本未核实。",
      "rows": [
        {
          "name": "工业生产指数",
          "period": "1960 年 1 月",
          "current": "169",
          "previous": "165",
          "change": "+4 点",
          "releasedOn": "1960-02-16",
          "releaseUrl": "https://fraser.stlouisfed.org/title/federal-reserve-bulletin-62/february-1960-21302/fulltext"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "policy_actions",
        "label": "美联储《公开市场政策行动记录》",
        "locator": "公开市场指令正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/files/fomcropa19600301.pdf#page=4"
      },
      "dissents": []
    }
  }
];
