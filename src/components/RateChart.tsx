import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";
import type { Chair, IndicatorSeries, PlotPoint, Recession, TargetPayload } from "../types";
import { daysBetween, fromUtcNoon, utcNoon } from "../lib/time";
import { formatNumber } from "../lib/format";
import { chartFrame } from "../lib/chartFrame";
import { clusterByPixel, type Cluster } from "../lib/cluster";
import { indexPoints, levelOn, monthReading, observation, policyDate } from "../lib/lookup";
import { markerLabel } from "../lib/markerLabel";
import { monthAnchors, nearestIso, panBy, windowLevels, yExtent, zoomAbout } from "../lib/viewport";
import { eventsOnReading } from "../lib/tooltipEvents";

export type { PlotPoint };

interface IndicatorPlot extends IndicatorSeries {
  axis: "sub" | "main" | "right";
  unitLabel?: string;
}

interface Props {
  effr: [string, number | null][];
  daily: [string, number | null][];
  rateFreq: "monthly" | "daily";
  monthlyEnd: string | null;
  target: TargetPayload;
  recessions: Recession[];
  chairs: Chair[];
  showChairs: boolean;
  turns: PlotPoint[];
  meetings: PlotPoint[];
  actions: PlotPoint[];
  indicators: IndicatorPlot[];
  collapsed: string[];
  from: string;
  to: string;
  fullFrom: string;
  fullTo: string;
  layers: string[];
  selectedDate: string | null;
  measuring: boolean;
  yZero: boolean;
  onRange: (from: string, to: string) => void;
  onPick: (point: PlotPoint) => void;
  onCluster: (points: PlotPoint[]) => void;
  onToggleCollapse: (id: string) => void;
  onMeasurePoint: (date: string) => void;
  onChart: (chart: echarts.ECharts | null) => void;
  onYZero: (value: boolean) => void;
  onInspectMonth: (month: string) => void;
  onReset: () => void;
}

const NAVY = "#163a5f";

