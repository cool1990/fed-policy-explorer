import type { StyledMeetingSummary } from "../styledSummary";

export const year2006: StyledMeetingSummary[] = [
  {
    "meetingId": "2006-01-31",
    "decision": {
      "text": "加息 25 个基点至 4.50%"
    },
    "reasons": {
      "judgment": "近期经济数据虽有波动，但委员会判断扩张仍稳健，选择再加息一步，防止资源趋紧和能源涨价逐步推高通胀。",
      "expanded": true,
      "passages": [
        {
          "text": "当时核心通胀仍相对温和，长期通胀预期也受控。纪要显示，企业普遍仍难把投入成本全面转嫁给客户；如果能源价格趋稳、预期保持稳定，已有的涨价传导也可能减弱。不过，一些委员认为劳动力和产能已接近充分利用，需求继续扩张叠加高能源价格，会增加物价压力。本次加息旨在控制这种上行风险。委员们同时认为政策已接近当前前景所需的水平，对接下来是否还要收紧的把握比之前更低，下一步更依赖新数据。",
          "source": {
            "doc": "statement",
            "label": "1 月 31 日声明",
            "paragraphs": {
              "start": 2,
              "end": 3
            },
            "locator": "第 2–3 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060131a.htm",
            "officialTextStart": "Although recent economic data have been uneven"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2 月 21 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060131.htm",
            "officialTextStart": "Although the stance of policy seemed close to where it needed to be"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 1 月 31 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2005 年 12 月",
          "current": "1.9%",
          "previous": "1.9%",
          "change": "0.0 个百分点",
          "releasedOn": "2006-01-30",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-december-2005"
        },
        {
          "name": "失业率",
          "period": "2005 年 12 月",
          "current": "4.9%",
          "previous": "5.0%",
          "change": "−0.1 个百分点",
          "releasedOn": "2006-01-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01062006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2005 年 12 月",
          "current": "+10.8 万人",
          "previous": "+30.5 万人",
          "change": "−19.7 万人",
          "releasedOn": "2006-01-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01062006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "1 月 31 日声明",
        "paragraphs": {
          "start": 4,
          "end": 4
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060131a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2006-03-28",
    "decision": {
      "text": "加息 25 个基点至 4.75%"
    },
    "reasons": {
      "judgment": "年初增长强劲反弹、需求仍旺，委员会认为现在停手会让通胀上行风险过高，因此再加息一次。",
      "expanded": true,
      "passages": [
        {
          "text": "委员会认为上年第四季度放缓很大程度上源于暂时性因素，今年一季度增长已明显反弹，产出可能已接近经济可持续的水平。生产率提高压住了单位劳动力成本，能源和原材料涨价对核心通胀的传导也仍有限。不过，这些有利因素还不足以抵消旺盛需求、较高资源利用率和大宗商品价格共同带来的通胀风险，所有委员因此支持加息 25 个基点。多位委员同时认为收紧周期可能接近尾声，担心前几次加息的滞后影响导致收紧过度。声明保留了进一步收紧的可能，实际是否需要再加息仍取决于新数据。",
          "source": {
            "doc": "statement",
            "label": "3 月 28 日声明",
            "paragraphs": {
              "start": 2,
              "end": 3
            },
            "locator": "第 2–3 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060328a.htm",
            "officialTextStart": "The slowing of the growth of real GDP in the fourth quarter of 2005"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "4 月 18 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060328.htm",
            "officialTextStart": "Since the available indicators showed that the economy"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 3 月 28 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 1 月",
          "current": "1.8%",
          "previous": "1.9%",
          "change": "−0.1 个百分点",
          "releasedOn": "2006-03-01",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-january-2006"
        },
        {
          "name": "失业率",
          "period": "2006 年 2 月",
          "current": "4.8%",
          "previous": "4.7%",
          "change": "+0.1 个百分点",
          "releasedOn": "2006-03-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03102006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 2 月",
          "current": "+24.3 万人",
          "previous": "+17.0 万人",
          "change": "+7.3 万人",
          "releasedOn": "2006-03-10",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03102006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "3 月 28 日声明",
        "paragraphs": {
          "start": 4,
          "end": 4
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060328a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2006-05-10",
    "decision": {
      "text": "加息 25 个基点至 5.00%"
    },
    "reasons": {
      "judgment": "年初经济强劲反弹，核心通胀略超预期，委员会选择再加息一步，同时观察此前收紧对楼市和需求的影响。",
      "expanded": true,
      "passages": [
        {
          "text": "一季度经济从前一季的放缓中强劲反弹，劳动力和生产资源的使用程度已较高。能源和原材料涨价当时对核心通胀的传导仍有限，生产率提高也压住了单位劳动力成本，但纪要显示，核心通胀已略高于预期，部分委员认为已接近自己可接受区间的上端；美元走弱及部分通胀预期指标抬升，又增添了物价继续走高的风险。委员也看到另一面：此前连续加息叠加长期利率上升，可能比预期更明显地压低楼市和需求。会议讨论的选项从维持利率到加息 50 个基点，最终一致选择加息 25 个基点，并强调之后是否还需要收紧、何时收紧，要看新数据如何改变经济前景。",
          "source": {
            "doc": "statement",
            "label": "5 月 10 日声明",
            "paragraphs": {
              "start": 2,
              "end": 4
            },
            "locator": "第 2–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060510a.htm",
            "officialTextStart": "Economic growth has been quite strong so far this year"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "5 月 31 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060510.htm",
            "officialTextStart": "Although the Committee discussed policy approaches"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 5 月 10 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 3 月",
          "current": "2.0%",
          "previous": "1.8%",
          "change": "+0.2 个百分点",
          "releasedOn": "2006-05-01",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-march-2006"
        },
        {
          "name": "失业率",
          "period": "2006 年 4 月",
          "current": "4.7%",
          "previous": "4.7%",
          "change": "0.0 个百分点",
          "releasedOn": "2006-05-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_05052006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 4 月",
          "current": "+13.8 万人",
          "previous": "+20.0 万人",
          "change": "−6.2 万人",
          "releasedOn": "2006-05-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_05052006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "5 月 10 日声明",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060510a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2006-06-29",
    "decision": {
      "text": "加息 25 个基点至 5.25%"
    },
    "reasons": {
      "judgment": "楼市降温已拖慢增长，但核心通胀偏高且通胀前景转差，委员会选择再加息一次，同时把下一步留给新数据。",
      "expanded": true,
      "passages": [
        {
          "text": "年初的强劲增长已有所放缓，楼市转冷，之前的加息和能源涨价也在逐步压低需求。生产率提高抑制了单位劳动力成本，有助于通胀逐步回落。但近期核心通胀偏高，资源利用率仍高，能源和其他大宗商品价格的传导也可能让物价压力持续。委员们担心，偏高的通胀如果持续，可能抬高公众对未来通胀的预期。市场通胀预期此前已有回落，但这种回落似乎以市场预期美联储会继续收紧为前提，因此委员们认为本次加息有助于巩固它。至于下一次是否还要加息，需求已在减速、前几次加息的效果仍在传导，委员会希望先观察新的通胀和增长数据再决定。",
          "source": {
            "doc": "statement",
            "paragraphs": {
              "start": 2,
              "end": 4
            },
            "label": "6 月 29 日声明",
            "locator": "第 2–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060629a.htm",
            "officialTextStart": "Recent indicators suggest that economic growth is moderating"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "7 月 20 日公布的纪要",
            "locator": "委员会对本次加息及后续政策的讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060629.htm",
            "officialTextStart": "All Committee members agreed that raising the target"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 6 月 29 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 4 月",
          "current": "2.1%",
          "previous": "2.0%",
          "change": "+0.1 个百分点",
          "releasedOn": "2006-05-26",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-april-2006"
        },
        {
          "name": "失业率",
          "period": "2006 年 5 月",
          "current": "4.6%",
          "previous": "4.7%",
          "change": "−0.1 个百分点",
          "releasedOn": "2006-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06022006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 5 月",
          "current": "+7.5 万人",
          "previous": "+12.6 万人",
          "change": "−5.1 万人",
          "releasedOn": "2006-06-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06022006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 0,
      "source": {
        "doc": "statement",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "label": "6 月 29 日声明",
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060629a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2006-08-08",
    "decision": {
      "text": "维持利率在 5.25%"
    },
    "reasons": {
      "judgment": "连续 17 次收紧后，增长已经放缓，委员会多数选择暂停一次，观察此前加息能否逐步压低通胀。",
      "expanded": true,
      "passages": [
        {
          "text": "暂停是一个接近两可的决定。核心通胀持续偏高，近期涨价涉及多个类别，国民账户修订也显示薪酬和单位劳动力成本上升，继续加息有现实依据。但楼市降温、需求增长减速，预计会逐步减轻劳动力和产能的压力，通胀预期也仍受控。多数委员判断，此前加息对经济和物价的完整影响还在传导，立即再收紧会增加加过头的风险；只要预期保持稳定，先等更多数据的代价有限。如果后续数据表明通胀压力仍难缓解，委员会仍可继续加息。",
          "source": {
            "doc": "statement",
            "label": "8 月 8 日声明",
            "paragraphs": {
              "start": 2,
              "end": 4
            },
            "locator": "第 2–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060808a.htm",
            "officialTextStart": "Economic growth has moderated from its quite strong pace"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 29 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060808.htm",
            "officialTextStart": "In view of the elevated readings on costs and prices"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 8 月 8 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 6 月",
          "current": "2.4%",
          "previous": "2.2%",
          "change": "+0.2 个百分点",
          "releasedOn": "2006-08-01",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-june-2006"
        },
        {
          "name": "失业率",
          "period": "2006 年 7 月",
          "current": "4.8%",
          "previous": "4.6%",
          "change": "+0.2 个百分点",
          "releasedOn": "2006-08-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_08042006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 7 月",
          "current": "+11.3 万人",
          "previous": "+12.4 万人",
          "change": "−1.1 万人",
          "releasedOn": "2006-08-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_08042006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "8 月 8 日声明",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060808a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "杰弗里·莱克（Jeffrey M. Lacker）",
          "alternative": "倾向加息 25 个基点",
          "reason": "他认为通胀前景已恶化，核心通胀偏高且涨价范围较广，薪酬和单位劳动力成本也在上升，需要继续收紧政策，让通胀更快回落。",
          "source": {
            "doc": "minutes",
            "label": "8 月 29 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060808.htm",
            "officialTextStart": "Mr. Lacker dissented because he believed that further tightening was needed"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2006-09-20",
    "decision": {
      "text": "维持利率在 5.25%"
    },
    "reasons": {
      "judgment": "油价回落、近期核心通胀有所缓和，加上楼市持续降温，使委员会比 8 月更有把握继续维持利率。",
      "expanded": true,
      "passages": [
        {
          "text": "7 月已公布的核心 PCE 同比仍偏高，但纪要指出，最新的部分核心通胀读数已有缓和，业主等价租金涨势也趋缓。能源价格近几周明显回落，若能持续，会降低整体通胀并减轻向核心物价的传导。与此同时，住房市场持续降温，委员预计短期增长低于潜在增速，这会缓解资源压力，也让企业更难把成本上升转嫁给消费者。这些变化使继续等待比 8 月更容易决定。委员会仍把通胀风险放在声明里，因为资源利用率依然偏高、劳动成本有加速迹象，能源价格也可能反弹，通胀未必会按预期下降。",
          "source": {
            "doc": "statement",
            "label": "9 月 20 日声明",
            "paragraphs": {
              "start": 2,
              "end": 4
            },
            "locator": "第 2–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060920a.htm",
            "officialTextStart": "The moderation in economic growth appears to be continuing"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 11 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060920.htm",
            "officialTextStart": "Members noted that certain developments of late"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 9 月 20 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 7 月",
          "current": "2.4%",
          "previous": "2.3%",
          "change": "+0.1 个百分点",
          "releasedOn": "2006-08-31",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-july-2006"
        },
        {
          "name": "失业率",
          "period": "2006 年 8 月",
          "current": "4.7%",
          "previous": "4.8%",
          "change": "−0.1 个百分点",
          "releasedOn": "2006-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09012006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 8 月",
          "current": "+12.8 万人",
          "previous": "+12.1 万人",
          "change": "+0.7 万人",
          "releasedOn": "2006-09-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09012006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "9 月 20 日声明",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20060920a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "杰弗里·莱克（Jeffrey M. Lacker）",
          "alternative": "倾向加息 25 个基点",
          "reason": "他认为通胀仍高于与物价稳定相符的水平，进一步收紧政策能让它比维持利率时更快回落。",
          "source": {
            "doc": "minutes",
            "label": "10 月 11 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20060920.htm",
            "officialTextStart": "Mr. Lacker dissented because he believed that further tightening was needed"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2006-10-25",
    "decision": {
      "text": "维持利率在 5.25%"
    },
    "reasons": {
      "judgment": "油价已明显离开高点、内需较年初降温，委员会判断可以继续等通胀回落，但降温是否足够仍是首要疑问。",
      "expanded": true,
      "passages": [
        {
          "text": "楼市降温拖慢了经济，委员会仍预计增长将维持在接近或略低于潜在增速的水平。能源价格从高点回落，叠加此前加息的累积影响和受控的通胀预期，多数委员预计核心通胀会逐步下行，因此选择按兵不动。声明也相应删去了高能源价格可能持续推升通胀的表述。但核心通胀仍处在委员们认为偏高的水平，资源利用率也仍高；如果核心通胀长期降不下来，预期可能随之上移，届时纠正的成本更高。距 12 月下次会议还有多轮数据，委员会选择先确认回落趋势，再判断是否需要继续收紧。",
          "source": {
            "doc": "statement",
            "label": "10 月 25 日声明",
            "paragraphs": {
              "start": 2,
              "end": 4
            },
            "locator": "第 2–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20061025a.htm",
            "officialTextStart": "Economic growth has slowed over the course of the year"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "11 月 15 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20061025.htm",
            "officialTextStart": "Nearly all members expected that the economy would expand"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 10 月 25 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 8 月",
          "current": "2.5%",
          "previous": "2.3%",
          "change": "+0.2 个百分点",
          "releasedOn": "2006-09-29",
          "releaseUrl": "https://www.bea.gov/news/2006/personal-income-and-outlays-august-2006"
        },
        {
          "name": "失业率",
          "period": "2006 年 9 月",
          "current": "4.6%",
          "previous": "4.7%",
          "change": "−0.1 个百分点",
          "releasedOn": "2006-10-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10062006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 9 月",
          "current": "+5.1 万人",
          "previous": "+18.8 万人",
          "change": "−13.7 万人",
          "releasedOn": "2006-10-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10062006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "10 月 25 日声明",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20061025a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "杰弗里·莱克（Jeffrey M. Lacker）",
          "alternative": "倾向加息 25 个基点",
          "reason": "他认为需要进一步收紧，以增加未来几个季度核心通胀降到可接受水平的把握。",
          "source": {
            "doc": "minutes",
            "label": "11 月 15 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20061025.htm",
            "officialTextStart": "Mr. Lacker dissented because he believed that further tightening was needed"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2006-12-12",
    "decision": {
      "text": "维持利率在 5.25%"
    },
    "reasons": {
      "judgment": "楼市降温加深，增长下行风险有所扩大，但劳动力市场仍紧、核心通胀仍偏高，委员会多数继续维持利率。",
      "expanded": true,
      "passages": [
        {
          "text": "比起 10 月，委员会把楼市降温正式描述为显著，并承认近期经济指标好坏参半。部分委员认为，短期下行风险已从楼市扩展到更多领域，但总体仍预计未来几个季度会保持温和增长。失业率仍低，资源利用率较高，核心通胀的回落速度也有较大不确定性；如果物价迟迟不降，通胀预期可能上移。多数委员判断，维持 5.25% 最有可能同时让经济温和增长、让核心通胀逐步回落。声明继续保留追加收紧的可能。一位委员建议措辞应允许利率随前景向任一方向调整，这是对声明措辞的意见；正式反对票来自主张加息的莱克。",
          "source": {
            "doc": "statement",
            "label": "12 月 12 日声明",
            "paragraphs": {
              "start": 2,
              "end": 4
            },
            "locator": "第 2–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20061212a.htm",
            "officialTextStart": "Economic growth has slowed over the course of the year"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "2007 年 1 月 3 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20061212.htm",
            "officialTextStart": "The outlook for economic growth and inflation was thought"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至 12 月 12 日决策时的最新公报。上次为同一公报所列的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2006 年 10 月",
          "current": "2.4%",
          "previous": "2.4%",
          "change": "0.0 个百分点",
          "releasedOn": "2006-11-30",
          "releaseUrl": "https://www.bea.gov/sites/default/files/newsreleases/national/pi/2006/pdf/pi1006.pdf"
        },
        {
          "name": "失业率",
          "period": "2006 年 11 月",
          "current": "4.5%",
          "previous": "4.4%",
          "change": "+0.1 个百分点",
          "releasedOn": "2006-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12082006.pdf"
        },
        {
          "name": "新增非农就业",
          "period": "2006 年 11 月",
          "current": "+13.2 万人",
          "previous": "+7.9 万人",
          "change": "+5.3 万人",
          "releasedOn": "2006-12-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12082006.pdf"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "12 月 12 日声明",
        "paragraphs": {
          "start": 5,
          "end": 5
        },
        "locator": "表决名单",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20061212a.htm",
        "officialTextStart": "Voting for the FOMC monetary policy action"
      },
      "dissents": [
        {
          "name": "杰弗里·莱克（Jeffrey M. Lacker）",
          "alternative": "倾向加息 25 个基点",
          "reason": "他认为需要进一步收紧，以增加未来几个季度核心通胀降到可接受水平的把握。",
          "source": {
            "doc": "minutes",
            "label": "2007 年 1 月 3 日公布的纪要",
            "locator": "反对票理由",
            "officialUrl": "https://www.federalreserve.gov/fomc/minutes/20061212.htm",
            "officialTextStart": "Mr. Lacker dissented because he believed that further tightening was needed"
          }
        }
      ]
    }
  }
];
