import { isPolicyMeeting, styledSummaryFor } from "./styledSummary";
import type { Meeting } from "../types";

export interface ChairTerm {
  name: string;
  start: string;
  end: string | null;
}

export interface CalendarMeeting {
  start: string;
  end: string;
  sep?: boolean;
}

export interface FomcCalendar {
  source_url: string;
  source_updated: string;
  note: string;
  meetings: CalendarMeeting[];
}

export interface LatestBrief {
  meeting: Meeting;
  previous: Meeting | null;
  decision: string;
  range: string;
  chair: string;
  vote: string;
  previousVote: string;
  dissent: string;
  dissentDetail: string;
}

const CHAIR_LABEL: Record<string, string> = {
  "Kevin Warsh": "沃什",
  "Jerome H. Powell": "鲍威尔",
  "Janet L. Yellen": "耶伦",
};

export function latestPolicyMeeting(meetings: Meeting[]): Meeting | null {
  const policy = meetings.filter((meeting) => isPolicyMeeting(meeting) && meeting.decision);
  return policy.length ? policy[policy.length - 1] : null;
}

export function previousPolicyMeeting(meetings: Meeting[], meeting: Meeting): Meeting | null {
  const policy = meetings.filter((item) => isPolicyMeeting(item) && item.end < meeting.end);
  return policy.length ? policy[policy.length - 1] : null;
}

export function nextCalendarMeeting(calendar: FomcCalendar | null, today: string): CalendarMeeting | null {
  if (!calendar) return null;
  return calendar.meetings.find((meeting) => meeting.end >= today) || null;
}

export function daysUntil(today: string, start: string): number {
  const from = Date.parse(`${today}T00:00:00Z`);
  const to = Date.parse(`${start}T00:00:00Z`);
  return Math.round((to - from) / 86400000);
}

/** FOMC blackout starts on the second Saturday before the meeting begins. */
export function blackoutStart(meetingStart: string): string {
  const date = new Date(`${meetingStart}T00:00:00Z`);
  const weekday = date.getUTCDay();
  const daysBackToSaturday = (weekday + 1) % 7 || 7;
  date.setUTCDate(date.getUTCDate() - daysBackToSaturday - 7);
  return date.toISOString().slice(0, 10);
}

export function chairLabel(chairs: ChairTerm[], meetingEnd: string): string {
  const chair = chairs.find((item) => item.start <= meetingEnd && (!item.end || item.end >= meetingEnd));
  if (!chair) return "";
  return CHAIR_LABEL[chair.name] || chair.name;
}

export function latestBrief(meetings: Meeting[], chairs: ChairTerm[]): LatestBrief | null {
  const meeting = latestPolicyMeeting(meetings);
  if (!meeting) return null;
  const previous = previousPolicyMeeting(meetings, meeting);
  const summary = styledSummaryFor(meeting.id);
  const previousSummary = previous ? styledSummaryFor(previous.id) : null;
  return {
    meeting,
    previous,
    decision: headlineDecision(meeting),
    range: rangeLabel(meeting),
    chair: chairLabel(chairs, meeting.end),
    vote: voteLabel(summary?.vote.yes ?? null, summary?.vote.no ?? null, meeting),
    previousVote: previous ? `${monthDay(previous.end)}${previous.decision === "hold" ? "按兵不动" : "会议"}时 ${voteLabel(previousSummary?.vote.yes ?? null, previousSummary?.vote.no ?? null, previous)}` : "",
    dissent: dissentHeadline(summary?.vote.no ?? null, summary?.vote.dissents.length ?? 0, summary?.vote.note),
    dissentDetail: dissentDetail(summary?.vote.no ?? null, summary?.vote.dissents.map((item) => item.name) || [], summary?.vote.note),
  };
}

function headlineDecision(meeting: Meeting): string {
  if (meeting.decision === "hike" && meeting.delta_bp) return `加息${meeting.delta_bp}bp`;
  if (meeting.decision === "cut" && meeting.delta_bp) return `降息${meeting.delta_bp}bp`;
  if (meeting.decision === "hold") return "按兵不动";
  return "决议待核实";
}

function rangeLabel(meeting: Meeting): string {
  const level = meeting.after || meeting.before;
  if (!level) return "目标区间待核实";
  if (level.kind === "point" || Math.abs(level.lower - level.upper) < 1e-9) return `${level.lower.toFixed(2)}%`;
  return `${level.lower.toFixed(2)}%–${level.upper.toFixed(2)}%`;
}

function voteLabel(yes: number | null, no: number | null, meeting: Meeting): string {
  if (yes !== null && no !== null) return `${yes} 比 ${no}`;
  const text = meeting.dissent || "";
  const against = text.match(/Voting against[\s\S]*/i);
  if (/(\d+)\s*[–-]\s*(\d+)\s+vote/i.test(text)) {
    const match = text.match(/(\d+)\s*[–-]\s*(\d+)\s+vote/i);
    if (match) return `${match[1]} 比 ${match[2]}`;
  }
  if (against) return "有反对票";
  return "票数待核实";
}

function dissentHeadline(no: number | null, dissentCount: number, note?: string): string {
  if (note && (no === null || no === 0) && dissentCount === 0) return "无";
  if (no === 0 && dissentCount === 0) return "无";
  if (no && no > 0) return `${no} 人反对`;
  return "待核实";
}

function dissentDetail(no: number | null, names: string[], note?: string): string {
  if (note && (no === null || no === 0) && !names.length) return note;
  if (no === 0 && !names.length) return "全票通过";
  if (names.length) return names.join("、");
  return "反对意见待核实";
}

function monthDay(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  return `${Number(match[2])}月${Number(match[3])}日`;
}

export function monthDayRange(start: string, end: string): string {
  const startMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(start);
  const endMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(end);
  if (!startMatch || !endMatch) return `${start} 至 ${end}`;
  if (startMatch[2] === endMatch[2]) return `${Number(startMatch[2])}月${Number(startMatch[3])}–${Number(endMatch[3])}日`;
  return `${Number(startMatch[2])}月${Number(startMatch[3])}日–${Number(endMatch[2])}月${Number(endMatch[3])}日`;
}

export function monthDayLabel(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  return `${Number(match[2])}月${Number(match[3])}日`;
}
