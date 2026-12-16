import { statementReadings, translateExtract } from "./statementEvidence";
import type { Citation, Level, Meeting, MeetingDocument } from "../types";
import { decisionSentence, formatLevel } from "./format";

export type TextStatus = "ok" | "empty" | "error_page" | "html" | "unpublished" | "not_imported";

export interface BriefLine {
  text: string;
  citations: Citation[];
}

export interface BriefPart {
  title: string;
  lines: BriefLine[];
  pending: string | null;
}

export interface MeetingBrief {
  basis: string;
  updated: string;
  decision: BriefPart;
  reasons: BriefPart;
  macro: BriefPart;
  dissent: BriefPart;
  monthRate: string | null;
  minutesStatus: TextStatus;
  statementStatus: TextStatus;
  complete: boolean;
}

const ERROR_PAGE = /page you were looking for|has been moved or no longer exists/i;
const NAV_MARK = /Monetary Policy Principles and Practice|Site Map|Skip to main content/;

export function assessText(paragraphs: string[] | undefined, unpublished = false): { status: TextStatus; paragraphs: string[] } {
  if (unpublished) return { status: "unpublished", paragraphs: [] };
  if (!paragraphs?.length || paragraphs.every((item) => !item.trim())) return { status: "empty", paragraphs: [] };
  const blob = paragraphs.join("\n");
  if (ERROR_PAGE.test(blob) && (NAV_MARK.test(blob) || /Search/.test(blob))) return { status: "error_page", paragraphs: [] };
  const cleaned = paragraphs.flatMap((item) => cleanParagraph(item)).filter((item) => item.length > 40);
  if (!cleaned.length) return { status: "empty", paragraphs: [] };
  if (/<\s*(html|body|font)\b/i.test(blob) && !/federal funds rate|FOMC/i.test(cleaned.join(" "))) return { status: "html", paragraphs: [] };
  return { status: "ok", paragraphs: cleaned };
}

function cleanParagraph(paragraph: string): string[] {
  let text = paragraph.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!text) return [];
  if (ERROR_PAGE.test(text) && NAV_MARK.test(text)) return [];
  const start = text.search(/Minutes of the Federal Open Market Committee/);
  if (start > 0) text = text.slice(start);
  const end = text.search(/Stay Connected|Website Policies \| Privacy/);
  if (end > 200) text = text.slice(0, end);
  if (isNavigation(text)) return [];
  if (text.includes("Minutes of the Federal Open Market Committee") && text.length > 1500) {
    const parts = text.split(/\s(?=\d+\s+[A-Z])/).map((item) => item.trim()).filter((item) => item.length > 80 && !isNavigation(item));
    if (parts.length >= 2) return parts;
  }
  return [text];
}

function isNavigation(text: string): boolean {
  const marks = ["About the Fed", "Monetary Policy", "Supervision", "Payment Systems", "Economic Research", "Data", "Consumers & Communities"];
  const hits = marks.filter((mark) => text.includes(mark)).length;
  return hits >= 3 && !/federal funds rate|participants|inflation/i.test(text);
}

export function buildBrief(
  meeting: Meeting,
  document: MeetingDocument | null,
  options: { updated: string; monthRate?: string | null; minutesUnpublished?: boolean },
): MeetingBrief {
  const statement = assessText(document?.texts.statement);
  const minutes = assessText(document?.texts.minutes, options.minutesUnpublished);
  const historical = assessText(document?.texts.historical_minutes);
  const minuteParas = minutes.status === "ok" ? minutes.paragraphs : historical.status === "ok" ? historical.paragraphs : [];
  const minuteDoc = minutes.status === "ok" ? "minutes" : "historical_minutes";
  const statementParas = statement.status === "ok" ? statement.paragraphs : [];
  const decision = decisionPart(meeting, statementParas);
  const reasons = reasonsPart(statementParas, minuteParas);
  const macro = macroPart(statementParas, minuteParas, minuteDoc);
  const dissent = dissentPart(statementParas, minuteParas);
  const basis = basisText(meeting, statement.status, minutes.status === "ok" || historical.status === "ok");
  const complete = decision.lines.length > 0 && reasons.lines.length > 0 && macro.lines.length > 0 && dissent.lines.length > 0 && !dissent.pending;
  return {
    basis,
    updated: options.updated,
    decision,
    reasons,
    macro,
    dissent,
    monthRate: options.monthRate || null,
    minutesStatus: minutes.status === "empty" && historical.status === "ok" ? "ok" : minutes.status,
    statementStatus: statement.status,
    complete,
  };
}

