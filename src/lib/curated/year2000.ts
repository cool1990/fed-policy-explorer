import type { StyledMeetingSummary } from "../styledSummary";

export const year2000: StyledMeetingSummary[] = [
  {
    "meetingId": "2000-05-16",
    "decision": {
      "text": "加息 50 个基点至 6.50%"
    },
    "reasons": {
      "judgment": "需求持续快于潜在供给、用工和成本压力升高，委员会把加息幅度从此前的 25 个基点扩大到 50 个基点。",
      "expanded": true,
      "passages": [
        {
          "text": "生产率快速增长提高了经济的供给能力，但消费和投资带动的需求扩张更快，劳动力市场已很紧，部分薪酬指标加速，基础通胀也出现上行迹象。委员预期利率上升和股市财富效应减弱迟早会拖慢支出，但眼下还缺少需求按可持续速度扩张的证据。与此前逐步收紧相比，一次加息 50 个基点能更快抑制需求与供给之间的差距，降低成本压力转化为持续通胀和更高通胀预期的风险。委员会仍认为风险偏向通胀，后续幅度留待逐次会议判断。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 3,
              "end": 4
            },
            "label": "当日声明",
            "locator": "站内第 3–4 段",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2000/20000516/",
            "officialTextStart": "Increases in demand have remained in excess"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "6 月 29 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20000516.htm",
            "officialTextStart": "A more forceful policy move"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业取会前最近一期 BLS 公报，前值按同一公报。核心 PCE 同比未核实会前版本。",
      "rows": [
        {
          "name": "失业率",
          "period": "2000 年 4 月",
          "current": "3.9%",
          "previous": "4.1%",
          "change": "−0.2 个百分点",
          "releasedOn": "2000-05-05",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_05052000.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2000 年 4 月",
          "current": "+34.0 万人",
          "previous": "+45.8 万人",
          "change": "−11.8 万人",
          "releasedOn": "2000-05-05",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_05052000.txt"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "6 月 29 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20000516.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Broaddus, Ferguson, Gramlich, Guynn"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2000-06-28",
    "decision": {
      "text": "维持利率在 6.50%"
    },
    "reasons": {
      "judgment": "需求放缓已出现初步迹象，前几次加息仍在传导，委员会决定先观察而非立即追加收紧。",
      "expanded": true,
      "passages": [
        {
          "text": "近期数据初步显示需求向潜在供给的增速靠拢，但这种变化还不稳固，劳动力市场依然异常紧张。委员认为，5 月较明显的加息以及此前的紧缩尚未全部传导至消费和投资；实际利率已相对较高，能源价格上涨也尚未明显推高长期通胀预期。离下一次例会有较长间隔，期间将有更多数据帮助判断需求能否持续放缓，在当时情况下推迟加息的风险不大。委员会一致维持 6.50%，声明仍认为通胀上行是首要风险。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 3,
              "end": 5
            },
            "label": "当日声明",
            "locator": "站内第 3–5 段",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2000/20000628/",
            "officialTextStart": "Recent data suggest that the expansion of aggregate demand"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 24 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20000628.htm",
            "officialTextStart": "The increasing though still tentative indications"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "就业取会前最近一期 BLS 公报，前值按同一公报。核心 PCE 同比未核实会前版本。",
      "rows": [
        {
          "name": "失业率",
          "period": "2000 年 5 月",
          "current": "4.1%",
          "previous": "3.9%",
          "change": "+0.2 个百分点",
          "releasedOn": "2000-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_06022000.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2000 年 5 月",
          "current": "+23.1 万人",
          "previous": "+41.4 万人",
          "change": "−18.3 万人",
          "releasedOn": "2000-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_06022000.txt"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "8 月 24 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20000628.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Broaddus, Ferguson, Gramlich, Guynn"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2000-08-22",
    "decision": {
      "text": "维持利率在 6.50%"
    },
    "reasons": {
      "judgment": "需求降温的证据比 6 月更充分，生产率增长仍快，委员会延续暂停，同时保留进一步收紧的准备。",
      "expanded": true,
      "passages": [
        {
          "text": "年中以来的统计和企业反馈都显示需求从先前的高增速放慢；同时劳动生产率仍以较快速度增长，使供给能够承接更多需求。这让委员更相信支出与供给的增速正在靠拢，而且早前加息的全部约束作用尚未体现。另一方面，劳动力市场仍偏紧，薪酬增速已抬高，能源涨价也可能影响预期。委员会一致维持 6.50%，给此前措施和生产率改善时间发挥作用。声明保留中期通胀上行风险判断，以便物价压力一旦重新加剧即可回应。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 3,
              "end": 5
            },
            "label": "当日声明",
            "locator": "站内第 3–5 段",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2000/20000822/",
            "officialTextStart": "Recent data have indicated that the expansion of aggregate demand"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 5 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20000822.htm",
            "officialTextStart": "the further evidence that moderating demand"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "会前最近公布值。核心 PCE 用当期指数与同一基期的上年同月值计算。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2000 年 6 月",
          "current": "1.68%",
          "previous": "1.73%",
          "change": "-0.05 个百分点",
          "releasedOn": "2000-08-01",
          "releaseUrl": "https://www.bea.gov/sites/default/files/newsreleases/national/pi/2000/pdf/pi0600.pdf#page=17"
        },
        {
          "name": "失业率",
          "period": "2000 年 7 月",
          "current": "4.0%",
          "previous": "4.0%",
          "change": "0.0 个百分点",
          "releasedOn": "2000-08-04",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_08042000.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2000 年 7 月",
          "current": "−10.8 万人",
          "previous": "+3.0 万人",
          "change": "−13.8 万人",
          "releasedOn": "2000-08-04",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_08042000.txt"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "10 月 5 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20000822.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Broaddus, Ferguson, Gramlich, Guynn"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2000-10-03",
    "decision": {
      "text": "维持利率在 6.50%"
    },
    "reasons": {
      "judgment": "需求增速已更接近潜在供给，委员愿继续等待，但用工紧张和能源涨价仍让通胀风险偏高。",
      "expanded": true,
      "passages": [
        {
          "text": "夏季以来，统计与企业反馈确认经济已从 1999 年末及上半年的高增长明显放慢，生产率改善也帮助控制单位成本。委员估计，春季以来较紧的金融条件和较高能源价格仍会进一步压低家庭及企业支出，没必要立即追加紧缩。然而可用劳动力仍被充分利用，能源价格若长期偏高，可能传导到通胀预期；长期利率回落也可能抵消部分约束。因此，全体维持 6.50%，并保留风险偏向通胀的表述。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 3,
              "end": 5
            },
            "label": "当日声明",
            "locator": "站内第 3–5 段",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2000/20001003/",
            "officialTextStart": "Recent data have indicated that the expansion of aggregate demand"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "11 月 16 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001003.htm",
            "officialTextStart": "Against the backdrop of these uncertainties"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "会前最近公布值。核心 PCE 用当期指数与同一基期的上年同月值计算。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2000 年 8 月",
          "current": "1.75%",
          "previous": "1.65%",
          "change": "+0.10 个百分点",
          "releasedOn": "2000-09-29",
          "releaseUrl": "https://www.bea.gov/sites/default/files/newsreleases/national/pi/2000/pdf/pi0800.pdf#page=5"
        },
        {
          "name": "失业率",
          "period": "2000 年 8 月",
          "current": "4.1%",
          "previous": "4.0%",
          "change": "+0.1 个百分点",
          "releasedOn": "2000-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_09012000.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2000 年 8 月",
          "current": "−10.5 万人",
          "previous": "−5.1 万人",
          "change": "−5.4 万人",
          "releasedOn": "2000-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_09012000.txt"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "11 月 16 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001003.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Broaddus, Ferguson, Gramlich, Guynn"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2000-11-15",
    "decision": {
      "text": "维持利率在 6.50%"
    },
    "reasons": {
      "judgment": "经济放缓和信心走弱已很清楚，但委员会认为需求降温还不足以确保通胀回落，因此暂不调低利率。",
      "expanded": true,
      "passages": [
        {
          "text": "最新情况显示经济活动明显减速，消费者和企业信心下降，信贷与市场条件收紧也在约束支出。与此同时，失业率仍低，部分核心通胀指标缓慢上行，个别委员认为已接近或略超过长期可接受水平。较高能源价格迄今对核心物价影响有限，却仍可能抬升通胀预期。委员会判断金融条件的约束仍有助于控制通胀，担心过早转变声明的风险表述会令市场条件不必要地转松，最终一致维持 6.50% 和原有通胀风险判断。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 3,
              "end": 4
            },
            "label": "当日声明",
            "locator": "站内第 3–4 段",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2000/20001115/",
            "officialTextStart": "The utilization of the pool of available workers"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "12 月 21 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001115.htm",
            "officialTextStart": "Despite clear indications of a more moderate expansion"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "会前最近公布值。核心 PCE 用当期指数与同一基期的上年同月值计算。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2000 年 9 月",
          "current": "1.71%",
          "previous": "1.75%",
          "change": "-0.04 个百分点",
          "releasedOn": "2000-10-30",
          "releaseUrl": "https://www.bea.gov/sites/default/files/newsreleases/national/pi/2000/pdf/pi0900.pdf#page=5"
        },
        {
          "name": "失业率",
          "period": "2000 年 10 月",
          "current": "3.9%",
          "previous": "3.9%",
          "change": "0.0 个百分点",
          "releasedOn": "2000-11-03",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_11032000.txt"
        },
        {
          "name": "新增非农就业",
          "period": "2000 年 10 月",
          "current": "+13.7 万人",
          "previous": "+19.5 万人",
          "change": "−5.8 万人",
          "releasedOn": "2000-11-03",
          "releaseUrl": "https://www.bls.gov/news.release/history/empsit_11032000.txt"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "12 月 21 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001115.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Broaddus, Ferguson, Gramlich, Guynn, Kelley, Meyer, Moskow"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2000-12-19",
    "decision": {
      "text": "维持利率在 6.50%"
    },
    "reasons": {
      "judgment": "企业销售和利润、信心与金融条件同时走弱，委员会把主要风险转向经济疲软，但等待数据确认后再决定是否降息。",
      "expanded": true,
      "passages": [
        {
          "text": "能源成本挤压家庭购买力和企业利润，销售和盈利低于预期，消费信心下降，部分金融市场也出现压力。多条线索指向经济较 11 月预想的更弱，委员因此把声明中的主要风险从通胀改为经济疲软。部分委员认为当场降息的理由已经很强，但对需求可能疲弱多久、当前数据能否代表趋势仍有疑问，最终一致先维持利率。有别于此前的观望，这次纪要明确记载，如果随后信息证实经济继续减弱，委员会准备在下次例会前迅速行动。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 3,
              "end": 4
            },
            "label": "当日声明",
            "locator": "站内第 3–4 段",
            "officialUrl": "https://www.federalreserve.gov/boarddocs/press/general/2000/20001219/",
            "officialTextStart": "The drag on demand and profits from rising energy costs"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2001 年 2 月 1 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001219.htm",
            "officialTextStart": "the intention of the Committee to act promptly"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "会前最近公布值。核心 PCE 用当期指数与同一基期的上年同月值计算。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2000 年 10 月",
          "current": "1.69%",
          "previous": "1.68%",
          "change": "+0.01 个百分点",
          "releasedOn": "2000-11-30",
          "releaseUrl": "https://www.bea.gov/sites/default/files/newsreleases/national/pi/2000/pdf/pi1000.pdf#page=4"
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
        "label": "2001 年 2 月 1 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20001219.htm",
        "officialTextStart": "Votes for this action: Messrs. Greenspan, McDonough, Broaddus, Ferguson, Gramlich, Guynn"
      },
      "dissents": []
    }
  }
];