export function RateChart(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const chart = useRef<echarts.ECharts | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const suppress = useRef(false);
  const drag = useRef<{ x: number; from: string; to: string; moved: boolean } | null>(null);
  const fromChart = useRef(false);
  const settleTimer = useRef(0);
  const [settle, setSettle] = useState(0);
  const [plotSize, setPlotSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!host.current) return;
    const node = host.current;
    const instance = echarts.init(node, undefined, { renderer: "canvas" });
    chart.current = instance;
    props.onChart(instance);
    (window as Window & { __fedChart?: echarts.ECharts | null }).__fedChart = instance;

    const publish = (from: string, to: string) => {
      const current = propsRef.current;
      if (!from || !to || from > to) return;
      if (from === current.from && to === current.to) return;
      fromChart.current = true;
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => {
        fromChart.current = false;
        setSettle((value) => value + 1);
      }, 480);
      current.onRange(from, to);
    };
    const onZoom = () => {
      if (suppress.current || propsRef.current.measuring) return;
      const option = instance.getOption() as { dataZoom?: Array<{ start?: number; end?: number; startValue?: number | null; endValue?: number | null }> };
      const zoom = option.dataZoom?.[1] || option.dataZoom?.[0];
      if (!zoom) return;
      const range = rangeFromZoom(zoom, propsRef.current.fullFrom, propsRef.current.fullTo);
      if (!range) return;
      publish(range.from, range.to);
    };
    instance.on("datazoom", onZoom);
    instance.on("click", (params) => {
      if (propsRef.current.measuring || drag.current?.moved) return;
      const data = params.data as { cluster?: PlotPoint[] } | undefined;
      const cluster = data?.cluster;
      if (!cluster?.length) return;
      if (cluster.length === 1) propsRef.current.onPick(cluster[0]);
      else propsRef.current.onCluster(cluster);
    });
    const onWheel = (event: WheelEvent) => {
      if (propsRef.current.measuring) return;
      event.preventDefault();
      const current = propsRef.current;
      const rect = node.getBoundingClientRect();
      const date = dateFromPixel(instance, event.clientX - rect.left, event.clientY - rect.top) || current.from;
      const step = Math.min(Math.abs(event.deltaY) || 100, 240) / 100;
      const factor = event.deltaY < 0 ? Math.pow(0.8, step) : Math.pow(1.25, step);
      const next = zoomAbout(current.from, current.to, date, factor, current.fullFrom, current.fullTo);
      applyWindow(instance, next.from, next.to);
      publish(next.from, next.to);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    const onPointerDown = (event: PointerEvent) => {
      if (propsRef.current.measuring || event.button !== 0) return;
      const rect = node.getBoundingClientRect();
      const localY = event.clientY - rect.top;
      if (localY < 24 || localY > rect.height - 36) return;
      drag.current = { x: event.clientX, from: propsRef.current.from, to: propsRef.current.to, moved: false };
    };
    const onPointerMove = (event: PointerEvent) => {
      const state = drag.current;
      if (!state || propsRef.current.measuring) return;
      const dx = event.clientX - state.x;
      if (Math.abs(dx) < 4) return;
      state.moved = true;
      const width = Math.max(node.clientWidth - 120, 240);
      const span = utcNoon(state.to) - utcNoon(state.from);
      const next = panBy(state.from, state.to, (-dx / width) * span, propsRef.current.fullFrom, propsRef.current.fullTo);
      applyWindow(instance, next.from, next.to);
      publish(next.from, next.to);
    };
    const onPointerUp = () => {
      window.setTimeout(() => {
        if (drag.current) drag.current.moved = false;
        drag.current = null;
      }, 0);
    };
    node.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    const touches = { dist: 0, from: "", to: "", center: "" };
    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 2 || propsRef.current.measuring) return;
      touches.dist = touchDistance(event);
      touches.from = propsRef.current.from;
      touches.to = propsRef.current.to;
      touches.center = midpointDate(instance, node, event);
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length !== 2 || !touches.dist || propsRef.current.measuring) return;
      event.preventDefault();
      const factor = touches.dist / Math.max(touchDistance(event), 1);
      const next = zoomAbout(touches.from, touches.to, touches.center || touches.from, factor, propsRef.current.fullFrom, propsRef.current.fullTo);
      applyWindow(instance, next.from, next.to);
      publish(next.from, next.to);
    };
    node.addEventListener("touchstart", onTouchStart, { passive: true });
    node.addEventListener("touchmove", onTouchMove, { passive: false });
    const zr = instance.getZr();
    zr.on("click", (event) => {
      if (!propsRef.current.measuring || drag.current?.moved) return;
      const date = dateFromPixel(instance, event.offsetX, event.offsetY);
      if (date) propsRef.current.onMeasurePoint(date);
    });
    const publishSize = () => {
      const width = Math.round(node.clientWidth);
      const height = Math.round(node.clientHeight);
      setPlotSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
    };
    const observer = new ResizeObserver(() => {
      instance.resize();
      publishSize();
    });
    observer.observe(node);
    publishSize();
    return () => {
      observer.disconnect();
      node.removeEventListener("wheel", onWheel);
      node.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      node.removeEventListener("touchstart", onTouchStart);
      node.removeEventListener("touchmove", onTouchMove);
      instance.dispose();
      chart.current = null;
      (window as Window & { __fedChart?: echarts.ECharts | null }).__fedChart = null;
      propsRef.current.onChart(null);
    };
  }, [props.onChart]);

  useEffect(() => {
    const instance = chart.current;
    const node = host.current;
    if (!instance || !node) return;
    if (fromChart.current) return;
    const option = buildOption(props, node.clientWidth || 900, node.clientHeight || 0);
    suppress.current = true;
    instance.setOption(option, { notMerge: true });
    window.setTimeout(() => {
      suppress.current = false;
    }, 0);
  }, [settle, plotSize, props.effr, props.daily, props.rateFreq, props.monthlyEnd,
    props.target, props.recessions, props.chairs, props.showChairs, props.turns,
    props.meetings, props.actions, props.indicators, props.collapsed, props.from,
    props.to, props.fullFrom, props.fullTo, props.layers, props.selectedDate,
    props.measuring, props.yZero]);

  const subs = props.indicators.filter((item) => item.axis === "sub");
  const frame = chartFrame({
    width: plotSize.width || 960,
    showChairs: props.showChairs,
    subCollapsed: subs.map((item) => props.collapsed.includes(item.id)),
  });
  const height = frame.hostHeight;
  const anchors = props.rateFreq === "monthly" ? monthAnchors(props.effr, props.from, props.to) : [];
  const single = anchors.length === 1 ? anchors[0] : null;
  return (
    <div className="chart-wrap">
      <div className="chart-tools">
        <button type="button" onClick={() => nudge(props, 0.7)} data-testid="zoom-in">放大</button>
        <button type="button" onClick={() => nudge(props, 1.4)} data-testid="zoom-out">缩小</button>
        <button type="button" onClick={props.onReset} data-testid="zoom-reset">还原视窗</button>
        <button type="button" onClick={() => props.onYZero(!props.yZero)} aria-pressed={props.yZero} data-testid="y-zero">
          {props.yZero ? "从零开始" : "适应可见范围"}
        </button>
      </div>
      <div ref={host} className="chart-host" style={{ height }} data-testid="rate-chart" />
      {single && (
        <p className="chart-caption" data-testid="single-month">
          {single.month} 官方月均 {formatNumber(single.value, 2)}%。窗口里只有这一个有效月份，不连接相邻月份，也不做月内插值。
          <button type="button" onClick={() => props.onInspectMonth(single.month)} data-testid="inspect-month">查看当月日度</button>
        </p>
      )}
      <div className="chart-caption">
        {props.rateFreq === "monthly"
          ? `月均截至 ${props.monthlyEnd || "暂无"}。官方月均覆盖该月每个日历日，不是营业日平均。`
          : "日度是 H.15 营业日序列。周末和假期没有观测，不补点。"}
        {props.rateFreq === "monthly" && anchors.length === 0 && " 当前窗口没有官方月均。"}
        {props.monthlyEnd && props.fullTo.slice(0, 7) > (props.monthlyEnd || "") && " 末段没有月均的日期留白。"}
        <span> 月度数据可能包含事后修订，不能代表会议当日已知信息。末次为事后确认。最近一次尚未确认为转向。</span>
      </div>
    </div>
  );
}