function basisText(meeting: Meeting, statementOk: TextStatus, minutesOk: boolean): string {
  const bits: string[] = [];
  if (statementOk === "ok") {
    const release = meeting.documents.find((item) => item.type === "statement")?.release_date;
    bits.push(`政策声明${release ? `（发布日 ${release}）` : ""}`);
  }
  if (minutesOk) {
    const release = meeting.documents.find((item) => item.type === "minutes" && item.url)?.release_date;
    bits.push(`会议纪要${release ? `（发布日 ${release}）` : ""}`);
  }
  if (!bits.length) return "没有通过核验的原文，摘要留空。";
  return `摘要依据：${bits.join("、")}。`;
}

function decisionPart(meeting: Meeting, statement: string[]): BriefPart {
  const parsed = parseDecision(statement);
  if (parsed && !(meeting.decision_status === "verified" && meeting.after && meeting.delta_bp != null && parsed.sentence.match(/^[加降]息至/))) {
    const lines: BriefLine[] = [{ text: parsed.sentence, citations: [cite("statement", parsed.paragraph, parsed.quote)] }];
    if (meeting.before && meeting.decision !== "hold") lines.push({ text: `调整前目标 ${formatLevel(meeting.before)}。`, citations: [] });
    else if (parsed.previous) lines.push({ text: `调整前目标 ${parsed.previous}。`, citations: [] });
    if (meeting.effective_date) lines.push({ text: `生效日 ${meeting.effective_date}。`, citations: [] });
    if (meeting.announcement_date && meeting.announcement_date !== meeting.end) {
      lines.push({ text: `公告日 ${meeting.announcement_date}，会议结束 ${meeting.end}。`, citations: [] });
    }
    return { title: "利率决策", lines, pending: null };
  }
  if (meeting.decision_status === "verified" && (meeting.decision === "hike" || meeting.decision === "cut" || meeting.decision === "hold")) {
    const sentence = decisionSentence(meeting.decision, meeting.delta_bp, meeting.before, meeting.after, meeting.decision_status);
    const lines: BriefLine[] = [{ text: sentence, citations: [] }];
    if (meeting.before && meeting.decision !== "hold") lines.push({ text: `调整前目标 ${formatLevel(meeting.before)}。`, citations: [] });
    if (meeting.effective_date) lines.push({ text: `生效日 ${meeting.effective_date}。`, citations: [] });
    return { title: "利率决策", lines, pending: null };
  }
  return { title: "利率决策", lines: [], pending: null };
}

function reasonsPart(statement: string[], minutes: string[]): BriefPart {
  const lines: BriefLine[] = [];
  const confidence = findParagraph(statement, /greater confidence that inflation is moving sustainably toward 2 percent/i);
  const jobs = findParagraph(statement, /Job gains have slowed/i);
  if (confidence && jobs) {
    lines.push({
      text: "通胀向 2% 回落的信心增强，就业增长放慢。",
      citations: [cite("statement", confidence.index, confidence.quote), cite("statement", jobs.index, jobs.quote)],
    });
  }
  const balance = findParagraph(statement, /risks to achieving its employment and inflation goals are roughly in balance/i);
  const ease = findParagraph(minutes, /appropriate to ease the stance of monetary policy/i);
  if (balance) {
    lines.push({
      text: ease
        ? "委员会认为就业与通胀风险已大致平衡，因此减轻政策限制。"
        : "委员会认为就业与通胀风险已大致平衡。",
      citations: [
        cite("statement", balance.index, balance.quote),
        ...(ease ? [cite("minutes", ease.index, ease.quote)] : []),
      ],
    });
  }
  const light = findParagraph(statement, /In light of the progress on inflation and the balance of risks/i);
  if (light && !lines.length) {
    lines.push({
      text: "声明把这次决定归因于通胀进展和风险平衡。",
      citations: [cite("statement", light.index, light.quote)],
    });
  }
  const policy = statementReadings(statement, ["政策考量"]);
  if (!lines.length) lines.push(...policy);
  for (const extra of minutesReasonLines(minutes)) {
    if (lines.length >= 3) break;
    if (lines.some((line) => line.text === extra.text)) continue;
    lines.push(extra);
  }
  if (!lines.length || lines.every(line => /支持.*目标区间/.test(line.text))) {
    for (const evidence of statementReadings(statement, ["通胀", "金融环境", "经济"]).slice(0, 2)) {
      lines.push({ ...evidence, text: "声明列举的背景 · " + evidence.text });
    }
  }
  return { title: "决策理由", lines, pending: null };
}

