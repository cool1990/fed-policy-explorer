import type { EventMode, ViewState } from "../types";

const MODES: EventMode[] = ["turns", "actions", "meetings", "off"];

export function parseView(search: string, fallback: ViewState): ViewState {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const events = params.get("events");
  const layers = params.get("layers");
  const metrics = params.get("metrics");
  const collapsed = params.get("collapsed");
  return {
    from: params.get("from") || fallback.from,
    to: params.get("to") || fallback.to,
    events: MODES.includes(events as EventMode) ? (events as EventMode) : fallback.events,
    layers: layers ? layers.split(",").filter(Boolean) : fallback.layers,
    metrics: metrics ? metrics.split(",").filter(Boolean) : fallback.metrics,
    collapsed: collapsed ? collapsed.split(",").filter(Boolean) : fallback.collapsed,
    meeting: params.get("meeting"),
    event: params.get("event"),
  };
}

export function buildSearch(view: ViewState): string {
  const params = new URLSearchParams();
  params.set("from", view.from);
  params.set("to", view.to);
  params.set("events", view.events);
  params.set("layers", view.layers.join(","));
  params.set("metrics", view.metrics.join(","));
  if (view.collapsed.length) params.set("collapsed", view.collapsed.join(","));
  if (view.meeting) params.set("meeting", view.meeting);
  if (view.event) params.set("event", view.event);
  return params.toString();
}