function nudge(props: Props, factor: number) {
  const center = nearestIso((utcNoon(props.from) + utcNoon(props.to)) / 2);
  const next = zoomAbout(props.from, props.to, center, factor, props.fullFrom, props.fullTo);
  props.onRange(next.from, next.to);
}

function applyWindow(instance: echarts.ECharts, from: string, to: string) {
  instance.dispatchAction({ type: "dataZoom", dataZoomIndex: 0, startValue: utcNoon(from), endValue: utcNoon(to) });
  instance.dispatchAction({ type: "dataZoom", dataZoomIndex: 1, startValue: utcNoon(from), endValue: utcNoon(to) });
}

function rangeFromZoom(
  zoom: { start?: number; end?: number; startValue?: number | null; endValue?: number | null },
  fullFrom: string,
  fullTo: string,
): { from: string; to: string } | null {
  let start = zoom.startValue;
  let end = zoom.endValue;
  if (start == null || end == null || !Number.isFinite(Number(start)) || !Number.isFinite(Number(end))) {
    if (zoom.start == null || zoom.end == null) return null;
    const min = utcNoon(fullFrom);
    const span = utcNoon(fullTo) - min;
    start = min + span * (Number(zoom.start) / 100);
    end = min + span * (Number(zoom.end) / 100);
  }
  const from = nearestIso(Number(start));
  const to = nearestIso(Number(end));
  if (!from || !to || from > to) return null;
  return { from, to };
}

function touchDistance(event: TouchEvent): number {
  const [a, b] = [event.touches[0], event.touches[1]];
  return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
}

function midpointDate(instance: echarts.ECharts, node: HTMLElement, event: TouchEvent): string {
  const rect = node.getBoundingClientRect();
  const x = (event.touches[0].clientX + event.touches[1].clientX) / 2 - rect.left;
  const y = (event.touches[0].clientY + event.touches[1].clientY) / 2 - rect.top;
  return dateFromPixel(instance, x, y) || "";
}