function pceReadings(minutes: string[]): Array<{ text: string; index: number; quote: string }> {
  const found: Array<{ text: string; index: number; quote: string }> = [];
  minutes.forEach((paragraph, index) => {
    const publishedTotal = paragraph.match(/price index for PCE[^.]{0,12}was ([\d.]+) percent in (\w+)/i);
    const publishedCore = paragraph.match(/Core PCE price inflation[^.]{0,180}?was ([\d.]+) percent in (\w+)/i);
    if (publishedTotal && publishedCore && publishedTotal[2].toLowerCase() === publishedCore[2].toLowerCase()) {
      found.push({
        text: `${monthZh(publishedTotal[2])}整体 PCE 同比 ${publishedTotal[1]}%，核心 PCE 同比 ${publishedCore[1]}%。`,
        index: index + 1,
        quote: clip(paragraph),
      });
    }
    for (const sentence of paragraph.split(/(?<=\.)\s+/)) {
      if (/price index for PCE/i.test(sentence)) continue;
      const total = sentence.match(/total PCE price inflation was ([\d.]+) percent in (\w+)/i);
      const core = sentence.match(/core PCE price inflation[^.]{0,160}?was ([\d.]+) percent/i);
      if (!total || !core) continue;
      const staff = /staff estimated/i.test(sentence);
      found.push({
        text: `${staff ? "工作人员估计，" : ""}${monthZh(total[2])}整体 PCE 同比 ${total[1]}%，核心 PCE 同比 ${core[1]}%。`,
        index: index + 1,
        quote: clip(sentence),
      });
    }
  });
  return found.slice(0, 2);
}

function minutesReasonLines(minutes: string[]): BriefLine[] {
  const rules: Array<{ parts: RegExp[]; text: string }> = [
    { parts: [/all participants supported raising the target range/i], text: "所有与会者支持上调目标区间。" },
    { parts: [/(?<!almost )(?<!most )all participants supported maintaining the current target range/i], text: "所有与会者支持维持当前联邦基金利率目标区间。" },
    { parts: [/most participants expressed support for maintaining the target range/i], text: "多数与会者支持维持当前目标区间。" },
    { parts: [/favored an increase of 25 basis points/i, /inflation had remained too high/i], text: "主张上调 25 bp 的与会者认为通胀仍然过高，当前政策立场还不够紧。" },
    { parts: [/almost all participants supported maintaining the current target range/i], text: "几乎所有与会者支持维持当前联邦基金利率目标区间。" },
    { parts: [/most participants supported maintaining the current target range/i], text: "多数与会者支持维持当前联邦基金利率目标区间。" },
    { parts: [/within (?:the|a) range of (?:plausible )?estimates of (?:the |its )?neutral level/i], text: "他们认为当前政策利率处在对中性水平估计的范围内。" },
    { parts: [/too early to know how developments in the Middle East/i], text: "多数与会者认为，现在判断中东局势对美国经济的影响还太早。" },
    { parts: [/holding the policy rate steady would allow the Committee to gather additional information/i], text: "维持利率有助于委员会收集更多信息，再判断是否调整政策。" },
    { parts: [/information that would accumulate in the intermeeting period could provide more clarity/i], text: "与会者认为，到下次会议前积累的信息有助于看清通胀前景。" },
    { parts: [/preferred (?:at this meeting )?to lower the target range/i, /meaningfully restrictive/i], text: "主张下调的与会者认为当前利率仍明显偏紧，并把劳动力市场的下行风险看得比通胀持续偏高更重。" },
    { parts: [/favored an increase of 25 basis points/i, /price pressures appeared broad based/i], text: "主张上调 25 bp 的与会者认为价格压力看起来比较普遍，委员会应采取更紧的立场。" },
  ];
  const lines: BriefLine[] = [];
  for (const rule of rules) {
    const found = minutes
      .map((text, index) => ({ text, index }))
      .find((item) => rule.parts.every((pattern) => pattern.test(item.text)));
    if (!found) continue;
    lines.push({ text: rule.text, citations: [cite("minutes", found.index + 1, clip(found.text))] });
  }
  return lines;
}

