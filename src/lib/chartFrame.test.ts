import { describe, expect, it } from "vitest";
import { chartFrame } from "./chartFrame";

describe("chart frame", () => {
  it("sits the time slider just under the last subplot", () => {
    const frame = chartFrame({ width: 1280, showChairs: true, subCollapsed: [false, false, false] });
    const last = frame.subs[2];
    const gap = frame.sliderTop - (last.top + last.height);
    expect(gap).toBeGreaterThanOrEqual(6);
    expect(gap).toBeLessThanOrEqual(12);
    expect(frame.hostHeight - (frame.sliderTop + frame.sliderHeight + frame.sliderBottom)).toBe(0);
    expect(620 + 150 * 3 - frame.hostHeight).toBeGreaterThan(120);
  });

  it("shrinks only by the subplot itself when that subplot is collapsed", () => {
    const open = chartFrame({ width: 1200, showChairs: true, subCollapsed: [false, false] });
    const shut = chartFrame({ width: 1200, showChairs: true, subCollapsed: [false, true] });
    expect(open.hostHeight - shut.hostHeight).toBe(120 - 18);
    expect(shut.subs[0].height).toBe(120);
    expect(shut.subs[1].height).toBe(18);
  });

  it("keeps the meeting band when there is no subplot", () => {
    const frame = chartFrame({ width: 1200, showChairs: true, subCollapsed: [] });
    expect(frame.meeting.height).toBeGreaterThan(0);
    expect(frame.subs).toEqual([]);
    expect(frame.sliderTop).toBeGreaterThan(frame.meeting.top + frame.meeting.height);
  });

  it("shortens the main plot on a narrow chart without leaving a matching gap", () => {
    const wide = chartFrame({ width: 1200, showChairs: false, subCollapsed: [] });
    const narrow = chartFrame({ width: 390, showChairs: false, subCollapsed: [] });
    expect(wide.main.height - narrow.main.height).toBe(60);
    expect(wide.hostHeight - narrow.hostHeight).toBe(60);
  });
});
