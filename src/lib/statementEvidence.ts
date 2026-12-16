// Match within a single source sentence so each reading has an exact citation.
import type { BriefLine } from "./brief";

import translations from "./statementTranslations.json";

const glossary: Readonly<Record<string, string>> = translations;
export function translateExtract(source: string): string | undefined {
  const key = source.replace(/^Information received since the Federal Open Market Committee met in \w+ (?:suggests|indicates) that /i, "");
  return glossary[source] || glossary[key];
}

type Topic = "政策考量" | "经济" | "通胀" | "就业" | "金融环境";
type Reading = [RegExp, string];
const readings: Record<Topic, Reading[]> = {
  政策考量: [
    [/accumulation of more information will help/i, "委员会希望观察更多数据，以判断怎样让通胀及时回到 2%。"],
    [/less accommodative stance .*sustain and enhance the economic expansion/i, "委员会收紧政策，以维持经济扩张。"],
    [/maintain favorable trends in inflation and thereby sustain/i, "委员会希望巩固通胀改善趋势，以维持经济扩张。"],
    [/liquidity to facilitate the orderly functioning/i, "美联储提供流动性以支持金融市场有序运行。"],
    [/addressing strains in the markets for Treasury securities/i, "缓解国债和机构抵押贷款支持证券市场的压力，有助于家庭与企业融资。"],
    [/policy action will (?:help support a timely return|support a timelier return)/i, "委员会希望这次行动促使通胀更及时地回到 2%。"],
    [/effects of the coronavirus will weigh on economic activity/i, "疫情将拖累近期经济活动，并给经济前景带来风险。"],
    [/downside risks to employment have risen/i, "委员会判断就业面临的下行风险有所上升。"],
    [/risks of higher unemployment and higher inflation have risen/i, "失业率上升和通胀走高两方面的风险均已上升。"],
    [/greater confidence that inflation is moving sustainably toward 2 percent/i, "委员会对通胀持续回落至 2% 的信心增强。"],
    [/tighter credit conditions .*likely to weigh on economic activity/i, "信贷收紧可能抑制经济活动、就业和通胀。"],
    [/holding the target range steady .*assess additional information/i, "维持利率可以争取时间，评估新增信息及其政策影响。"],
    [/middle east are contributing to a high level of uncertainty/i, "中东局势增加了经济前景的不确定性。"],
    [/implications of developments in the Middle East .* uncertain/i, "中东局势对美国经济的影响仍有不确定性。"],
    [/implications of global developments .*muted inflation pressures/i, "委员会考虑了全球形势对经济前景的影响，以及偏弱的通胀压力。"],
    [/cumulative tightening of monetary policy/i, "评估下一步利率路径时，委员会考虑已实施的紧缩及其滞后影响。"],
    [/risks .* (?:roughly|nearly) (?:in )?balance/i, "委员会认为风险大致平衡。"],
    [/uncertainty about the economic outlook (?:remains elevated|has increased)/i, "委员会强调经济前景仍有较大不确定性。"],
    [/uncertainty about the economic outlook has diminished but remains elevated/i, "经济前景的不确定性有所下降，整体仍高。"],
    [/remain highly attentive to inflation risks|highly attentive to inflation risks/i, "委员会尤其关注通胀风险。"],
    [/further improvement in the labor market .*reasonably confident/i, "委员会将就业进一步改善及通胀回升的把握作为调整利率的条件。"],
    [/considerable slack|substantial resource slack/i, "经济中尚有较多闲置资源，抑制了成本压力。"],
  ],
  经济: [
    [/moderating from its quite strong pace|moderated from its quite strong pace/i,"住房市场降温，经济增速较年初放缓。"],
    [/economic activity is expanding at a strong pace/i,"经济活动强劲扩张。"], [/solid (?:pace|rate)|expanded solidly/i,"经济活动稳健扩张。"],
    [/growth .*moderated in the first half/i,"上半年经济增速放缓。"],
    [/moderate (?:pace|rate)|expanding moderately|rising moderately/i,"经济活动温和扩张。"],
    [/rebounded in recent months/i,"近几个月经济增长回升。"],
    [/pace of economic contraction is slowing/i,"经济仍在收缩，但收缩速度放缓。"],
    [/economic (?:recovery|activity) .*slowed|economic growth .*slowed/i,"经济增长放缓。"],
    [/economic recovery is proceeding/i,"经济复苏持续。"],
    [/economic activity .*picked up/i,"经济活动增速回升。"],
    [/pandemic .*weigh|outbreak .*disrupted economic activity/i,"疫情扰乱了经济活动。"],
  ],
  通胀: [
    [/supply shocks .*including energy/i,"供应冲击推高了能源等部分行业的价格，通胀仍高于目标。"],
    [/inflation is elevated.*(?:global )?energy prices/i,"通胀偏高，近期全球能源价格上涨是部分原因。"],
    [/inflation has moved up.*somewhat elevated/i,"通胀有所回升，仍略偏高。"],
    [/inflation has eased.*(?:remains|is) (?:somewhat )?elevated/i,"通胀已经回落，但仍偏高。"],
    [/inflation .*further progress.*(?:remains|is) somewhat elevated/i,"通胀进一步接近目标，水平仍略高。"],
    [/inflation (?:remains|is) somewhat elevated/i,"通胀仍略偏高。"],
    [/inflation (?:remains|is) elevated/i,"通胀仍偏高。"],
    [/inflation .*below (?:the Committee|2 percent|its longer)/i,"通胀低于委员会的长期目标。"],
    [/inflation .*close to 2 percent/i,"通胀接近 2%。"],
    [/inflation .*transitory factors/i,"委员会将部分通胀变化归因于暂时性因素。"],
    [/inflation has declined.*lower prices of crude oil/i,"原油及汽油降价推动通胀下行。"],
    [/core inflation have been elevated/i,"近几个月核心通胀偏高。"],
  ],
  就业: [
    [/job gains have kept pace with the workforce/i,"新增就业与劳动力增长大致同步，失业率变化不大。"],
    [/job gains have remained low.*stabilization/i,"新增就业较少，失业率出现企稳迹象。"],
    [/job gains have remained low.*little changed/i,"新增就业较少，近几个月失业率变化不大。"],
    [/job gains have slowed.*unemployment rate has edged up/i,"新增就业放缓，失业率小幅上升。"],
    [/job gains have slowed/i,"新增就业放缓。"],
    [/labor market conditions remain solid/i,"劳动力市场整体稳健。"],
    [/labor market (?:remains strong|has continued to strengthen)/i,"劳动力市场保持强劲。"],
    [/job gains have been (?:strong|robust|solid)/i,"就业岗位持续稳健增加。"],
    [/unemployment rate remains elevated/i,"失业率仍处于高位。"],
  ],
  金融环境: [
    [/broader financial market conditions have continued to deteriorate/i, "短期融资压力略缓，但整体金融市场继续恶化，部分企业和家庭的信贷进一步收紧。"],
    [/unusual funding needs because of dislocations/i, "货币和信贷市场失衡，存款机构可能面临异常融资需求。"],
    [/reemergence of strains in U.S. dollar short-term funding/i, "欧洲短期美元融资市场压力再现。"],
    [/financial markets remain under considerable stress/i,"金融市场仍承受明显压力。"],
    [/conditions in financial markets have generally improved/i,"近几个月金融市场状况整体改善。"],
    [/global financial conditions have also been significantly affected/i,"全球金融条件也受到明显冲击。"],
    [/financial conditions have become less supportive/i,"金融条件对经济增长的支持减弱。"],
    [/banking system is sound and resilient/i,"委员会认为银行体系稳健且具有韧性。"],
    [/tight credit conditions/i,"信贷条件偏紧。"],
  ],
};