function macroPart(statement: string[], minutes: string[], minuteDoc: string): BriefPart {
  const lines: BriefLine[] = [];
  lines.push(...statementReadings(statement, ["经济", "通胀", "就业", "金融环境"]));
  const readings = pceReadings(minutes);
  for (const reading of readings) {
    lines.push({
      text: reading.text,
      citations: [cite(minuteDoc, reading.index, reading.quote)],
    });
  }
  const jobs = findParagraph(minutes, /unemployment rate edged up to [\d.]+ percent|unemployment rate (?:was|stood at) [\d.]+ percent/i);
  if (jobs) {
    const rate = jobs.text.match(/unemployment rate (?:edged up to|was|stood at) ([\d.]+) percent/i);
    if (rate) {
      lines.push({
        text: `失业率 ${rate[1]}%。`,
        citations: [cite(minuteDoc, jobs.index, jobs.quote)],
      });
    }
  }
  const yields = findParagraph(minutes, /Nominal Treasury yields declined notably/i);
  if (yields) {
    lines.push({
      text: "两次会议之间美债名义收益率明显下降。",
      citations: [cite(minuteDoc, yields.index, yields.quote)],
    });
  }
  return { title: "宏观环境", lines, pending: null };
}

function dissentPart(statement: string[], minutes: string[]): BriefPart {
  const voteLine = findParagraph(statement, /\d+\s*[–—-]\s*\d+\s*vote/i);
  const forVote = findParagraph(statement, /Voting for (?:the )?(?:FOMC )?(?:monetary )?policy action/i);
  const againstVote = findParagraph(statement, /Voting against/i);
  const voting = againstVote || forVote;
  const tally = voteLine?.text.match(/(\d+)\s*[–—-]\s*(\d+)\s*vote/i);
  const groups = voting ? dissentGroups(voting.text) : [];
  const yesNames = forVote ? yesNamesFrom(forVote.text) : [];
  const yes = tally ? Number(tally[1]) : yesNames.length || null;
  let no = tally ? Number(tally[2]) : null;
  if (no === null && groups.length) no = groups.reduce((sum, group) => sum + group.names.length, 0);
  if (no === null && !againstVote && yesNames.length && forVote && /(?:;|,) and [A-Z][^;]{2,60}\./.test(forVote.text)) no = 0;
  if (!voting && !voteLine) return { title: "反对意见", lines: [], pending: "票数待核实" };
  if (no === null) return { title: "反对意见", lines: [], pending: "票数待核实" };
  const explicitZero = no === 0 && Boolean(tally);
  const lines: BriefLine[] = [{
    text: `${yes === null ? "" : yes + " 票赞成、"}${no} 票反对。`,
    citations: [
      ...(voteLine ? [cite("statement", voteLine.index, voteLine.quote)] : []),
      ...(voting ? [cite("statement", voting.index, voting.quote)] : []),
    ],
  }];
  if (explicitZero) return { title: "反对意见", lines, pending: null };
  for (const group of groups) {
    const alternative = alternativeOf(group.clause);
    const objection = objectionOf(group.clause);
    const names = group.names.join("、");
    if (!alternative && !objection) lines.push({text: names + (group.clause ? " · " + (translateExtract(group.clause) || group.clause) : ""), citations: voting ? [cite("statement", voting.index, voting.text)] : []});
    if (alternative || objection) lines.push({ text: `${names} ${[alternative, objection].filter(Boolean).join("，")}。`, citations: voting ? [cite("statement", voting.index, voting.quote)] : [] });
    for (const name of group.names) {
      const reason = minutesReason(name, minutes);
      if (reason) lines.push({ text: reason.text, citations: [cite("minutes", reason.index, reason.quote)] });
    }
  }
  return { title: "反对意见", lines, pending: null };
}

