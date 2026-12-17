import type { StyledMeetingSummary } from "../styledSummary";

export const year2026: StyledMeetingSummary[] = [
  {
    "meetingId": "2026-01-28",
    "decision": {
      "text": "维持利率在 3.50%–3.75%。"
    },
    "reasons": {
      "judgment": "通胀仍偏高，失业率出现企稳迹象，多数委员认为可以在去年已降息的基础上暂停观察。",
      "expanded": true,
      "passages": [
        {
          "text": "经济保持稳健增长，但新增就业仍少。自去年累计降息 75 个基点后，支持维持者普遍认为当前利率已进入对中性利率的估计区间，有时间观察通胀是否继续回落。两名委员支持再降息，认为利率仍明显抑制需求，就业下行风险更值得提前应对。纪要也记录了另一种看法，如果通胀持续高于目标，未来应保留加息的可能。",
          "source": {
            "doc": "statement",
            "label": "1 月 28 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260128a.htm",
            "officialTextStart": "Available indicators suggest that economic activity has been expanding at a solid pace",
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
            "label": "2 月 18 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20260128.htm",
            "officialTextStart": "In their consideration of monetary policy at this meeting",
            "paragraphs": {
              "start": 53,
              "end": 54
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2025 年 11 月",
          "current": "2.8%",
          "previous": "2.7%",
          "change": "+0.1 个百分点",
          "releasedOn": "2026-01-22",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-october-and-november-2025"
        },
        {
          "name": "失业率",
          "period": "2025 年 12 月",
          "current": "4.4%",
          "previous": "4.5%",
          "change": "−0.1 个百分点",
          "releasedOn": "2026-01-09",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01092026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2025 年 12 月",
          "current": "+5.0 万人",
          "previous": "+5.6 万人",
          "change": "−0.6 万人",
          "releasedOn": "2026-01-09",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_01092026.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 2,
      "source": {
        "doc": "statement",
        "label": "1 月 28 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260128a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "斯蒂芬·米兰（Stephen I. Miran）",
          "alternative": "降息 25 个基点",
          "reason": "两位反对者认为利率仍明显偏紧，就业下行风险比通胀持续偏高更紧迫。",
          "source": {
            "doc": "statement",
            "label": "1 月 28 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260128a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "克里斯托弗·沃勒（Christopher J. Waller）",
          "alternative": "降息 25 个基点",
          "reason": "两位反对者认为利率仍明显偏紧，就业下行风险比通胀持续偏高更紧迫。",
          "source": {
            "doc": "statement",
            "label": "1 月 28 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260128a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "2026-03-18",
    "decision": {
      "text": "维持利率在 3.50%–3.75%。"
    },
    "reasons": {
      "judgment": "就业增量低但失业率未继续上升，通胀仍高于目标，中东冲突增加不确定性，委员会决定等更多信息。",
      "expanded": true,
      "passages": [
        {
          "text": "多数与会者认为，经过去年下半年的降息，现有利率已在合理的中性利率估计范围内，足以在增长稳健时观察冲突对经济和价格的影响。部分与会者仍预期通胀回落后可以降息，但近期通胀读数令部分人推迟了预期中的降息时点。米兰则认为利率仍在抑制劳动力需求，主张现在就降息。",
          "source": {
            "doc": "statement",
            "label": "3 月 18 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260318a.htm",
            "officialTextStart": "Available indicators suggest that economic activity has been expanding at a solid pace",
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
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20260318.htm",
            "officialTextStart": "In their consideration of monetary policy at this meeting",
            "paragraphs": {
              "start": 35,
              "end": 36
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 1 月",
          "current": "3.1%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-03-13",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-january-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 2 月",
          "current": "4.4%",
          "previous": "4.3%",
          "change": "+0.1 个百分点",
          "releasedOn": "2026-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 2 月",
          "current": "−9.2 万人",
          "previous": "+12.6 万人",
          "change": "−21.8 万人",
          "releasedOn": "2026-03-06",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_03062026.htm"
        }
      ]
    },
    "vote": {
      "yes": 11,
      "no": 1,
      "source": {
        "doc": "statement",
        "label": "3 月 18 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260318a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "斯蒂芬·米兰（Stephen I. Miran）",
          "alternative": "降息 25 个基点",
          "reason": "认为当前政策仍有限制性，劳动力需求疲弱，就业仍面临下行风险。",
          "source": {
            "doc": "statement",
            "label": "3 月 18 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260318a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "2026-04-29",
    "decision": {
      "text": "维持利率在 3.50%–3.75%。"
    },
    "reasons": {
      "judgment": "能源价格上涨推高通胀，就业偏弱但失业率基本稳定，多数委员选择维持利率，先看供应冲击会持续多久。",
      "expanded": true,
      "passages": [
        {
          "text": "增长仍稳健，支持维持者普遍认为现行利率处于合理的中性区间。留在原位可以观察中东冲突和能源涨价是否持续传到其他商品和服务，以及就业是否进一步恶化。投票分歧有两层，米兰希望立即降息，另三位委员同意维持利率，但认为声明应更对称地描述未来利率，尤其应给通胀持续过高时的加息留出余地。",
          "source": {
            "doc": "statement",
            "label": "4 月 29 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260429a.htm",
            "officialTextStart": "Recent indicators suggest that economic activity has been expanding at a solid pace",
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
            "label": "5 月 20 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20260429.htm",
            "officialTextStart": "In their consideration of monetary policy at this meeting",
            "paragraphs": {
              "start": 45,
              "end": 46
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 2 月",
          "current": "3.0%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-04-09",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-february-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 3 月",
          "current": "4.3%",
          "previous": "4.4%",
          "change": "−0.1 个百分点",
          "releasedOn": "2026-04-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04032026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 3 月",
          "current": "+17.8 万人",
          "previous": "−13.3 万人",
          "change": "+31.1 万人",
          "releasedOn": "2026-04-03",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_04032026.htm"
        }
      ]
    },
    "vote": {
      "yes": 8,
      "no": 4,
      "source": {
        "doc": "statement",
        "label": "4 月 29 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260429a.htm",
        "officialTextStart": "Voting for the monetary policy action",
        "paragraphs": {
          "start": 5,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "斯蒂芬·米兰（Stephen I. Miran）",
          "alternative": "降息 25 个基点",
          "reason": "认为当前政策仍有限制性，劳动力需求疲弱，就业仍面临下行风险。",
          "source": {
            "doc": "statement",
            "label": "4 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260429a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "贝丝·哈马克（Beth M. Hammack）",
          "alternative": "支持维持利率，反对声明暗示下一步倾向降息",
          "reason": "倾向更对称地表述未来的利率选择，保留加息和降息两种可能。",
          "source": {
            "doc": "statement",
            "label": "4 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260429a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "尼尔·卡什卡利（Neel Kashkari）",
          "alternative": "支持维持利率，反对声明暗示下一步倾向降息",
          "reason": "倾向更对称地表述未来的利率选择，保留加息和降息两种可能。",
          "source": {
            "doc": "statement",
            "label": "4 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260429a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "洛里·洛根（Lorie K. Logan）",
          "alternative": "支持维持利率，反对声明暗示下一步倾向降息",
          "reason": "倾向更对称地表述未来的利率选择，保留加息和降息两种可能。",
          "source": {
            "doc": "statement",
            "label": "4 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260429a.htm",
            "officialTextStart": "Voting against this action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "2026-06-17",
    "decision": {
      "text": "维持利率在 3.50%–3.75%。"
    },
    "reasons": {
      "judgment": "通胀上行风险仍高、就业下行风险有所缓和，委员会一致暂停，并撤去声明中的降息倾向。",
      "expanded": true,
      "passages": [
        {
          "text": "生产率和资本投资强劲，就业增长大体跟上劳动力供给。能源等行业的供应冲击继续推高通胀，少数与会者认为已经有加息理由，最终仍支持本次维持。纪要提出两条路径，若价格压力自行消退，可能维持或最终降息。若需求强劲、能源冲击或关税使通胀更持久，即使就业稳定也可能需要加息。",
          "source": {
            "doc": "statement",
            "label": "6 月 17 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260617a.htm",
            "officialTextStart": "The Committee decided to maintain the target range for the federal funds rate",
            "paragraphs": {
              "start": 2,
              "end": 4
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "7 月 8 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20260617.htm",
            "officialTextStart": "In their consideration of monetary policy at this meeting",
            "paragraphs": {
              "start": 34,
              "end": 36
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 4 月",
          "current": "3.3%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-05-28",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-april-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 5 月",
          "current": "4.3%",
          "previous": "4.3%",
          "change": "0.0 个百分点",
          "releasedOn": "2026-06-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06052026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 5 月",
          "current": "+17.2 万人",
          "previous": "+17.9 万人",
          "change": "−0.7 万人",
          "releasedOn": "2026-06-05",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_06052026.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "6 月 17 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260617a.htm",
        "officialTextStart": "The Federal Open Market Committee approved the following statement",
        "paragraphs": {
          "start": 1,
          "end": 1
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2026-07-29",
    "decision": {
      "text": "维持利率在 3.50%–3.75%。"
    },
    "reasons": {
      "judgment": "多数委员希望多看一轮通胀数据，再判断是否需要加息，三张反对票主张立即收紧。",
      "expanded": true,
      "passages": [
        {
          "text": "增长与劳动力市场依然稳定。多数与会者希望分辨能源等供应冲击造成的涨价会否消退，还是会形成更普遍的物价压力。已有与会者担心金融条件不够紧，而部分与会者指出，市场对未来加息的预期已使金融条件收紧。支持当场加息的人担心物价压力已扩散，拖延可能令之后的收紧幅度和代价更大。",
          "source": {
            "doc": "statement",
            "label": "7 月 29 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm",
            "officialTextStart": "The Committee decided to maintain the target range for the federal funds rate",
            "paragraphs": {
              "start": 2,
              "end": 4
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "8 月 19 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20260729.htm",
            "officialTextStart": "In their consideration of monetary policy at this meeting",
            "paragraphs": {
              "start": 40,
              "end": 41
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 5 月",
          "current": "3.4%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-06-25",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-may-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 6 月",
          "current": "4.2%",
          "previous": "4.3%",
          "change": "−0.1 个百分点",
          "releasedOn": "2026-07-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07022026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 6 月",
          "current": "+5.7 万人",
          "previous": "+12.9 万人",
          "change": "−7.2 万人",
          "releasedOn": "2026-07-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_07022026.htm"
        }
      ]
    },
    "vote": {
      "yes": 9,
      "no": 3,
      "source": {
        "doc": "statement",
        "label": "7 月 29 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm",
        "officialTextStart": "The Federal Open Market Committee approved the following statement",
        "paragraphs": {
          "start": 1,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "贝丝·哈马克（Beth M. Hammack）",
          "alternative": "加息 25 个基点至 3.75%–4.00%",
          "reason": "倾向更具限制性的政策。纪要记载，支持加息者认为价格压力分布较广。",
          "source": {
            "doc": "statement",
            "label": "7 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm",
            "officialTextStart": "Voting against the monetary policy action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "尼尔·卡什卡利（Neel Kashkari）",
          "alternative": "加息 25 个基点至 3.75%–4.00%",
          "reason": "倾向更具限制性的政策。纪要记载，支持加息者认为价格压力分布较广。",
          "source": {
            "doc": "statement",
            "label": "7 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm",
            "officialTextStart": "Voting against the monetary policy action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "洛里·洛根（Lorie K. Logan）",
          "alternative": "加息 25 个基点至 3.75%–4.00%",
          "reason": "倾向更具限制性的政策。纪要记载，支持加息者认为价格压力分布较广。",
          "source": {
            "doc": "statement",
            "label": "7 月 29 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260729a.htm",
            "officialTextStart": "Voting against the monetary policy action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "2026-09-16",
    "decision": {
      "text": "加息 25 个基点至 3.75%–4.00%。"
    },
    "reasons": {
      "judgment": "就业风险已接近平衡，通胀风险仍偏向上行，委员会一致加息，以便更及时地回到 2% 目标。",
      "expanded": true,
      "passages": [
        {
          "text": "国内支出有韧性，生产率和投资强劲，劳动力市场接近充分就业并出现一些转强迹象，收紧政策对就业的顾虑随之减轻。一部分与会者认为，按其最可能的经济情景就需要更高利率。另一些人侧重防范需求强于预期、能源等供应冲击再次出现或通胀预期变得不稳。",
          "source": {
            "doc": "statement",
            "label": "9 月 16 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm",
            "officialTextStart": "The Committee decided to raise the target range for the federal funds rate",
            "paragraphs": {
              "start": 2,
              "end": 4
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "10 月 7 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20260916.htm",
            "officialTextStart": "In their consideration of monetary policy at this meeting",
            "paragraphs": {
              "start": 2,
              "end": 2
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 7 月",
          "current": "3.3%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-08-26",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-july-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 8 月",
          "current": "4.1%",
          "previous": "4.1%",
          "change": "0.0 个百分点",
          "releasedOn": "2026-09-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09042026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 8 月",
          "current": "+16.2 万人",
          "previous": "+2.1 万人",
          "change": "+14.1 万人",
          "releasedOn": "2026-09-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_09042026.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "9 月 16 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm",
        "officialTextStart": "The Federal Open Market Committee approved the following statement",
        "paragraphs": {
          "start": 1,
          "end": 1
        }
      },
      "dissents": []
    }
  },
  {
    "meetingId": "2026-10-28",
    "decision": {
      "text": "维持利率在 3.75%–4.00%。"
    },
    "reasons": {
      "judgment": "9 月加息后，多数委员愿意先观察数据和政策传导，两位委员认为通胀缺少回落迹象，应该立即再加。",
      "expanded": true,
      "passages": [
        {
          "text": "内需、投资与生产率支撑较强增长，就业总体平衡，通胀仍高于目标。部分支持维持者认为，市场已经预期年底及明年还会收紧，本次等待的风险因此较小。纪要显示，几乎所有与会者在其基准展望下认为后续仍可能需要加息。支持立即加息者则担心，现有利率不够紧，继续等待会让通胀固化、迫使日后采取更大幅度的行动。",
          "source": {
            "doc": "statement",
            "label": "10 月 28 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm",
            "officialTextStart": "The Committee decided to maintain the target range for the federal funds rate",
            "paragraphs": {
              "start": 2,
              "end": 4
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "minutes",
            "label": "11 月 18 日公布的纪要",
            "locator": "政策讨论",
            "officialUrl": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm",
            "officialTextStart": "Some participants observed that market-implied expectations of tightening steps",
            "paragraphs": {
              "start": 53,
              "end": 55
            }
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 8 月",
          "current": "3.0%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-09-30",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-august-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 9 月",
          "current": "4.2%",
          "previous": "4.1%",
          "change": "+0.1 个百分点",
          "releasedOn": "2026-10-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10022026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 9 月",
          "current": "+2.9 万人",
          "previous": "+13.3 万人",
          "change": "−10.4 万人",
          "releasedOn": "2026-10-02",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_10022026.htm"
        }
      ]
    },
    "vote": {
      "yes": 10,
      "no": 2,
      "source": {
        "doc": "statement",
        "label": "10 月 28 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm",
        "officialTextStart": "The Federal Open Market Committee approved the following statement",
        "paragraphs": {
          "start": 1,
          "end": 5
        }
      },
      "dissents": [
        {
          "name": "莉萨·库克（Lisa D. Cook）",
          "alternative": "加息 25 个基点至 4.00%–4.25%",
          "reason": "倾向立即收紧。纪要记载，支持加息者认为通胀仍过高、消退迹象很少，当前利率的限制性不足。",
          "source": {
            "doc": "statement",
            "label": "10 月 28 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm",
            "officialTextStart": "Voting against the monetary policy action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        },
        {
          "name": "贝丝·哈马克（Beth M. Hammack）",
          "alternative": "加息 25 个基点至 4.00%–4.25%",
          "reason": "倾向立即收紧。纪要记载，支持加息者认为通胀仍过高、消退迹象很少，当前利率的限制性不足。",
          "source": {
            "doc": "statement",
            "label": "10 月 28 日声明",
            "locator": "反对票及其政策主张",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm",
            "officialTextStart": "Voting against the monetary policy action",
            "paragraphs": {
              "start": 5,
              "end": 5
            }
          }
        }
      ]
    }
  },
  {
    "meetingId": "2026-12-09",
    "decision": {
      "text": "加息 25 个基点至 4.00%–4.25%。"
    },
    "reasons": {
      "judgment": "增长和就业总体有韧性，通胀仍回落得不够快，委员会一致再加息，以推动通胀及时回到 2%。",
      "expanded": true,
      "passages": [
        {
          "text": "委员会看重国内支出的韧性和强劲的资本投资，认为就业与劳动力供给大体同步。主席在记者会上指出，通胀压力仍分布在多类商品和服务中。9 月加息之后低评级企业融资成本有所上升，但他认为整体金融条件尚难称紧。近期市场通胀补偿回落是积极信号，委员会仍需要看到实际物价以足够的速度趋向目标。",
          "source": {
            "doc": "statement",
            "label": "12 月 9 日声明",
            "locator": "经济评估与政策决定",
            "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
            "officialTextStart": "The Committee decided to raise the target range for the federal funds rate",
            "paragraphs": {
              "start": 2,
              "end": 4
            }
          }
        },
        {
          "text": "",
          "source": {
            "doc": "press_conference",
            "label": "12 月 9 日记者会文字稿",
            "locator": "第 5 页，主席解释加息门槛",
            "officialUrl": "https://www.federalreserve.gov/mediacenter/files/FOMCpresconf20261209.pdf#page=5"
          }
        }
      ]
    },
    "macro": {
      "subtitle": "所列月份为决策前最新公报的观测期。上次为同一公报可核对的前月数值。",
      "rows": [
        {
          "name": "核心 PCE 同比",
          "period": "2026 年 10 月",
          "current": "3.3%",
          "previous": "",
          "change": "",
          "releasedOn": "2026-11-25",
          "releaseUrl": "https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026"
        },
        {
          "name": "失业率",
          "period": "2026 年 11 月",
          "current": "4.0%",
          "previous": "4.1%",
          "change": "−0.1 个百分点",
          "releasedOn": "2026-12-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12042026.htm"
        },
        {
          "name": "新增非农就业",
          "period": "2026 年 11 月",
          "current": "−0.6 万人",
          "previous": "+14.4 万人",
          "change": "−15.0 万人",
          "releasedOn": "2026-12-04",
          "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_12042026.htm"
        }
      ]
    },
    "vote": {
      "yes": 12,
      "no": 0,
      "source": {
        "doc": "statement",
        "label": "12 月 9 日声明",
        "locator": "正式表决",
        "officialUrl": "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm",
        "officialTextStart": "The Federal Open Market Committee approved the following statement",
        "paragraphs": {
          "start": 1,
          "end": 1
        }
      },
      "dissents": []
    }
  }
];
