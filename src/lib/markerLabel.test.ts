import { describe, expect, it } from "vitest";
import { markerLabel } from "./markerLabel";

describe("marker labels", () => {
  it("draws no permanent text on turning points", () => {
    expect(markerLabel("拐点", [{ unscheduled: false }], true)).toEqual({ show: false, text: "" });
    expect(markerLabel("拐点", [{ unscheduled: false }, { unscheduled: false }], true).show).toBe(false);
    expect(markerLabel("拐点", [{ unscheduled: true }], true).text).toBe("");
  });

  it("drops 本组 counts on the meeting band and keeps the temporary-meeting tag", () => {
    const clustered = markerLabel("议息会议", [{}, {}, {}], false);
    expect(clustered.show).toBe(false);
    expect(clustered.text).not.toContain("本组");
    expect(markerLabel("议息会议", [{ unscheduled: false }], false)).toEqual({ show: false, text: "" });
    expect(markerLabel("议息会议", [{ unscheduled: true }], false)).toEqual({ show: true, text: "临时" });
  });

  it("still counts overlapping rate actions that are not meetings", () => {
    expect(markerLabel("调息", [{}, {}], false)).toEqual({ show: true, text: "2" });
  });
});
