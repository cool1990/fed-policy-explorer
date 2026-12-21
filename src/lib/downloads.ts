import type { ECharts } from "echarts";
import type { IndicatorSeries, ViewState } from "../types";
import { observationsInWindow, toCsv } from "./exportData";
import { transformLabel } from "./transforms";

export function csvFor(view: ViewState, effr: [string, number | null][], monthly: boolean, indicators: IndicatorSeries[]): string {
  const rows = [
    ...observationsInWindow(effr, view.from, view.to, {
      seriesId: monthly ? "FEDFUNDS" : "DFF",
      frequency: monthly ? "monthly" : "business day",
      unit: "%",
      source: monthly ? "FRED FEDFUNDS" : "H.15 RIFSPFF_N.B",
      note: monthly ? "官方月均，不按日复制" : "营业日观测",
    }),
    ...indicators.flatMap((item) => observationsInWindow(item.points, view.from, view.to, {
      seriesId: item.id,
      frequency: item.frequency,
      unit: item.unit,
      source: item.series,
      note: item.name + " · " + transformLabel(item.transform),
    })),
  ];
  return toCsv(rows);
}

export function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadPng(chart: ECharts | null, view: ViewState, monthlyEnd: string | null, asOf: string) {
  if (!chart) return;
  const url = chart.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" });
  const image = new Image();
  image.onload = () => {
    const header = 72;
    const canvas = document.createElement("canvas");
    canvas.width = image.width;
    canvas.height = image.height + header * 2;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = "#163a5f";
    context.font = "28px sans-serif";
    const freq = view.rateFreq === "monthly" ? "月均" : "日度";
    context.fillText(`联邦基金有效利率 · ${freq} · ${view.from} 至 ${view.to}`, 24, 40);
    context.font = "20px sans-serif";
    context.fillStyle = "#5c6778";
    context.fillText(`来源 ${view.rateFreq === "monthly" ? "FRED FEDFUNDS" : "H.15 RIFSPFF_N.B"} · 截至 ${view.rateFreq === "monthly" ? monthlyEnd || "暂无" : asOf}`, 24, 72);
    context.drawImage(image, 0, header * 2);
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `fed-policy-${view.rateFreq}-${view.from}-${view.to}.png`;
    link.click();
  };
  image.src = url;
}
