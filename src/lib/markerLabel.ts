export interface MarkerItem {
  unscheduled?: boolean;
}

export function markerLabel(seriesName: string, items: MarkerItem[], prominent: boolean): { show: boolean; text: string } {
  if (prominent || items.length === 0) return { show: false, text: "" };
  if (seriesName === "议息会议") {
    if (items.length === 1 && items[0].unscheduled) return { show: true, text: "临时" };
    return { show: false, text: "" };
  }
  if (items.length > 1) return { show: true, text: String(items.length) };
  if (items[0].unscheduled) return { show: true, text: "临时" };
  return { show: false, text: "" };
}