function dateFromPixel(instance: echarts.ECharts, x: number, y: number): string | null {
  const option = instance.getOption() as { xAxis?: Array<{ gridIndex?: number }>; yAxis?: Array<{ gridIndex?: number; min?: number; max?: number }> };
  const xAxes = option.xAxis || [];
  const yAxes = option.yAxis || [];
  let fallback: number | null = null;
  for (let yIndex = 0; yIndex < yAxes.length; yIndex += 1) {
    const xIndex = xAxes.findIndex((axis) => (axis.gridIndex ?? 0) === (yAxes[yIndex].gridIndex ?? 0));
    if (xIndex < 0) continue;
    const value = instance.convertFromPixel({ xAxisIndex: xIndex, yAxisIndex: yIndex }, [x, y]);
    const stamp = Array.isArray(value) ? Number(value[0]) : NaN;
    if (!Number.isFinite(stamp)) continue;
    fallback = stamp;
    const level = Array.isArray(value) ? Number(value[1]) : NaN;
    const axis = yAxes[yIndex];
    const min = typeof axis.min === "number" ? axis.min : null;
    const max = typeof axis.max === "number" ? axis.max : null;
    const inside = (min === null || level >= min - 1) && (max === null || level <= max + 1);
    if (inside) return nearestIso(stamp);
  }
  return fallback === null ? null : nearestIso(fallback);
}

