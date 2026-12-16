import type { DocTab, EventMode, MetricAxis, RateFreq, ViewState } from "../types";
import { formatEventFlags, parseEventFlags } from "./eventFlags";

const MODES: EventMode[] = ["turns", "actions", "meetings", "off", "both"];
const TABS: DocTab[] = ["summary", "statement", "minutes", "other"];
const AXES: MetricAxis[] = ["sub", "main", "right"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isIsoDate(value: string | null | undefined): value is string {
  if (!value || !DATE_RE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function unique(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    if (!value || seen.has(value)) continue;
    seen.add(value);
    result.push(value);
  }
  return result;
}

export function parseMetricToken(token: string): { id: string; axis: MetricAxis; transform: string } {
  const [id, axis, transform] = token.split("~");
  return {
    id,
    axis: AXES.includes(axis as MetricAxis) ? (axis as MetricAxis) : "sub",
    transform: transform || "",
  };
}

export function formatMetricToken(id: string, axis: MetricAxis, transform: string): string {
  if (axis === "sub" && !transform) return id;
  return `${id}~${axis}~${transform}`;
}

export function parseView(search: string, fallback: ViewState): ViewState {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const events = params.get("events");
  const requestedFreq = params.get("rateFreq");
  const tab = params.get("tab");
  let from = params.has("from") && isIsoDate(params.get("from")) ? (params.get("from") as string) : fallback.from;
  let to = params.has("to") && isIsoDate(params.get("to")) ? (params.get("to") as string) : fallback.to;
  if (from > to) {
    from = fallback.from;
    to = fallback.to;
  }
  return {
    from,
    to,
    events: events && (MODES.includes(events as EventMode) || events.split(",").every((item) => ["turns", "meetings", "actions", "notation", "other"].includes(item)))
      ? formatEventFlags(parseEventFlags(events, fallback.events))
      : fallback.events,
    layers: params.has("layers") ? unique((params.get("layers") || "").split(",").filter(Boolean)) : fallback.layers,
    metrics: params.has("metrics") ? unique((params.get("metrics") || "").split(",").filter(Boolean)) : fallback.metrics,
    collapsed: params.has("collapsed") ? unique((params.get("collapsed") || "").split(",").filter(Boolean)) : fallback.collapsed,
    meeting: params.get("meeting"),
    event: params.get("event"),
    rateFreq: requestedFreq === "daily" || requestedFreq === "monthly" ? (requestedFreq as RateFreq) : "monthly",
    tab: TABS.includes(tab as DocTab) ? (tab as DocTab) : "summary",
    chairs: params.get("chairs") === "0" ? false : true,
    yZero: params.get("yZero") === "1",
  };
}

export function buildSearch(view: ViewState): string {
  const params = new URLSearchParams();
  params.set("from", view.from);
  params.set("to", view.to);
  params.set("events", view.events);
  params.set("layers", view.layers.join(","));
  params.set("metrics", view.metrics.join(","));
  params.set("rateFreq", view.rateFreq);
  if (view.collapsed.length) params.set("collapsed", view.collapsed.join(","));
  if (view.meeting) params.set("meeting", view.meeting);
  if (view.event) params.set("event", view.event);
  if (view.tab !== "summary") params.set("tab", view.tab);
  if (!view.chairs) params.set("chairs", "0");
  if (view.yZero) params.set("yZero", "1");
  return params.toString();
}
