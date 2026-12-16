import type { Meeting, PlotPoint, PolicyEvent } from "../types";
import { decisionSentence } from "./format";

export interface EventFlags {
  turns: boolean;
  meetings: boolean;
  actions: boolean;
  notation: boolean;
  other: boolean;
}

const EMPTY: EventFlags = { turns: false, meetings: false, actions: false, notation: false, other: false };

export function parseEventFlags(value: string | null | undefined, fallback: string): EventFlags {
  const token = value && value.trim() ? value.trim() : fallback;
  if (token === "both") return { ...EMPTY, turns: true, meetings: true };
  if (token === "off") return { ...EMPTY };
  if (token === "turns") return { ...EMPTY, turns: true };
  if (token === "meetings") return { ...EMPTY, meetings: true };
  if (token === "actions") return { ...EMPTY, actions: true };
  const parts = new Set(token.split(",").map((item) => item.trim()).filter(Boolean));
  const flags: EventFlags = {
    turns: parts.has("turns"),
    meetings: parts.has("meetings"),
    actions: parts.has("actions"),
    notation: parts.has("notation"),
    other: parts.has("other"),
  };
  if (!flags.turns && !flags.meetings && !flags.actions && !flags.notation && !flags.other) return parseEventFlags(fallback, "both");
  return flags;
}

export function formatEventFlags(flags: EventFlags): string {
  const extras = flags.notation || flags.other;
  if (!flags.turns && !flags.meetings && !flags.actions && !extras) return "off";
  if (flags.turns && flags.meetings && !flags.actions && !extras) return "both";
  if (flags.turns && !flags.meetings && !flags.actions && !extras) return "turns";
  if (!flags.turns && flags.meetings && !flags.actions && !extras) return "meetings";
  if (!flags.turns && !flags.meetings && flags.actions && !extras) return "actions";
  const names = ["turns", "meetings", "actions", "notation", "other"].filter((name) => flags[name as keyof EventFlags]);
  return names.join(",");
}

export function turnLabel(tags: string[], direction: string | null, delta: number | null, date: string): string {
  const hike = direction === "hike";
  const cut = direction === "cut";
  const verb = hike ? "加息" : cut ? "降息" : "动作";
  const amount = delta === null || delta === undefined ? "" : ` ${formatSignedBp(delta)}`;
  if (tags.includes("latest") && !tags.includes("cycle_last")) return `最近一次${verb} ${date}${amount}`;
  const first = tags.includes("cycle_first");
  const last = tags.includes("cycle_last");
  if (first && last) return `首次${verb}（同为末次） ${date}${amount}`;
  if (first) return `首次${verb} ${date}${amount}`;
  if (last) return `末次${verb} ${date}${amount}`;
  return "";
}

function formatSignedBp(delta: number): string {
  const magnitude = Math.abs(delta);
  const text = Number.isInteger(magnitude) ? String(magnitude) : magnitude.toFixed(1);
  return `${text} bp`;
}

export interface PlotLayers {
  turns: PlotPoint[];
  meetings: PlotPoint[];
  actions: PlotPoint[];
}

export function buildPlotLayers(events: PolicyEvent[], meetings: Meeting[], flags: EventFlags): PlotLayers {
  const turns = flags.turns
    ? events.filter((event) => event.kind === "action" && hasTurnTag(event)).map((event) => pointFromEvent(event, true))
    : [];
  const turnIds = new Set(turns.map((item) => item.eventId));
  const actions = flags.actions
    ? events
      .filter((event) => event.kind === "action" && !turnIds.has(event.id))
      .map((event) => pointFromEvent(event, false))
    : [];
  const meetingsShown = flags.meetings || flags.notation || flags.other
    ? meetings.filter((meeting) => includeMeeting(meeting, flags)).map(pointFromMeeting)
    : [];
  return { turns, meetings: meetingsShown, actions };
}

function hasTurnTag(event: PolicyEvent): boolean {
  return event.cycle_tags.some((tag) => tag.id === "cycle_first" || tag.id === "cycle_last" || tag.id === "latest");
}

function includeMeeting(meeting: Meeting, flags: EventFlags): boolean {
  if (meeting.kind === "cancelled") return false;
  if (meeting.kind === "notation") return flags.notation;
  const rate = meeting.decision === "hike" || meeting.decision === "cut" || meeting.decision === "hold";
  if (rate) return flags.meetings;
  return flags.other;
}

function pointFromEvent(event: PolicyEvent, prominent: boolean): PlotPoint {
  const tags = event.cycle_tags.map((tag) => tag.id);
  return {
    date: event.date,
    direction: event.direction,
    tags,
    tagLabel: prominent ? turnLabel(tags, event.direction, event.delta_bp, event.date) : "",
    unscheduled: event.unscheduled,
    id: event.id,
    meetingId: event.meeting_id,
    eventId: event.id,
    delta: event.delta_bp,
    beforeText: "",
    afterText: "",
    note: event.note,
    title: decisionSentence(event.direction, event.delta_bp, event.before, event.after),
    announcement: event.announcement_date,
    effective: event.effective_date,
    layer: prominent ? "turn" : "action",
  };
}

function pointFromMeeting(meeting: Meeting): PlotPoint {
  return {
    date: meeting.end,
    direction: meeting.decision,
    tags: meeting.cycle_tags.map((tag) => tag.id),
    tagLabel: meeting.kind === "unscheduled" ? "临时" : "",
    unscheduled: meeting.kind === "unscheduled",
    id: meeting.id,
    meetingId: meeting.id,
    eventId: meeting.event_id || null,
    delta: meeting.delta_bp ?? null,
    beforeText: "",
    afterText: "",
    note: meeting.kind === "unscheduled" ? "临时会议" : "",
    title: decisionSentence(meeting.decision, meeting.delta_bp, meeting.before, meeting.after, meeting.decision_status),
    announcement: meeting.announcement_date,
    effective: meeting.effective_date,
    layer: "meeting",
  };
}