function buildOption(props: Props, width: number, hostHeight: number): echarts.EChartsOption {
  const show = (layer: string) => props.layers.includes(layer);
  const spanDays = Math.max(1, daysBetween(props.from, props.to));
  const subsForFrame = props.indicators.filter((item) => item.axis === "sub");
  const subCollapsed = subsForFrame.map((item) => props.collapsed.includes(item.id));
  const natural = chartFrame({ width, showChairs: props.showChairs, subCollapsed }).hostHeight;
  const extraMain = hostHeight > natural + 4 ? hostHeight - natural : 0;
  const frame = chartFrame({ width, showChairs: props.showChairs, subCollapsed, extraMain });
  const { padLeft, padRight } = frame;
  const grids: echarts.GridComponentOption[] = [];
  const xAxes: echarts.XAXisComponentOption[] = [];
  const yAxes: echarts.YAXisComponentOption[] = [];
  const series: echarts.SeriesOption[] = [];
  const turnGrid = grids.length;
  grids.push({ left: padLeft, right: padRight, top: frame.turn.top, height: frame.turn.height });
  xAxes.push(axis(turnGrid, false, spanDays, props.fullFrom, props.fullTo));
  yAxes.push({ type: "value", gridIndex: turnGrid, min: 0, max: 1, show: false });
  const mainGrid = grids.length;
  const mainHeight = frame.main.height;
  grids.push({ left: padLeft, right: padRight, top: frame.main.top, height: mainHeight });
  xAxes.push(axis(mainGrid, true, spanDays, props.fullFrom, props.fullTo));
  const mainExtent = mainY(props);
  yAxes.push({
    type: "value",
    gridIndex: mainGrid,
    min: mainExtent.min,
    max: mainExtent.max,
    scale: false,
    name: "%",
    axisLabel: { formatter: (value: number) => value.toFixed(2), fontFamily: "ui-monospace, monospace" },
    splitLine: { lineStyle: { color: "#e6e9ee" } },
  });
  const rightUsers = props.indicators.filter((item) => item.axis === "right");
  const rightAxis = rightUsers.length ? yAxes.length : -1;
  if (rightUsers.length) {
    const values = rightUsers.flatMap((item) => valuesInView(item.points, props.from, props.to));
    const extent = yExtent(values, false);
    yAxes.push({
      type: "value",
      gridIndex: mainGrid,
      min: extent.min,
      max: extent.max,
      scale: false,
      name: rightUsers[0].unitLabel || rightUsers[0].unit,
      position: "right",
      axisLabel: { fontFamily: "ui-monospace, monospace" },
      splitLine: { show: false },
    });
  }
  const meetingGrid = grids.length;
  grids.push({ left: padLeft, right: padRight, top: frame.meeting.top, height: frame.meeting.height });
  xAxes.push(axis(meetingGrid, false, spanDays, props.fullFrom, props.fullTo));
  yAxes.push({ type: "value", gridIndex: meetingGrid, min: 0, max: 1, show: false });
  const chairGrid = grids.length;
  if (props.showChairs && frame.chair) {
    grids.push({ left: padLeft, right: padRight, top: frame.chair.top, height: frame.chair.height });
    xAxes.push(axis(chairGrid, false, spanDays, props.fullFrom, props.fullTo));
    yAxes.push({ type: "value", gridIndex: chairGrid, min: 0, max: 1, show: false });
  }

  if (show("recession")) {
    series.push({
      name: "衰退",
      type: "line",
      xAxisIndex: mainGrid,
      yAxisIndex: mainGrid,
      data: [],
      markArea: {
        silent: true,
        itemStyle: { color: "rgba(90, 98, 110, 0.14)" },
        data: props.recessions
          .filter((item) => item.end >= props.fullFrom && item.start <= props.fullTo)
          .map((item) => [{ xAxis: utcNoon(item.start) }, { xAxis: utcNoon(item.end) }]),
      },
    });
  }
  if (show("band") && props.target.lower.length && props.target.lower.length === props.target.upper.length) {
    series.push(stepSeries("区间下限", props.target.lower.map((point) => [point[0], point[1]]), mainGrid, "#8aa0b8", true, "band"));
    series.push({
      name: "目标区间",
      type: "line",
      step: "end",
      stack: "band",
      xAxisIndex: mainGrid,
      yAxisIndex: mainGrid,
      symbol: "none",
      data: props.target.lower.map((point, index) => [utcNoon(point[0]), props.target.upper[index][1] - point[1]]),
      lineStyle: { width: 1, color: "#8aa0b8" },
      areaStyle: { color: "rgba(22, 58, 95, 0.16)" },
      z: 1,
    });
  }
  if (show("target")) {
    series.push(stepSeries("重建目标", props.target.reconstructed, mainGrid, "#5c6b80", true));
    series.push(stepSeries("目标利率", props.target.official_point, mainGrid, "#24598a", false));
  }
  if (show("mid")) series.push(stepSeries("区间中点", props.target.mid, mainGrid, "#9aa6b5", true));
  if (show("effr")) series.push(rateSeries(props, mainGrid));
  for (const indicator of props.indicators.filter((item) => item.axis !== "sub")) {
    const yIndex = indicator.axis === "right" ? rightAxis : mainGrid;
    series.push({
      name: indicator.name,
      type: indicator.chart === "bar" ? "bar" : "line",
      xAxisIndex: mainGrid,
      yAxisIndex: yIndex,
      data: indicator.points.filter((point) => point[1] !== null).map((point) => [utcNoon(point[0]), point[1]]),
      showSymbol: false,
      smooth: false,
      connectNulls: false,
      lineStyle: { width: 1.2, color: "#0f6f8c" },
      itemStyle: { color: "#0f6f8c" },
    });
  }
  series.push(markerSeries("拐点", props.turns, turnGrid, width, true, props.from, props.to));
  series.push(markerSeries("调息", props.actions, turnGrid, width, false, props.from, props.to));
  series.push(markerSeries("议息会议", props.meetings, meetingGrid, width, false, props.from, props.to));
  const linked = [turnGrid, mainGrid, meetingGrid, ...(props.showChairs ? [chairGrid] : [])];
  if (props.selectedDate) {
    for (const grid of linked) series.push(mark(grid, props.selectedDate, mainGrid));
  }
  if (props.showChairs) series.push(chairSeries(props.chairs, props.fullTo, chairGrid));

  const subs = props.indicators.filter((item) => item.axis === "sub");
  subs.forEach((indicator, index) => {
    const collapsed = props.collapsed.includes(indicator.id);
    const box = frame.subs[index];
    const gridIndex = grids.length;
    grids.push({ left: padLeft, right: padRight, top: box.top, height: box.height });
    xAxes.push(axis(gridIndex, false, spanDays, props.fullFrom, props.fullTo));
    const extent = yExtent(collapsed ? [] : valuesInView(indicator.points, props.from, props.to), false);
    yAxes.push({
      type: "value",
      gridIndex,
      min: extent.min,
      max: extent.max,
      scale: false,
      show: !collapsed,
      name: collapsed ? "" : indicator.unitLabel || indicator.unit,
      axisLabel: { fontSize: 10, fontFamily: "ui-monospace, monospace" },
      splitLine: { lineStyle: { color: "#eef1f4" } },
    });
    series.push({
      name: indicator.name,
      type: indicator.chart === "bar" ? "bar" : "line",
      xAxisIndex: gridIndex,
      yAxisIndex: gridIndex,
      data: collapsed ? [] : indicator.points.filter((point) => point[1] !== null).map((point) => [utcNoon(point[0]), point[1]]),
      showSymbol: false,
      sampling: "minmax",
      smooth: false,
      connectNulls: false,
      barMaxWidth: 8,
      lineStyle: { width: 1.3, color: index % 2 ? "#0f6f8c" : NAVY },
      itemStyle: indicator.chart === "bar" ? { color: barColor } : { color: index % 2 ? "#0f6f8c" : NAVY },
      markLine: indicator.zeroLine ? { silent: true, symbol: "none", data: [{ yAxis: 0 }], lineStyle: { color: "#98a2b3" } } : undefined,
    });
    if (props.selectedDate) series.push(mark(gridIndex, props.selectedDate, mainGrid));
  });

  const zoom = {
    xAxisIndex: xAxes.map((_, index) => index),
    filterMode: "none" as const,
    startValue: utcNoon(props.from),
    endValue: utcNoon(props.to),
  };
  return {
    animation: false,
    legend: { show: false },
    axisPointer: { link: [{ xAxisIndex: "all" }] },
    tooltip: { trigger: "axis", confine: true, formatter: (params) => tooltip(params, props) },
    grid: grids,
    xAxis: xAxes,
    yAxis: yAxes,
    dataZoom: [
      { ...zoom, type: "inside", disabled: true, zoomOnMouseWheel: false, moveOnMouseMove: false, moveOnMouseWheel: false },
      { ...zoom, type: "slider", height: frame.sliderHeight, bottom: frame.sliderBottom, fillerColor: "rgba(22,58,95,0.15)", borderColor: "#d5dbe3" },
    ],
    series,
  };
}

