import { describe, expect, it } from "vitest";
import { buildSearch, parseView } from "./urlState";
import type { ViewState } from "../types";

const fallback: ViewState = {
  from: "1954-07-01",
  to: "2026-12-14",
  events: "turns",
  layers: ["effr", "target", "band", "recession"],
  metrics: ["pce_core_yoy", "unrate", "payems_diff"],
  collapsed: [],
  meeting: null,
  event: null,
  rateFreq: "monthly",
  tab: "summary",
  chairs: true,
  yZero: false,
};

describe("url state", () => {
  it("round-trips the research view", () => {
    const view: ViewState = {
      ...fallback,
      from: "2022-01-01",
      to: "2024-12-31",
      events: "meetings",
      metrics: ["unrate", "pce_core_yoy~main~yoy"],
      collapsed: ["unrate"],
      meeting: "2024-09-18",
      rateFreq: "daily",
      tab: "minutes",
      chairs: false,
    };
    expect(parseView(buildSearch(view), fallback)).toEqual(view);
  });

  it("keeps the legacy link on monthly with an empty metric list", () => {
    const view = parseView("from=2018-07-22&to=2026-12-14&events=turns&layers=band%2Crecession%2Ceffr%2Ctarget&metrics=", fallback);
    expect(view.rateFreq).toBe("monthly");
    expect(view.from).toBe("2018-07-22");
    expect(view.to).toBe("2026-12-14");
    expect(view.events).toBe("turns");
    expect(view.layers).toEqual(["band", "recession", "effr", "target"]);
    expect(view.metrics).toEqual([]);
  });

  it("does not treat a missing parameter as an explicit empty list", () => {
    const view = parseView("", fallback);
    expect(view.metrics).toEqual(fallback.metrics);
    expect(view.layers).toEqual(fallback.layers);
    expect(view.rateFreq).toBe("monthly");
  });

  it("rejects an illegal frequency and a reversed range", () => {
    const view = parseView("rateFreq=weekly&from=2024-09-18&to=2020-01-01", fallback);
    expect(view.rateFreq).toBe("monthly");
    expect(view.from).toBe(fallback.from);
    expect(view.to).toBe(fallback.to);
  });
});
