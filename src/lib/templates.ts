import type { RateFreq, ViewState } from "../types";

export interface ResearchTemplate {
  name: string;
  rateFreq: RateFreq;
  layers: string[];
  metrics: string[];
  chairs: boolean;
}

const KEY = "fed-policy-explorer.templates";

export const PRESET_TEMPLATES: ResearchTemplate[] = [
  { name: "纯利率", rateFreq: "monthly", layers: ["effr", "target", "band", "recession"], metrics: [], chairs: true },
  { name: "通胀", rateFreq: "monthly", layers: ["effr", "target", "band"], metrics: ["pce_core_yoy", "cpi_yoy"], chairs: true },
  { name: "就业", rateFreq: "monthly", layers: ["effr", "band"], metrics: ["unrate", "payems_diff"], chairs: false },
  {
    name: "政策与美债",
    rateFreq: "monthly",
    layers: ["effr", "target", "band"],
    metrics: ["dgs2~main~level", "dgs10~main~level", "t10y2y"],
    chairs: true,
  },
];

export function loadTemplates(): ResearchTemplate[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ResearchTemplate[];
    return Array.isArray(parsed) ? parsed.filter((item) => item && item.name) : [];
  } catch {
    return [];
  }
}

export function saveTemplates(templates: ResearchTemplate[]) {
  localStorage.setItem(KEY, JSON.stringify(templates));
}

export function applyTemplate(view: ViewState, template: ResearchTemplate, scope: "metrics" | "saved" = "metrics"): ViewState {
  if (scope === "saved") {
    return {
      ...view,
      layers: template.layers,
      metrics: template.metrics,
      chairs: template.chairs,
      collapsed: [],
    };
  }
  return { ...view, metrics: template.metrics, collapsed: [] };
}