function mainY(props: Props): { min: number; max: number } {
  const values: number[] = [];
  if (props.layers.includes("effr")) {
    if (props.rateFreq === "monthly") values.push(...monthAnchors(props.effr, props.from, props.to).map((item) => item.value));
    else values.push(...valuesInView(props.effr, props.from, props.to));
  }
  values.push(...windowLevels(props.target, props.from, props.to, {
    target: props.layers.includes("target"),
    band: props.layers.includes("band"),
    mid: props.layers.includes("mid"),
  }));
  for (const indicator of props.indicators) {
    if (indicator.axis === "main") values.push(...valuesInView(indicator.points, props.from, props.to));
  }
  return yExtent(values, props.yZero);
}

function valuesInView(points: [string, number | null][], from: string, to: string): number[] {
  const values: number[] = [];
  let carry: number | null = null;
  for (const [date, value] of points) {
    if (value === null || !Number.isFinite(value)) continue;
    if (date < from) carry = value;
    else if (date <= to) values.push(value);
    else break;
  }
  if (carry !== null) values.push(carry);
  return values;
}

function rateSeries(props: Props, grid: number): echarts.SeriesOption {
  const monthly = props.rateFreq === "monthly";
  const anchors = monthly ? monthAnchors(props.effr, props.from, props.to) : [];
  const data = !monthly
    ? props.effr.filter((point) => point[1] !== null).map((point) => [utcNoon(point[0]), point[1]])
    : anchors.length < 2
      ? anchors.map((item) => [utcNoon(item.x), item.value])
      : props.effr.filter((point) => point[1] !== null).map((point) => [utcNoon(point[0]), point[1]]);
  return {
    name: monthly ? "联邦基金有效利率 · 月均" : "联邦基金有效利率 · 日度",
    type: "line",
    xAxisIndex: grid,
    yAxisIndex: grid,
    showSymbol: monthly && anchors.length < 36,
    symbolSize: 7,
    sampling: monthly ? undefined : "minmax",
    smooth: false,
    connectNulls: false,
    data,
    lineStyle: { width: monthly ? 1.8 : 1.3, color: NAVY },
    itemStyle: { color: NAVY },
    z: 3,
  };
}

function markerSeries(name: string, points: PlotPoint[], grid: number, width: number, prominent: boolean, from: string, to: string): echarts.SeriesOption {
  return {
    name,
    type: "scatter",
    xAxisIndex: grid,
    yAxisIndex: grid,
    z: 5,
    data: scatterData(name, points, width, prominent, from, to),
  };
}