function minutesReason(name: string, minutes: string[]): { text: string; index: number; quote: string } | null {
  const last = name.split(" ").filter((part) => part.length > 2).slice(-1)[0];
  if (!last) return null;
  const found = findParagraph(minutes, new RegExp(`${last} preferred`, "i"));
  if (!found) return null;
  if (/core inflation remaining well above/i.test(found.text) && /premature declaration of victory/i.test(found.text)) {
    return {
      text: `${name} 认为核心通胀仍偏高，就业接近充分，经济增长稳健，较大幅度降息可能让市场以为美联储过早认定通胀问题已经解决。`,
      index: found.index,
      quote: found.quote,
    };
  }
  return null;
}

function alternativeOf(clause: string): string | null {
  const cut = clause.match(/preferred (?:at this meeting )?to lower the target range[^.]*?by (1\/4|1\/2|3\/4|0\.5|25|50|75) (?:percentage point|basis points)/i);
  if (cut) return `主张降息 ${bpOf(cut[1])} bp`;
  const hike = clause.match(/preferred (?:at this meeting )?to raise the target range[^.]*?by (1\/4|1\/2|3\/4|0\.5|25|50|75) (?:percentage point|basis points)/i);
  if (hike) return `主张加息 ${bpOf(hike[1])} bp`;
  if (/supported maintaining the target range/i.test(clause)) return "支持维持目标区间不变";
  return null;
}

function objectionOf(clause: string): string | null {
  if (/did not support inclusion of an easing bias/i.test(clause)) return "反对声明保留宽松倾向";
  return null;
}

function bpOf(token: string): number {
  if (token === "0.5") return 50;
  if (token === "3/4") return 75;
  if (token === "1/4") return 25;
  if (token === "1/2") return 50;
  return Number(token);
}

function yesNamesFrom(paragraph: string): string[] {
  const match = paragraph.match(/Voting for (?:the )?(?:FOMC )?(?:monetary )?policy action (?:were|was):? (.+?)(?:\.(?=\s+(?:Voting|In a related|For media|Implementation|Statement Regarding)|$)|$)/i);
  if (!match) return [];
  return splitNames(match[1]);
}

function dissentGroups(paragraph: string): Array<{ names: string[]; clause: string }> {
  const match = paragraph.match(/Voting against(?: (?:this|the) (?:monetary policy action|action|policy|decision))? (?:were|was):? (.+)$/i);
  if (!match) return [];
  return match[1].split(/\. (?:In a related action|For media|Implementation Note)/i)[0].split(/;\s*(?:and\s+)?(?=[A-Z])/).flatMap(group => {
    const boundary = group.match(/, and (?=[A-Z][a-z]+ (?:[A-Z]\. )?[A-Z][a-z]+, who)/);
    const offset = boundary?.index;
    return offset !== undefined && /, who /.test(group.slice(0, offset))
      ? [group.slice(0, offset), group.slice(offset + 6)] : [group];
  }).flatMap((group) => {
    const pieces = group.split(/,\s*(?:each of whom|all of whom|who)\s+/);
    const names = splitNames(pieces[0] || "");
    const clause = pieces.slice(1).join(", who ");
    if (!names.length) return [];
    return [{ names, clause }];
  });
}

function splitNames(value: string): string[] {
  return value
    .replace(/,?\s*Vice Chair(?:man)?\b/g, "")
    .replace(/,?\s*Chair(?:man)?\b/g, "")
    .replace(/, Jr\./g, " Jr.")
    .split(/;|,|\band\b/)
    .map((item) => item.replace(/\./g, "").replace(/\s+/g, " ").trim())
    .filter(isPerson);
}

function isPerson(name: string): boolean {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length < 2 || parts.length > 5) return false;
  return parts.every((part) => /^[A-Z][a-z]+$/.test(part) || /^[A-Z]$/.test(part));
}