const subjects: Record<Topic, RegExp> = {
  政策考量: /downside risks|balance of risks|poses? .*risk|weigh on .*activity|risks? to the (?:economic )?outlook|upside risks|inflation risks|policy action will|in light of|financial conditions .*weigh|prospects for|in order to support/i,
  经济: /economic (?:growth|activity|recovery|contraction)|\beconomy\b.*(?:growing|expand|recover|slow)|growth in .*activity|gross domestic product/i,
  通胀: /\binflation(?:ary pressures)? (?:has|have|is|was|remains|continues|had|declined|rose|increased)|core inflation|inflation .*running|price pressures/i,
  就业: /job gains|unemployment rate|labor market (?:remains|has|conditions)|payroll employment/i,
  金融环境: /credit conditions|conditions in financial markets|financial markets remain|financial conditions (?:have|remain)|banking system is/i,
};

export function statementReadings(paragraphs: string[], topics: Topic[]): BriefLine[] {
  const sentences = paragraphs.flatMap((p, i) => {
    const body = p.split(/Voting (?:for|against)|For media inquiries/i)[0];
    return (body.match(/.+?(?:[.!?](?=\s+[A-Z]|$)|$)/g) || [])
      .map(s => ({ quote: s.replace(/^.*?For (?:immediate release|release at .*?[AP]\.M\. [EC][DS]T)\s*/i,"").trim(), paragraph: i + 1 }));
  });
  const used = new Set<string>();
  return topics.flatMap(topic => {
    const candidates = sentences.filter(s => s.quote.length > 16 && (subjects[topic].test(s.quote) || (topic === "政策考量" || topic === "金融环境") && readings[topic].some(([re]) => re.test(s.quote)))
      && !/This assessment will take into account|Committee's assessments will take into account|would be prepared to adjust|will continue to monitor|will carefully assess/i.test(s.quote));
    let hit: typeof candidates[number] | undefined;
    let translation: string | undefined;
    for (const [pattern, text] of readings[topic]) {
      hit = candidates.find(s => pattern.test(s.quote));
      if (hit) { translation = text; break; }
    }
    hit ??= candidates.find(s => !used.has(s.quote));
    if (!hit || (!translation && used.has(hit.quote))) return [];
    used.add(hit.quote);
    return [{ text: topic + "｜" + (translation || translateExtract(hit.quote) || hit.quote), citations: [{doc: "statement", paragraph: hit.paragraph, quote: hit.quote, status: "已定位"}] }];
  });
}