function scatterData(name: string, points: PlotPoint[], width: number, prominent: boolean, from: string, to: string) {
  const clusters = clusterByPixel(points, from, to, Math.max(width - 140, 240), prominent ? 36 : 16);
  return clusters.map((cluster) => {
    const label = markerLabel(name, cluster.items, prominent);
    return {
      value: [utcNoon(cluster.anchor), 0.5],
      cluster: cluster.items,
      symbol: symbolFor(cluster, prominent),
      symbolRotate: cluster.items.length === 1 && cluster.items[0].direction === "cut" ? 180 : 0,
      symbolSize: cluster.items.length > 1 ? 18 : prominent ? 12 : 8,
      itemStyle: styleOf(cluster),
      label: {
        show: label.show,
        formatter: label.text,
        fontSize: 10,
        color: "#1c2430",
        position: "top" as const,
      },
    };
  });
}

function symbolFor(cluster: Cluster<PlotPoint>, prominent: boolean): string {
  if (cluster.items.length > 1) return "roundRect";
  const point = cluster.items[0];
  if (!prominent && point.layer === "meeting") return point.unscheduled ? "diamond" : "circle";
  if (point.direction === "hike" || point.direction === "cut") return "triangle";
  if (point.direction === "hold") return "circle";
  return "emptyCircle";
}

function styleOf(cluster: Cluster<PlotPoint>): { color: string; borderColor: string; borderWidth: number } {
  if (cluster.items.length > 1) return { color: "#4b5568", borderColor: "#4b5568", borderWidth: 1 };
  const point = cluster.items[0];
  const color = point.direction === "hike" ? "#b42318" : point.direction === "cut" ? "#0f7a4a" : "#8b93a1";
  const hollow = point.tags.includes("cycle_last") && !point.tags.includes("cycle_first") && !point.tags.includes("latest");
  return { color: hollow ? "#ffffff" : color, borderColor: color, borderWidth: 1.5 };
}

function axis(gridIndex: number, showLabel: boolean, spanDays: number, fullFrom: string, fullTo: string): echarts.XAXisComponentOption {
  return {
    type: "time",
    gridIndex,
    min: utcNoon(fullFrom),
    max: utcNoon(fullTo),
    axisLabel: {
      show: showLabel,
      hideOverlap: true,
      formatter: (value: number) => tickLabel(fromUtcNoon(value), spanDays),
    },
    axisPointer: { label: { formatter: (params) => pointerLabel(fromUtcNoon(Number(params.value)), spanDays) } },
    splitLine: { show: false },
  };
}

function tickLabel(iso: string, spanDays: number): string {
  if (spanDays > 365 * 12) return iso.slice(0, 4);
  if (spanDays > 400) return iso.slice(0, 7);
  return iso.slice(5);
}

function pointerLabel(iso: string, spanDays: number): string {
  return spanDays > 365 * 12 ? iso.slice(0, 7) : iso;
}

function stepSeries(name: string, points: [string, number][], grid: number, color: string, dashed: boolean, stack?: string): echarts.SeriesOption {
  return {
    name,
    type: "line",
    step: "end",
    stack,
    xAxisIndex: grid,
    yAxisIndex: grid,
    symbol: "none",
    data: points.map((point) => [utcNoon(point[0]), point[1]]),
    lineStyle: { width: 1.2, type: dashed ? "dashed" : "solid", color },
    areaStyle: stack ? { color: "transparent" } : undefined,
    z: 2,
  };
}

function mark(grid: number, date: string, mainGrid: number): echarts.SeriesOption {
  return {
    name: "选中",
    type: "line",
    xAxisIndex: grid,
    yAxisIndex: grid,
    data: [],
    markLine: {
      silent: true,
      symbol: "none",
      lineStyle: { color: "#9a3412", width: 1 },
      label: { show: grid === mainGrid, formatter: date, fontSize: 10 },
      data: [{ xAxis: utcNoon(date) }],
    },
  };
}