function parseDecision(statement: string[]): { sentence: string; paragraph: number; quote: string; previous: string | null } | null {
  for (let index = 0; index < statement.length; index += 1) {
    const text = statement[index];
    const normalized = text.split(/Voting (?:for|against)/i)[0].replace(/[‑–]/g, "-");
    const hold = normalized.match(/(?:will (?:maintain|keep) the target range for the federal funds rate at|keeping its target for the federal funds rate at|current (?:exceptionally low )?target range for the federal funds rate of|how long to maintain the current|reaffirmed its view that the current) ([\d./-]+(?: to [\d./-]+)?) percent/i);
    if (hold) {
      const level = rangeText(hold[1]);
      if (level) return { sentence: `维持 ${level} 不变`, paragraph: index + 1, quote: hold[0], previous: null };
    }
    const range = normalized.match(/decided to (raise|lower|maintain|keep) the target range for the federal funds rate(?: by ([\d./]+) (?:percentage points?|basis points))? (?:to|at) ([\d./-]+(?: to [\d./-]+)?) percent/i);
    if (!range) continue;
    const verb = range[1].toLowerCase() === "keep" ? "maintain" : range[1].toLowerCase();
    const amount = range[2] ? (/basis points/i.test(range[0]) ? Number(range[2]) : 100 * (mixedNumber(range[2]) ?? NaN)) : verb === "maintain" ? 0 : null;
    const target = rangeText(range[3]);
    if (!target) continue;
    let sentence = "";
    if (verb === "maintain") sentence = `维持 ${target} 不变`;
    else if (amount === null) sentence = verb === "raise" ? `加息至 ${target}` : `降息至 ${target}`;
    else sentence = `${verb === "raise" ? "加息" : "降息"} ${amount} bp 至 ${target}`;
    return { sentence, paragraph: index + 1, quote: clip(text), previous: null };
  }
  return null;
}

function rangeText(raw: string): string | null {
  const text = raw.replace(/[\u2011\u2010\u2013]/g, "-").replace(/percent/gi, "").trim();
  const parts = text.split(/\s+to\s+/i);
  if (parts.length === 1) {
    const value = mixedNumber(parts[0]);
    return value === null ? null : `${value.toFixed(2)}%`;
  }
  const lower = mixedNumber(parts[0]);
  const upper = mixedNumber(parts[1]);
  if (lower === null || upper === null) return null;
  return `${lower.toFixed(2)}%–${upper.toFixed(2)}%`;
}

function mixedNumber(token: string): number | null {
  const cleaned = token.trim().replace(/[.,]$/, "");
  const mixed = cleaned.match(/^(\d+)-(\d+)\/(\d+)$/);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  const frac = cleaned.match(/^(\d+)\/(\d+)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  if (/^\d+(?:\.\d+)?$/.test(cleaned)) return Number(cleaned);
  return null;
}

function findParagraph(paragraphs: string[], pattern: RegExp): { text: string; index: number; quote: string } | null {
  for (let index = 0; index < paragraphs.length; index += 1) {
    if (pattern.test(paragraphs[index])) {
      const sentence = paragraphs[index].split(/(?<=[.!?])\s+(?=[A-Z])/).find(s => pattern.test(s));
      return { text: paragraphs[index], index: index + 1, quote: sentence || paragraphs[index] };
    }
  }
  return null;
}

function cite(doc: string, paragraph: number, quote: string): Citation {
  return { doc, paragraph, quote, status: "已定位" };
}

function clip(text: string): string {
  const sentence = text.split(/(?<=\.)\s/)[0] || text;
  return sentence.length > 280 ? `${sentence.slice(0, 277)}...` : sentence;
}

function monthZh(name: string): string {
  const map: Record<string, string> = {
    january: "1 月", february: "2 月", march: "3 月", april: "4 月", may: "5 月", june: "6 月",
    july: "7 月", august: "8 月", september: "9 月", october: "10 月", november: "11 月", december: "12 月",
  };
  return map[name.toLowerCase()] || name;
}

export function briefMarkdown(meeting: Meeting, brief: MeetingBrief): string {
  const lines = [`# ${meeting.end} ${meeting.title}`, "", brief.basis, `更新日 ${brief.updated}`, ""];
  for (const part of [brief.decision, brief.reasons, brief.macro, brief.dissent]) {
    lines.push(`## ${part.title}`, "");
    if (!part.lines.length) lines.push(part.pending || "（空）", "");
    for (const line of part.lines) {
      lines.push(`- ${line.text}`);
      for (const citation of line.citations) {
        lines.push(`  - ${citation.doc} 第 ${citation.paragraph} 段：${citation.quote}`);
      }
    }
    if (part.pending && part.lines.length) lines.push("", part.pending);
    lines.push("");
  }
  if (brief.monthRate) lines.push(brief.monthRate, "");
  return lines.join("\n");
}

export function levelPair(before: Level | null | undefined, after: Level | null | undefined): string {
  return `${formatLevel(before)} → ${formatLevel(after)}`;
}
