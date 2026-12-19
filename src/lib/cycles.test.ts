import { describe, expect, it } from "vitest";
import events from "../../public/data/events.json";
import type { PolicyEvent } from "../types";
import { buildPolicyStages } from "./cycles";

const stages = buildPolicyStages(events as PolicyEvent[], "2026-12-16");

describe("policy stages", () => {
  it("lists the latest hike, the preceding hold, and the 2024-2025 cuts", () => {
    const latest = stages[stages.length - 1];
    expect(latest).toMatchObject({ kind: "hike", start: "2026-09-16", open: true, count: 2, totalBp: 50, days: 91 });
    const hold = stages.find((stage) => stage.kind === "hold" && stage.start === "2025-12-10");
    expect(hold).toMatchObject({ end: "2026-09-16", count: null, totalBp: 0, days: 280 });
    const cuts = stages.find((stage) => stage.kind === "cut" && stage.start === "2024-09-18");
    expect(cuts).toMatchObject({ end: "2025-12-10", count: 6, totalBp: -175, days: 448 });
  });
});
