import type { StyledMeetingSummary } from "../styledSummary";

export const year2020: StyledMeetingSummary[] = [
  {
    "meetingId": "2020-01-29",
    "decision": {
      "text": "维持联邦基金利率目标区间在 1.50%–1.75%"
    },
    "reasons": {
      "judgment": "劳动力市场仍强，家庭支出保持增长，但通胀低于目标、投资和出口偏弱，委员一致维持当前利率。",
      "expanded": true,
      "passages": [
        {
          "text": "2019 年三次降息后，经济仍温和扩张，就业增加、失业率处低位。居民支出增幅被评为温和，企业固定投资和出口仍疲弱。年度整体及核心通胀均低于 2%，市场通胀补偿偏低。委员认为原有利率可以支持扩张与稳健就业，并使通胀回到目标，因此维持区间。声明还把「接近」2% 改为「回到」对称的 2% 目标，强调需要看到实际通胀回升。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–3 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200129a.htm",
            "officialTextStart": "Information received since the Federal Open Market Committee met in",
            "paragraphs": {
              "start": 1,
              "end": 3
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2 月 19 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200129.htm",
            "officialTextStart": "Committee Policy Action"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2019 年 11 月",
          "current": "1.6%",
          "previous": "1.7%",
          "change": "−0.1 个百分点",
          "releasedOn": "2019-12-20",
          "releaseUrl": "https://www.bea.gov/news/2019/personal-income-and-outlays-november-2019"
        },
        {
          "name": "失业率",
          "period": "2019 年 12 月",
          "current": "3.5%",
          "previous": "3.5%",
          "change": "0.0 个百分点",
          "releasedOn": "2020-01-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01102020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2019 年 12 月",
          "current": "+14.5 万人",
          "previous": "+25.6 万人",
          "change": "−11.1 万人",
          "releasedOn": "2020-01-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01102020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200129a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 4,
          "end": 4
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-03-02",
    "decision": {
      "text": "紧急降息 50 个基点至 1.00%–1.25%"
    },
    "reasons": {
      "judgment": "疫情传播和市场波动迅速改变增长风险，委员会一致在例会前降息。",
      "expanded": true,
      "passages": [
        {
          "text": "决策时最新就业数据仍显示经济基础较强，但病毒传播构成新的下行风险。电话会议讨论了公众回避旅行等接触密集活动、供应链中断及市场风险溢价走高如何抑制消费与投资。利率工具很难消除公共卫生冲击，但可以减轻金融条件收紧对家庭和企业的二次影响，保持信贷可得并支持经济。委员会一致决定降息半个百分点，次日上午对外公布。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–1 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200303a.htm",
            "officialTextStart": "The fundamentals of the U.S",
            "paragraphs": {
              "start": 1,
              "end": 1
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "4 月 8 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200315.htm",
            "officialTextStart": "A joint meeting of the Federal Open Market Committee and the Board of Governors was held by videoconference on March 2"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 1 月",
          "current": "1.6%",
          "previous": "1.5%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-02-28",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-january-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 1 月",
          "current": "3.6%",
          "previous": "3.5%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-02-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_02072020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 1 月",
          "current": "+22.5 万人",
          "previous": "+14.7 万人",
          "change": "+7.8 万人",
          "releasedOn": "2020-02-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_02072020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200303a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 2,
          "end": 2
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-03-15",
    "decision": {
      "text": "降息 100 个基点至 0%–0.25%，启动至少 7,000 亿美元资产购买"
    },
    "reasons": {
      "judgment": "疫情导致经济骤停，国债和按揭证券市场失序，多数委员把利率降至接近零并安排大额购债。",
      "expanded": true,
      "passages": [
        {
          "text": "疫情在美国和海外蔓延，公共卫生应对已干扰经济活动，全球金融条件明显收紧。3 月初降息后，国债及机构按揭支持证券的市场流动性继续恶化，威胁到贷款与金融条件。多数委员判断有必要一次把政策利率降至接近零，并把国债和机构按揭支持证券持仓至少增加 5,000 亿和 2,000 亿美元，以支持交易和信贷传导。梅斯特支持全部稳定市场和信贷流动的措施，但倾向把利率降到 0.50%–0.75%。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200315a.htm",
            "officialTextStart": "The coronavirus outbreak has harmed communities and disrupted economic",
            "paragraphs": {
              "start": 1,
              "end": 4
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "4 月 8 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200315.htm",
            "officialTextStart": "Committee Policy Action",
            "paragraphs": {
              "start": 73,
              "end": 75
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 1 月",
          "current": "1.6%",
          "previous": "1.5%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-02-28",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-january-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 2 月",
          "current": "3.5%",
          "previous": "3.6%",
          "change": "−0.1 个百分点",
          "releasedOn": "2020-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 2 月",
          "current": "+27.3 万人",
          "previous": "+27.3 万人",
          "change": "0.0 万人",
          "releasedOn": "2020-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062020.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200315a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "洛蕾塔·梅斯特（Loretta J. Mester）",
          "alternative": "把目标区间降至 0.50%–0.75%",
          "reason": "她偏好此次降息 50 个基点，同时全力支持有关市场运行及家庭企业信用流动的措施。",
          "source": {
            "doc": "minutes",
            "label": "4 月 8 日公布的纪要",
            "locator": "反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200315.htm",
            "officialTextStart": "President Mester was fully supportive"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2020-03-23",
    "decision": {
      "text": "按市场需要购买国债和机构按揭证券，纳入机构商业按揭证券",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "固定的最低购债额已经不足以表达所需支持力度，委员会改为按恢复市场运行及政策传导所需规模购买。",
      "expanded": true,
      "passages": [
        {
          "text": "国债、按揭债券及其他信用市场的剧烈波动正危及居民与企业融资。3 月 15 日的安排设定了至少 5,000 亿美元国债和 2,000 亿美元机构按揭证券的持仓增量；本次委员会把操作转为按需购买，并纳入机构商业按揭支持证券。与此同时，纽约联储获指示继续提供回购操作。购买力度随市场情况调整，旨在保障交易与政策传导，联邦基金利率仍按此前有效下限区间执行。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–2 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323a.htm",
            "officialTextStart": "The Federal Reserve is committed to use its full range of tools",
            "paragraphs": {
              "start": 1,
              "end": 2
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 20 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200429.htm",
            "officialTextStart": "By notation vote concluded on March 23"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 1 月",
          "current": "1.6%",
          "previous": "1.5%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-02-28",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-january-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 2 月",
          "current": "3.5%",
          "previous": "3.6%",
          "change": "−0.1 个百分点",
          "releasedOn": "2020-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 2 月",
          "current": "+27.3 万人",
          "previous": "+27.3 万人",
          "change": "0.0 万人",
          "releasedOn": "2020-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323a.htm",
        "officialTextStart": "Voting (by notation) for the monetary policy action",
        "paragraphs": {
          "start": 3,
          "end": 3
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-03-31",
    "decision": {
      "text": "批准临时外国和国际货币当局回购工具（FIMA）",
      "label": "政策决定"
    },
    "reasons": {
      "judgment": "全球美元融资吃紧可能迫使官方机构卖出美债，委员会批准临时回购安排，为这些机构提供另一种短期美元来源。",
      "expanded": true,
      "passages": [
        {
          "text": "持有纽约联储账户的外国央行与国际货币当局可暂时以美债换取美元，再把资金提供给其司法辖区的机构。这样，机构筹措美元不必单靠公开市场出售美债，有助于缓解市场失灵和国内信贷传导受损。该工具补充现有央行美元互换，而非改变联邦基金利率。官方纪要记载委员会书面一致批准该措施，但未单列赞成票人数。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–2 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200331a.htm",
            "officialTextStart": "The Federal Reserve on Tuesday announced the establishment of a temporary",
            "paragraphs": {
              "start": 1,
              "end": 2
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 20 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200429.htm",
            "officialTextStart": "By notation vote concluded on March 31"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 2 月",
          "current": "1.8%",
          "previous": "1.7%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-03-27",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-february-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 2 月",
          "current": "3.5%",
          "previous": "3.6%",
          "change": "−0.1 个百分点",
          "releasedOn": "2020-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 2 月",
          "current": "+27.3 万人",
          "previous": "+27.3 万人",
          "change": "0.0 万人",
          "releasedOn": "2020-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062020.htm"
        }
      ]
    },
    "vote": {
      "yes": null,
      "no": 0,
      "source": {
        "doc": "minutes",
        "label": "5 月 20 日公布的纪要",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200429.htm",
        "officialTextStart": "To address intensifying strains in global financial markets"
      },
      "dissents": [],
      "note": "一致通过，反对 0 票，纪要未列赞成票人数。"
    }
  },
  {
    "meetingId": "2020-04-29",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0%–0.25%，继续按市场需要购买证券"
    },
    "reasons": {
      "judgment": "疫情和防疫措施已造成急剧收缩与失业，委员会保持近零利率和按需购买，等待经济渡过冲击。",
      "expanded": true,
      "passages": [
        {
          "text": "停业和防疫限制同时压低生产、支出与就业，油价下跌及需求疲弱使物价压力进一步减弱。此前工具改善了部分市场交易与信贷流动，但疫情进展和持续时间仍高度不确定。委员会判断，近零利率应维持至有信心经济熬过冲击、重新走上实现充分就业和物价稳定的道路。并继续根据国债、机构住房和商业按揭证券市场运行需要购债，避免信贷恶化放大冲击。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–5 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200429a.htm",
            "officialTextStart": "The Federal Reserve is committed to using its full range of tools to",
            "paragraphs": {
              "start": 1,
              "end": 5
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 20 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200429.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 2 月",
          "current": "1.8%",
          "previous": "1.7%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-03-27",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-february-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 3 月",
          "current": "4.4%",
          "previous": "3.5%",
          "change": "+0.9 个百分点",
          "releasedOn": "2020-04-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04032020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 3 月",
          "current": "−70.1 万人",
          "previous": "+27.5 万人",
          "change": "−97.6 万人",
          "releasedOn": "2020-04-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04032020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200429a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 6,
          "end": 6
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-06-10",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0%–0.25%，至少按当时速度继续购债"
    },
    "reasons": {
      "judgment": "就业报告出现初步反弹，但经济仍遭受严重损失，委员会把购买安排表述为至少维持当前速度。",
      "expanded": true,
      "passages": [
        {
          "text": "5 月就业回升，但仅弥补前几个月大幅减少的一部分，需求疲弱和油价下跌仍压低通胀，疫情对未来活动和用工的威胁很大。委员会承诺保持近零利率，直至有信心疫情冲击已度过、经济重回实现双重目标的轨道。国债和机构按揭证券仍至少以当时速度增持，用以维持交易顺畅及信贷传导。部分与会者讨论了如何更明确地说明未来利率和资产购买安排，当次未改为具体结果门槛。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–5 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200610a.htm",
            "officialTextStart": "The Federal Reserve is committed to using its full range of tools to",
            "paragraphs": {
              "start": 1,
              "end": 5
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "7 月 1 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200610.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 4 月",
          "current": "1.0%",
          "previous": "1.7%",
          "change": "−0.7 个百分点",
          "releasedOn": "2020-05-29",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-april-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 5 月",
          "current": "13.3%",
          "previous": "14.7%",
          "change": "−1.4 个百分点",
          "releasedOn": "2020-06-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06052020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 5 月",
          "current": "+250.9 万人",
          "previous": "−2068.7 万人",
          "change": "+2319.6 万人",
          "releasedOn": "2020-06-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06052020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200610a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 6,
          "end": 6
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-07-29",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0%–0.25%，维持当时购债速度下限"
    },
    "reasons": {
      "judgment": "活动和就业已从最差时期反弹，但距疫情前水平仍远，委员会维持现有宽松并强调复苏依赖疫情进展。",
      "expanded": true,
      "passages": [
        {
          "text": "重新开放推动消费与就业回升，但这一改善仍不完全，新一轮病例上升也可能使招聘和支出再次停顿。活动与就业低于年初、油价和需求疲软抑制通胀。委员会因此保留近零利率和至少以当前速度购买国债及机构按揭证券的安排。与会者讨论未来可用经济结果描述政策路径，但面对高度不确定的公共卫生前景，当次维持既有指引，把疫情走向明确为决定经济路径的主要条件。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–5 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200729a.htm",
            "officialTextStart": "The Federal Reserve is committed to using its full range of tools to",
            "paragraphs": {
              "start": 1,
              "end": 5
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 19 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200729.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 5 月",
          "current": "1.0%",
          "previous": "1.0%",
          "change": "0.0 个百分点",
          "releasedOn": "2020-06-26",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-may-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 6 月",
          "current": "11.1%",
          "previous": "13.3%",
          "change": "−2.2 个百分点",
          "releasedOn": "2020-07-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07022020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 6 月",
          "current": "+480.0 万人",
          "previous": "+269.9 万人",
          "change": "+210.1 万人",
          "releasedOn": "2020-07-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07022020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200729a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 6,
          "end": 6
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-09-16",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0%–0.25%，转用就业和通胀结果指引"
    },
    "reasons": {
      "judgment": "就业尚未恢复、通胀长期偏低，委员会把新的平均通胀框架落实为具体的近零利率指引。",
      "expanded": true,
      "passages": [
        {
          "text": "产出与就业已有回升，但仍远低于年初；需求和油价疲弱继续压低通胀。新指引预计维持近零利率，直至就业达到委员会评估的充分就业水平、通胀升至 2% 且有望在一段时间适度超过 2%。这有助于让经历长期低通胀后的平均通胀回到 2%，同时稳定长期预期。购债继续至少维持当时速度。两张反对票都不反对当前利率，卡普兰希望在复苏上轨后保留更大灵活度，卡什卡里则偏好明确等待核心通胀持续达到 2%。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–5 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200916a.htm",
            "officialTextStart": "The Federal Reserve is committed to using its full range of tools to",
            "paragraphs": {
              "start": 1,
              "end": 5
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 7 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200916.htm",
            "officialTextStart": "All members agreed to incorporate into the postmeeting statement"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 7 月",
          "current": "1.3%",
          "previous": "1.1%",
          "change": "+0.2 个百分点",
          "releasedOn": "2020-08-28",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-july-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 8 月",
          "current": "8.4%",
          "previous": "10.2%",
          "change": "−1.8 个百分点",
          "releasedOn": "2020-09-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09042020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 8 月",
          "current": "+137.1 万人",
          "previous": "+173.4 万人",
          "change": "−36.3 万人",
          "releasedOn": "2020-09-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09042020.htm"
        }
      ]
    },
    "vote": {
      "yes": 8,
      "no": 2,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20200916a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 6,
          "end": 7
        }
      },
      "dissents": [
        {
          "name": "罗伯特·卡普兰（Robert S. Kaplan）",
          "alternative": "在经济度过冲击并接近目标轨道后保留利率灵活性",
          "reason": "他赞同当下维持利率，但希望经济确定已渡过冲击并走上目标轨道后拥有更大的选择。",
          "source": {
            "doc": "minutes",
            "label": "10 月 7 日公布的纪要",
            "locator": "反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200916.htm",
            "officialTextStart": "President Kaplan dissented"
          }
        },
        {
          "name": "尼尔·卡什卡里（Neel Kashkari）",
          "alternative": "维持近零利率至核心通胀持续达到 2%",
          "reason": "他偏好用已实现且持续的核心通胀为条件。",
          "source": {
            "doc": "minutes",
            "label": "10 月 7 日公布的纪要",
            "locator": "反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20200916.htm",
            "officialTextStart": "President Kashkari dissented"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2020-11-05",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0%–0.25%，维持当时购债速度下限"
    },
    "reasons": {
      "judgment": "复苏继续但离充分就业和通胀目标仍远，委员会一致保留近零利率与购债安排。",
      "expanded": true,
      "passages": [
        {
          "text": "就业与活动从疫情低点继续恢复，但仍明显弱于年初。低需求与先前油价下跌压低通胀，疫情则令短期复苏易受干扰。委员会维持 9 月基于实际就业和通胀结果的利率指引，并继续至少按当前速度购买国债和机构按揭支持证券，以延续顺畅市场运作和宽松金融条件。纪要显示，委员讨论了购债构成、期限和沟通方式的调整选择，当次未改变速度。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–5 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20201105a.htm",
            "officialTextStart": "The Federal Reserve is committed to using its full range of tools to",
            "paragraphs": {
              "start": 1,
              "end": 5
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "11 月 25 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20201105.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 9 月",
          "current": "1.5%",
          "previous": "1.4%",
          "change": "+0.1 个百分点",
          "releasedOn": "2020-10-30",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-september-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 9 月",
          "current": "7.9%",
          "previous": "8.4%",
          "change": "−0.5 个百分点",
          "releasedOn": "2020-10-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10022020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 9 月",
          "current": "+66.1 万人",
          "previous": "+148.9 万人",
          "change": "−82.8 万人",
          "releasedOn": "2020-10-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10022020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20201105a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 6,
          "end": 6
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2020-12-16",
    "decision": {
      "text": "维持联邦基金利率目标区间在 0%–0.25%，以双重目标取得实质性进一步进展为购债指引"
    },
    "reasons": {
      "judgment": "就业修复在疫情反复中放慢，委员会明确购债持续条件，让资产购买支持复苏的承诺更可预期。",
      "expanded": true,
      "passages": [
        {
          "text": "尽管疫苗消息提高了中期前景，病例上升与限制措施仍对近期生产、消费及就业构成压力，通胀也偏低。委员会继续保持近零利率，并明确至少每月增持 800 亿美元国债和 400 亿美元机构按揭证券，直到就业和物价目标取得实质性进一步进展。此门槛用于决定何时调整购买力度；近零利率仍适用 9 月提出的、要求达到更明确就业和通胀结果的指引。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–5 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20201216a.htm",
            "officialTextStart": "The Federal Reserve is committed to using its full range of tools to",
            "paragraphs": {
              "start": 1,
              "end": 5
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2021 年 1 月 6 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20201216.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2020 年 10 月",
          "current": "1.4%",
          "previous": "1.6%",
          "change": "−0.2 个百分点",
          "releasedOn": "2020-11-25",
          "releaseUrl": "https://www.bea.gov/news/2020/personal-income-and-outlays-october-2020"
        },
        {
          "name": "失业率",
          "period": "2020 年 11 月",
          "current": "6.7%",
          "previous": "6.9%",
          "change": "−0.2 个百分点",
          "releasedOn": "2020-12-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12042020.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2020 年 11 月",
          "current": "+24.5 万人",
          "previous": "+61.0 万人",
          "change": "−36.5 万人",
          "releasedOn": "2020-12-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12042020.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20201216a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 6,
          "end": 6
        }
      },
      "dissents": []
    }
  }
];
