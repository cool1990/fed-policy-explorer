import type { StyledMeetingSummary } from "../styledSummary";

export const year2022: StyledMeetingSummary[] = [
  {
    "meetingId": "2022-01-26",
    "decision": {
      "text": "维持利率在 0%–0.25%，预计很快加息并于 3 月初结束净购债"
    },
    "reasons": {
      "judgment": "通胀已远高于 2%，劳动力市场继续增强，委员会为退出疫情期间的宽松做准备。",
      "expanded": true,
      "passages": [
        {
          "text": "疫情相关供需失衡仍在，价格压力已扩散，失业率则明显下降。新变种打击部分行业，但委员预计就业和活动仍可进一步恢复；如果供应约束缓解，通胀可能下降。与此同时，通胀持续偏高和用工紧张使继续维持高强度宽松更难合适。委员会保持当期利率，宣布净购债于 3 月初结束，预告很快可以加息，并同意以利率为主要调节工具，在启动加息后逐步缩减资产负债表。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220126a.htm",
            "officialTextStart": "Indicators of economic activity and employment have continued to",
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
            "label": "2 月 16 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220126.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "statement",
            "label": "缩表原则",
            "locator": "同日发布",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220126c.htm",
            "officialTextStart": "The Committee views changes in the target range"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2021 年 11 月",
          "current": "4.7%",
          "previous": "4.2%",
          "change": "+0.5 个百分点",
          "releasedOn": "2021-12-23",
          "releaseUrl": "https://www.bea.gov/news/2021/personal-income-and-outlays-november-2021"
        },
        {
          "name": "失业率",
          "period": "2021 年 12 月",
          "current": "3.9%",
          "previous": "4.2%",
          "change": "−0.3 个百分点",
          "releasedOn": "2022-01-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01072022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2021 年 12 月",
          "current": "+19.9 万人",
          "previous": "+24.9 万人",
          "change": "−5.0 万人",
          "releasedOn": "2022-01-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01072022.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220126a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2022-03-16",
    "decision": {
      "text": "加息 25 个基点至 0.25%–0.50%"
    },
    "reasons": {
      "judgment": "就业和需求仍强，通胀压力持续扩大，委员会启动加息，并预告将继续上调及着手缩表。",
      "expanded": true,
      "passages": [
        {
          "text": "能源、商品和服务价格压力更显广泛，最近失业率下降、岗位增量强。俄乌战争推高短期通胀，同时可能冲击全球增长，因此提高了决策的不确定性。纪要显示，多位与会者本可支持一次加息半个百分点，但其中一些在战争带来的更大不确定性下支持先加 25 个基点。委员会预期持续加息合适，并认为很快可以开始缩表。布拉德主张当次更快收紧。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220316a.htm",
            "officialTextStart": "Indicators of economic activity and employment have continued to",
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
            "label": "4 月 6 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220316.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting",
            "paragraphs": {
              "start": 86,
              "end": 88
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
          "period": "2022 年 1 月",
          "current": "5.2%",
          "previous": "4.9%",
          "change": "+0.3 个百分点",
          "releasedOn": "2022-02-25",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-january-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 2 月",
          "current": "3.8%",
          "previous": "4.0%",
          "change": "−0.2 个百分点",
          "releasedOn": "2022-03-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03042022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 2 月",
          "current": "+67.8 万人",
          "previous": "+48.1 万人",
          "change": "+19.7 万人",
          "releasedOn": "2022-03-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03042022.htm"
        }
      ]
    },
    "vote": {
      "yes": 8,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220316a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "詹姆斯·布拉德（James Bullard）",
          "alternative": "加息 50 个基点至 0.50%–0.75%",
          "reason": "他认为当时通胀压力已很高，主张当次更大幅度加息。",
          "source": {
            "doc": "minutes",
            "label": "4 月 6 日公布的纪要",
            "locator": "反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220316.htm",
            "officialTextStart": "President Bullard preferred"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2022-05-04",
    "decision": {
      "text": "加息 50 个基点至 0.75%–1.00%，宣布 6 月开始缩表"
    },
    "reasons": {
      "judgment": "一季度产出小幅收缩，但消费和企业投资仍强，就业继续增加，委员会加快紧缩。",
      "expanded": true,
      "passages": [
        {
          "text": "总体 GDP 下滑部分反映净出口和库存等波动，家庭支出与企业固定投资仍保持增长。劳动力供需紧张，俄乌战争推高能源及其他价格，中国防疫限制则可能延长供应链扰动。面对持续高通胀，委员会一致加息 50 个基点并宣布于 6 月开始缩表。初始月度到期不续作上限为国债 300 亿、机构债及机构按揭证券 175 亿美元，三个月后分别提升至 600 亿与 350 亿。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220504a.htm",
            "officialTextStart": "Although overall economic activity edged down in the first quarter,",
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
            "label": "5 月 25 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220504.htm",
            "officialTextStart": "In their discussion of monetary policy for this meeting"
          }
        },
        {
          "text": "",
          "source": {
            "doc": "statement",
            "label": "缩表计划",
            "locator": "每月上限",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220504b.htm",
            "officialTextStart": "For Treasury securities, the cap will initially be set"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2022 年 3 月",
          "current": "5.2%",
          "previous": "5.3%",
          "change": "−0.1 个百分点",
          "releasedOn": "2022-04-29",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-march-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 3 月",
          "current": "3.6%",
          "previous": "3.8%",
          "change": "−0.2 个百分点",
          "releasedOn": "2022-04-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04012022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 3 月",
          "current": "+43.1 万人",
          "previous": "+75.0 万人",
          "change": "−31.9 万人",
          "releasedOn": "2022-04-01",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04012022.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220504a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2022-06-15",
    "decision": {
      "text": "加息 75 个基点至 1.50%–1.75%"
    },
    "reasons": {
      "judgment": "近期通胀再超预期，部分预期指标上行，多数委员改用 75 个基点加息，更快撤除宽松。",
      "expanded": true,
      "passages": [
        {
          "text": "强劲就业和较低失业率表明经济仍有承受力，但新的通胀数据偏高，价格压力也从能源扩散到更广的商品和服务。部分长期预期指标抬升，使委员担心等待将增加恢复物价稳定的成本。多数因此选择加息 75 个基点，并按既定计划继续缩表。乔治支持降低通胀，但主张加息 50 个基点，担心刚启动缩表时再突然扩大加息幅度，会增加政策不确定性并影响部分银行信贷。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220615a.htm",
            "officialTextStart": "Overall economic activity appears to have picked up after edging down in",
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
            "label": "7 月 6 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220615.htm",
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
          "period": "2022 年 4 月",
          "current": "4.9%",
          "previous": "5.2%",
          "change": "−0.3 个百分点",
          "releasedOn": "2022-05-27",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-april-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 5 月",
          "current": "3.6%",
          "previous": "3.6%",
          "change": "0.0 个百分点",
          "releasedOn": "2022-06-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06032022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 5 月",
          "current": "+39.0 万人",
          "previous": "+43.6 万人",
          "change": "−4.6 万人",
          "releasedOn": "2022-06-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06032022.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220615a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "埃丝特·乔治（Esther L. George）",
          "alternative": "加息 50 个基点至 1.25%–1.50%",
          "reason": "她担忧在刚开始缩表时突增加息幅度会扰动家庭、企业的预期，也可能使小银行更难满足本地信用需求。",
          "source": {
            "doc": "minutes",
            "label": "7 月 6 日公布的纪要",
            "locator": "反对票说明",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220615.htm",
            "officialTextStart": "President George dissented because"
          }
        }
      ]
    }
  },
  {
    "meetingId": "2022-07-27",
    "decision": {
      "text": "加息 75 个基点至 2.25%–2.50%"
    },
    "reasons": {
      "judgment": "支出和生产已有放缓，但就业仍强、通胀远高于目标，委员会再加息 75 个基点。",
      "expanded": true,
      "passages": [
        {
          "text": "需求端开始出现与紧缩相符的降温迹象，包括利率敏感部门趋缓，不过就业需求仍强，失业率处低位，食品和能源价格也继续压缩家庭预算。委员判断，尽管名义利率将进入部分长期中性利率估计区间，扣除高通胀后的实际利率仍可能不足以压制需求，因此一致加息 75 个基点并延续缩表。纪要也指出，以后可在适当时候放慢加息，评估已采取行动对经济与通胀的累计效果。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220727a.htm",
            "officialTextStart": "Recent indicators of spending and production have softened",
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
            "label": "8 月 17 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220727.htm",
            "officialTextStart": "In their consideration of the appropriate stance of monetary policy"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2022 年 5 月",
          "current": "4.7%",
          "previous": "4.9%",
          "change": "−0.2 个百分点",
          "releasedOn": "2022-06-30",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-may-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 6 月",
          "current": "3.6%",
          "previous": "3.6%",
          "change": "0.0 个百分点",
          "releasedOn": "2022-07-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07082022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 6 月",
          "current": "+37.2 万人",
          "previous": "+38.4 万人",
          "change": "−1.2 万人",
          "releasedOn": "2022-07-08",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07082022.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220727a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2022-09-21",
    "decision": {
      "text": "加息 75 个基点至 3.00%–3.25%"
    },
    "reasons": {
      "judgment": "通胀压力比预期更持久，委员会将利率进一步推向限制性水平，并准备维持一段时间。",
      "expanded": true,
      "passages": [
        {
          "text": "支出和生产仅温和增长，就业仍强，供需失衡及广泛价格上涨未显著缓解。委员认为，让通胀预期保持稳定需要限制需求，即使这可能让一段时期的增长慢于趋势、就业趋弱。委员会一致第三次连续加息 75 个基点，资产负债表缩减也进入计划中的较高速度。许多与会者认为，达到足够限制性的利率后，需要维持一段时间，直到有更有力的证据显示通胀正回到 2%。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220921a.htm",
            "officialTextStart": "Recent indicators point to modest growth in spending and production",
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
            "label": "10 月 12 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20220921.htm",
            "officialTextStart": "Policymakers observed that the rate hike at this meeting"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2022 年 7 月",
          "current": "4.6%",
          "previous": "4.8%",
          "change": "−0.2 个百分点",
          "releasedOn": "2022-08-26",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-july-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 8 月",
          "current": "3.7%",
          "previous": "3.5%",
          "change": "+0.2 个百分点",
          "releasedOn": "2022-09-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09022022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 8 月",
          "current": "+31.5 万人",
          "previous": "+52.6 万人",
          "change": "−21.1 万人",
          "releasedOn": "2022-09-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09022022.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20220921a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2022-11-02",
    "decision": {
      "text": "加息 75 个基点至 3.75%–4.00%"
    },
    "reasons": {
      "judgment": "通胀仍广泛偏高，委员会第四次连续加息 75 个基点，同时把累积紧缩与政策时滞纳入后续步幅判断。",
      "expanded": true,
      "passages": [
        {
          "text": "失业率仍低，核心和整体通胀都未显示足够降温，委员认为有必要继续把利率推至限制性水平。金融条件已明显收紧，而加息效果向支出和物价传导有时滞，因此声明新增三项未来步幅考量：累积紧缩、政策传导滞后及经济金融变化。纪要中，多数认为可能很快适合缩小单次增幅，部分人同时认为最终所需利率或比先前判断更高。单次行动的速度与最终限制性水平由此成为两个不同的决策问题。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20221102a.htm",
            "officialTextStart": "Recent indicators point to modest growth in spending and production",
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
            "label": "11 月 23 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20221102.htm",
            "officialTextStart": "Participants mentioned a number of considerations that would likely influence the pace"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2022 年 9 月",
          "current": "5.1%",
          "previous": "4.9%",
          "change": "+0.2 个百分点",
          "releasedOn": "2022-10-28",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-september-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 9 月",
          "current": "3.5%",
          "previous": "3.7%",
          "change": "−0.2 个百分点",
          "releasedOn": "2022-10-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10072022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 9 月",
          "current": "+26.3 万人",
          "previous": "+31.5 万人",
          "change": "−5.2 万人",
          "releasedOn": "2022-10-07",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10072022.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20221102a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2022-12-14",
    "decision": {
      "text": "加息 50 个基点至 4.25%–4.50%"
    },
    "reasons": {
      "judgment": "连续大幅加息后，委员会缩小单次幅度以观察累积效果，仍预计利率需要升得更高并保持限制性。",
      "expanded": true,
      "passages": [
        {
          "text": "一些新的通胀读数有所缓和，但就业仍紧，物价压力远高于目标，委员并未认定通胀已持续下行。随着利率逐渐接近足够限制性的水平，委员会把单次步长从 75 缩至 50 个基点，更便于评估此前紧缩的滞后影响。与此同时，与会者普遍上调对合适利率路径的评估，纪要中无人预计 2023 年适合降息。委员会继续缩表，强调要在通胀明确向 2% 回落前维持限制性政策。",
          "source": {
            "doc": "statement",
            "label": "政策声明",
            "locator": "第 1–4 段",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20221214a.htm",
            "officialTextStart": "Recent indicators point to modest growth in spending and production",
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
            "label": "2023 年 1 月 4 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20221214.htm",
            "officialTextStart": "No participants anticipated that it would be appropriate to begin reducing"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "截至决策时已发布的最新公报。前月值取自同一公报。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2022 年 10 月",
          "current": "5.0%",
          "previous": "5.2%",
          "change": "−0.2 个百分点",
          "releasedOn": "2022-12-01",
          "releaseUrl": "https://www.bea.gov/news/2022/personal-income-and-outlays-october-2022"
        },
        {
          "name": "失业率",
          "period": "2022 年 11 月",
          "current": "3.7%",
          "previous": "3.7%",
          "change": "0.0 个百分点",
          "releasedOn": "2022-12-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12022022.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2022 年 11 月",
          "current": "+26.3 万人",
          "previous": "+28.4 万人",
          "change": "−2.1 万人",
          "releasedOn": "2022-12-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12022022.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "政策声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20221214a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": []
    }
  }
];