function chairSeries(chairs: Chair[], asOf: string, grid: number): echarts.SeriesOption {
  const visual = chairs.map((chair, index) => {
    const next = chairs[index + 1];
    let end = chair.end || asOf;
    if (next && end >= next.start) end = fromUtcNoon(utcNoon(next.start) - 86400000);
    return { ...chair, visualEnd: end };
  }).filter((chair) => chair.visualEnd >= chair.start);
  return {
    name: "主席",
    type: "custom",
    xAxisIndex: grid,
    yAxisIndex: grid,
    renderItem: (_params, api) => {
      const start = api.coord([api.value(0), 0]);
      const end = api.coord([api.value(1), 0]);
      const bar = Math.max(end[0] - start[0], 1);
      const name = String(api.value(3));
      const short = name.split(" ").slice(-1)[0];
      const children: unknown[] = [{
        type: "rect",
        shape: { x: start[0], y: start[1] - 8, width: bar, height: 16 },
        style: { fill: Number(api.value(2)) % 2 ? "#d5e2ef" : "#edf2f7" },
      }];
      if (bar > 42) {
        children.push({
          type: "text",
          style: { text: bar > 80 ? name : short, x: start[0] + 4, y: start[1] - 6, fill: "#1c2430", font: "11px sans-serif" },
        });
      }
      return { type: "group", children };
    },
    data: visual.map((chair, index) => [utcNoon(chair.start), utcNoon(chair.visualEnd), index, chair.name, chair.official_term]),
    tooltip: {
      trigger: "item",
      formatter: (params) => {
        const value = (params as { value: unknown[] }).value;
        return `${value[3]}<br/>${value[4]}`;
      },
    },
    encode: { x: [0, 1] },
  } as echarts.SeriesOption;
}

function barColor(params: { value?: unknown }): string {
  const raw = params.value;
  const y = Array.isArray(raw) ? Number(raw[1]) : 0;
  return y >= 0 ? "#0f7a4a" : "#b42318";
}

function tooltip(params: unknown, props: Props): string {
  const rows = (Array.isArray(params) ? params : [params]) as Array<{ axisValue: number; seriesName?: string; data?: { cluster?: PlotPoint[] } }>;
  if (!rows.length || !Number.isFinite(Number(rows[0].axisValue))) return "";
  const date = fromUtcNoon(Number(rows[0].axisValue));
  const lines = [props.rateFreq === "monthly" ? `<strong>${date.slice(0, 4)}年${Number(date.slice(5, 7))}月</strong>` : `<strong>${date}</strong>`];
  if (props.layers.includes("effr")) {
    if (props.rateFreq === "monthly") {
      const month = monthReading(indexPoints(props.effr), date);
      lines.push(month && month.value !== null ? `全月平均 ${formatNumber(month.value, 2)}%` : "该月暂无官方月均");
    } else {
      const daily = observation(props.daily, "daily", date);
      lines.push(daily && daily.value !== null ? `有效利率 ${formatNumber(daily.value, 2)}%（当日）` : "当日无观测");
    }
  }
  if (props.layers.includes("target") || props.layers.includes("band")) {
    const cutoff = props.daily[props.daily.length - 1]?.[0] || props.to;
    const policy = policyDate(date, props.rateFreq === "monthly", props.to < cutoff ? props.to : cutoff);
    const level = levelOn(policy.date, props.target);
    if (level) {
      const text = Math.abs(level.lower - level.upper) < 1e-9
        ? `${formatNumber(level.lower, 2)}%`
        : `${formatNumber(level.lower, 2)}%–${formatNumber(level.upper, 2)}%`;
      lines.push(`${policy.label}（${policy.date}）已生效目标 ${text}`);
    }
  }
  for (const indicator of props.indicators) {
    if (indicator.axis === "sub" && props.collapsed.includes(indicator.id)) continue;
    const point = observation(indicator.points, indicator.frequency, date);
    if (!point || point.value === null) lines.push(`${indicator.name}：该期无观测`);
    else lines.push(`${indicator.name}：${formatNumber(point.value, indicator.precision)} ${indicator.unitLabel || indicator.unit}（${point.date}）`);
  }
  const monthly = props.rateFreq === "monthly";
  const hits = eventsOnReading([...props.turns, ...props.meetings, ...props.actions], date, monthly);
  for (const hit of hits) {
    lines.push(hit.title);
    if (hit.announcement && hit.announcement !== hit.date) lines.push(`公告 ${hit.announcement}`);
    if (hit.effective && hit.effective !== hit.date) lines.push(`生效 ${hit.effective}`);
    if (hit.note) lines.push(hit.note);
  }
  return lines.join("<br/>");
}
