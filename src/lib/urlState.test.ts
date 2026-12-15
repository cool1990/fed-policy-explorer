import { describe, expect, it } from "vitest";
import { buildSearch, parseView } from "./urlState";
import type { ViewState } from "../types";

const fallback: ViewState = {
  from: "1954-07-01",
  to: "2026-12-11",
  events: "turns",
  layers: ["effr", "target", "band", "recession"],
  metrics: ["pce_core_yoy", "unrate", "payems_diff"],
  collapsed: [],
  meeting: null,
  event: null,
};

describe("url state", () => {
  it("round-trips the research view", () => {
    const view: ViewState = {
      ...fallback,
      from: "2022-01-01",
      to: "2024-12-31",
      events: "meetings",
      metrics: ["unrate", "pce_core_yoy"],
      collapsed: ["unrate"],
      meeting: "2024-07-31",
    };
    const again = parseView(buildSearch(view), fallback);
    expect(again).toEqual(view);
  });
});
