import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import type { Chair, IndicatorSeries, Recession, TargetPayload } from "../types";
import { fromUtcNoon, utcNoon, daysBetween } from "../lib/time";
import { formatNumber } from "../lib/format";
import { clusterByPixel, type Cluster } from "../lib/cluster";
import { indexPoints, levelOn, monthReading } from "../lib/lookup";

export interface PlotPoint {
  date: string;
  direction: string | null;
  tags: string[];
  tagLabel: string;
  unscheduled: boolean;
  id: string;
  meetingId: string | null;
  eventId: string | null;
  delta: number | null;
  beforeText: string;
  afterText: string;
  note: string;
  title: string;
  announcement?: string | null;
  effective?: string | null;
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
  events: PlotPoint[];
  indicators: Array<IndicatorSeries & { axis: "sub" | "main" | "right"; unitLabel?: string }>;
  collapsed: string[];
  from: string;
  to: string;
  fullFrom: string;
  fullTo: string;
  layers: string[];
  selectedDate: string | null;
  measuring: boolean;
  onRange: (from: string, to: string) => void;
  onPick: (point: PlotPoint) => void;
  onCluster: (points: PlotPoint[]) => void;
  onToggleCollapse: (id: string) => void;
  onMeasurePoint: (date: string, shift: boolean) => void;
  onChart: (chart: echarts.ECharts | null) => void;
}

const NAVY = "#163a5f";

export function RateChart(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const chart = useRef<echarts.ECharts | null>(null);
  const propsRef = useRef(props);
  propsRef.current = props;
  const suppress = useRef(false);

  useEffect(() => {
    if (!host.current) return;
    const instance = echarts.init(host.current, undefined, { renderer: "canvas" });
    chart.current = instance;
    props.onChart(instance);
    (window as Window & { __fedChart?: echarts.ECharts | null }).__fedChart = instance;
    const onZoom = () => {
      if (suppress.current || propsRef.current.measuring) return;
      const option = instance.getOption() as { dataZoom?: Array<{ startValue?: number; endValue?: number }> };
      const zoom = option.dataZoom?.[0];
      if (!zoom || zoom.startValue === undefined || zoom.endValue === undefined) return;
      const from = fromUtcNoon(Number(zoom.startValue));
      const to = fromUtcNoon(Number(zoom.endValue));
      if (from !== propsRef.current.from || to !== propsRef.current.to) propsRef.current.onRange(from, to);
    };
    instance.on("datazoom", onZoom);
    instance.on("click", (params) => {
      const data = params.data as { cluster?: PlotPoint[] } | undefined;
      const cluster = data?.cluster;
      if (!cluster?.length) {
        if (!params.seriesName) {
          propsRef.current.onPick({ id: "", date: "", direction: null, tags: [], tagLabel: "", unscheduled: false, meetingId: null, eventId: null, delta: null, beforeText: "", afterText: "", note: "", title: "" });
        }
        return;
      }
      if (cluster.length === 1) {
        propsRef.current.onPick(cluster[0]);
        return;
      }
      const dates = cluster.map((item) => item.date).sort();
      const span = utcNoon(dates[dates.length - 1]) - utcNoon(dates[0]);
      if (span > 12 * 86400000) {
        const pad = 5 * 86400000;
        propsRef.current.onRange(fromUtcNoon(utcNoon(dates[0]) - pad), fromUtcNoon(utcNoon(dates[dates.length - 1]) + pad));
      } else {
        propsRef.current.onCluster(cluster);
      }
    });
    const zr = instance.getZr();
    const onMouse = (_phase: "down" | "up") => (event: { event?: MouseEvent; offsetX: number; offsetY: number }) => {
      const native = event.event;
      if (!native?.shiftKey) return;
      const date = dateFromPixel(instance, event.offsetX, event.offsetY);
      if (date) propsRef.current.onMeasurePoint(date, Boolean(native?.shiftKey));
    };
    zr.on("mousedown", onMouse("down"));
    zr.on("mouseup", onMouse("up"));
    zr.on("click", (event) => {
      const native = event.event as MouseEvent | undefined;
      if (!propsRef.current.measuring || native?.shiftKey) return;
      const date = dateFromPixel(instance, event.offsetX, event.offsetY);
      if (date) propsRef.current.onMeasurePoint(date, false);
    });
    const observer = new ResizeObserver(() => instance.resize());
    observer.observe(host.current);
    return () => {
      observer.disconnect();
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
    suppress.current = true;
    instance.setOption(buildOption(props, node.clientWidth || 900), { notMerge: true });
    window.setTimeout(() => {
      suppress.current = false;
    }, 0);
  }, [props]);

  const subs = props.indicators.filter((item) => item.axis === "sub");
  const height = 520 + subs.reduce((sum, item) => sum + (props.collapsed.includes(item.id) ? 28 : 150), 0);
  const thin = props.rateFreq === "monthly" && props.effr.filter((point) => point[0] >= props.from && point[0] <= props.to && point[1] !== null).length < 2;
  return (
    <div className="chart-wrap">
      <div ref={host} className="chart-host" style={{ height }} data-testid="rate-chart" />
      <div className="chart-caption">
        {props.rateFreq === "monthly"
          ? `月均截至 ${props.monthlyEnd || "暂无"}。官方月均覆盖该月每个日历日，不是营业日平均。`
          : "日度是 H.15 营业日序列。周末和假期没有观测，不补点。"}
        {thin && " 当前区间不足以观察月度趋势，切换日度。"}
        {props.monthlyEnd && props.fullTo.slice(0, 7) > (props.monthlyEnd || "") && " 末段没有月均的日期留白。"}
        <span> 月度数据可能包含事后修订，不能代表会议当日已知信息。末次为事后确认。</span>
      </div>
      <div className="collapse-row">
        {subs.map((item) => (
          <button key={item.id} type="button" onClick={() => props.onToggleCollapse(item.id)}>
            {props.collapsed.includes(item.id) ? "展开" : "折叠"}
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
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
    const level = Array.isArray(value) ? Number(value[1]) : NaN;
    if (!Number.isFinite(stamp)) continue;
    const axis = yAxes[yIndex];
    const min = typeof axis.min === "number" ? axis.min : null;
    const max = typeof axis.max === "number" ? axis.max : null;
    const inside = (min === null || level >= min - 0.5) && (max === null || level <= max + 0.5);
    if (inside) return fromUtcNoon(stamp);
    fallback = stamp;
  }
  return fallback === null ? null : fromUtcNoon(fallback);
}

function buildOption(props: Props, width: number): echarts.EChartsOption {
  const show = (layer: string) => props.layers.includes(layer);
  const spanDays = Math.max(1, daysBetween(props.from, props.to));
  const monthly = props.rateFreq === "monthly";
  const narrow = width < 640;
  const padLeft = narrow ? 44 : 64;
  const padRight = narrow ? 12 : 72;
  const grids: echarts.GridComponentOption[] = [];
  const xAxes: echarts.XAXisComponentOption[] = [];
  const yAxes: echarts.YAXisComponentOption[] = [];
  const series: echarts.SeriesOption[] = [];
  let top = 36;
  const eventGrid = grids.length;
  grids.push({ left: padLeft, right: padRight, top, height: 22 });
  xAxes.push(axis(eventGrid, false, spanDays));
  yAxes.push({ type: "value", gridIndex: eventGrid, min: 0, max: 1, show: false });
  top += 28;
  const mainGrid = grids.length;
  grids.push({ left: padLeft, right: padRight, top, height: narrow ? 260 : 320 });
  xAxes.push(axis(mainGrid, true, spanDays));
  yAxes.push({
    type: "value",
    gridIndex: mainGrid,
    min: 0,
    scale: false,
    name: "%",
    axisLabel: { formatter: (value: number) => value.toFixed(2), fontFamily: "ui-monospace, monospace" },
    splitLine: { lineStyle: { color: "#e6e9ee" } },
  });
  const rightUsers = props.indicators.filter((item) => item.axis === "right");
  const rightAxis = rightUsers.length ? yAxes.length : -1;
  if (rightUsers.length) {
    yAxes.push({
      type: "value",
      gridIndex: mainGrid,
      scale: true,
      name: rightUsers[0].unitLabel || rightUsers[0].unit,
      position: "right",
      axisLabel: { fontFamily: "ui-monospace, monospace" },
      splitLine: { show: false },
    });
  }
  top += 328;
  const chairGrid = grids.length;
  if (props.showChairs) {
    grids.push({ left: padLeft, right: padRight, top, height: 22 });
    xAxes.push(axis(chairGrid, false, spanDays));
    yAxes.push({ type: "value", gridIndex: chairGrid, min: 0, max: 1, show: false });
    top += 28;
  }

  const dailyMap = new Map(props.daily.map((point) => [point[0], point[1]]));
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
    series.push({
      name: "区间下限",
      type: "line",
      step: "end",
      stack: "band",
      xAxisIndex: mainGrid,
      yAxisIndex: mainGrid,
      symbol: "none",
      data: props.target.lower.map((point) => [utcNoon(point[0]), point[1]]),
      lineStyle: { width: 1, color: "#8aa0b8" },
      areaStyle: { color: "transparent" },
      z: 1,
    });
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
  if (show("mid")) {
    series.push(stepSeries("区间中点", props.target.mid, mainGrid, "#9aa6b5", true));
  }
  if (show("effr")) {
    const linePoints = monthly && props.effr.filter((point) => point[0] >= props.from && point[0] <= props.to && point[1] !== null).length < 2
      ? []
      : props.effr;
    series.push({
      name: monthly ? "联邦基金有效利率 · 月均" : "联邦基金有效利率 · 日度",
      type: "line",
      xAxisIndex: mainGrid,
      yAxisIndex: mainGrid,
      showSymbol: monthly && linePoints.length < 36,
      symbolSize: 6,
      sampling: monthly ? undefined : "minmax",
      smooth: false,
      connectNulls: false,
      data: linePoints.map((point) => [utcNoon(point[0]), point[1]]),
      lineStyle: { width: monthly ? 1.8 : 1.3, color: NAVY },
      itemStyle: { color: NAVY },
      z: 3,
    });
  }
  for (const indicator of props.indicators.filter((item) => item.axis !== "sub")) {
    const yIndex = indicator.axis === "right" ? rightAxis : mainGrid;
    series.push({
      name: indicator.name,
      type: indicator.chart === "bar" ? "bar" : "line",
      xAxisIndex: mainGrid,
      yAxisIndex: yIndex,
      data: indicator.points.filter((point) => point[0] >= props.fullFrom && point[0] <= props.fullTo).map((point) => [utcNoon(point[0]), point[1]]),
      showSymbol: false,
      smooth: false,
      connectNulls: false,
      lineStyle: { width: 1.2, color: "#0f6f8c" },
      itemStyle: { color: "#0f6f8c" },
    });
  }
  const clusters = clusterByPixel(props.events, props.from, props.to, Math.max(width - 140, 240));
  series.push({
    name: "政策事件",
    type: "scatter",
    xAxisIndex: monthly ? eventGrid : mainGrid,
    yAxisIndex: monthly ? eventGrid : mainGrid,
    z: 5,
    data: clusters.flatMap((cluster) => {
      const y = monthly ? 0.55 : markerY(cluster.anchor, dailyMap, props.target);
      if (y === null) return [];
      return [{
      value: [utcNoon(cluster.anchor), y],
      cluster: cluster.items,
      symbol: cluster.items.length > 1 ? "roundRect" : symbolOf(cluster.items[0]),
      symbolRotate: cluster.items.length === 1 && cluster.items[0].direction === "cut" ? 180 : 0,
      symbolSize: cluster.items.length > 1 ? 16 : 11,
      itemStyle: styleOf(cluster),
      label: {
        show: true,
        formatter: cluster.items.length > 1 ? String(cluster.items.length) : cluster.items[0].tagLabel,
        fontSize: 10,
        color: "#1c2430",
        position: "top",
      },
    }];
    }),
  });
  const gridsForLine = [eventGrid, mainGrid, ...(props.showChairs ? [chairGrid] : [])];
  if (props.selectedDate) {
    for (const grid of gridsForLine) {
      series.push(mark(grid, props.selectedDate));
    }
  }
  if (props.showChairs) series.push(chairSeries(props.chairs, props.fullTo, chairGrid));

  const subs = props.indicators.filter((item) => item.axis === "sub");
  subs.forEach((indicator, index) => {
    const collapsed = props.collapsed.includes(indicator.id);
    const height = collapsed ? 18 : 120;
    const gridIndex = grids.length;
    grids.push({ left: padLeft, right: padRight, top, height });
    xAxes.push(axis(gridIndex, false, spanDays));
    yAxes.push({
      type: "value",
      gridIndex,
      scale: true,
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
      data: collapsed ? [] : indicator.points.filter((point) => point[0] >= props.fullFrom && point[0] <= props.fullTo).map((point) => [utcNoon(point[0]), point[1]]),
      showSymbol: false,
      sampling: "minmax",
      smooth: false,
      connectNulls: false,
      barMaxWidth: 8,
      lineStyle: { width: 1.3, color: index % 2 ? "#0f6f8c" : NAVY },
      itemStyle: indicator.chart === "bar" ? { color: barColor } : { color: index % 2 ? "#0f6f8c" : NAVY },
      markLine: indicator.zeroLine ? { silent: true, symbol: "none", data: [{ yAxis: 0 }], lineStyle: { color: "#98a2b3" } } : undefined,
    });
    if (props.selectedDate) series.push(mark(gridIndex, props.selectedDate));
    top += height + 16;
  });

  return {
    animation: false,
    legend: { type: "scroll", top: 0, left: padLeft, right: narrow ? 8 : 80, textStyle: { fontSize: 11 } },
    axisPointer: { link: [{ xAxisIndex: "all" }] },
    tooltip: { trigger: "axis", confine: true, formatter: (params) => tooltip(params, props) },
    grid: grids,
    xAxis: xAxes,
    yAxis: yAxes,
    dataZoom: [
      {
        type: "inside",
        xAxisIndex: xAxes.map((_, index) => index),
        filterMode: "none",
        disabled: props.measuring,
        startValue: utcNoon(props.from),
        endValue: utcNoon(props.to),
      },
      {
        type: "slider",
        xAxisIndex: xAxes.map((_, index) => index),
        filterMode: "none",
        startValue: utcNoon(props.from),
        endValue: utcNoon(props.to),
        height: 22,
        bottom: 4,
        fillerColor: "rgba(22,58,95,0.15)",
        borderColor: "#d5dbe3",
      },
    ],
    series,
  };
}

function axis(gridIndex: number, showLabel: boolean, spanDays: number): echarts.XAXisComponentOption {
  return {
    type: "time",
    gridIndex,
    min: undefined,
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

function stepSeries(name: string, points: [string, number][], grid: number, color: string, dashed: boolean): echarts.SeriesOption {
  return {
    name,
    type: "line",
    step: "end",
    xAxisIndex: grid,
    yAxisIndex: grid,
    symbol: "none",
    data: points.map((point) => [utcNoon(point[0]), point[1]]),
    lineStyle: { width: 1.2, type: dashed ? "dashed" : "solid", color },
    z: 2,
  };
}

function mark(grid: number, date: string): echarts.SeriesOption {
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
      label: { show: grid === 1, formatter: date, fontSize: 10 },
      data: [{ xAxis: utcNoon(date) }],
    },
  };
}

function markerY(date: string, dff: Map<string, number | null>, target: TargetPayload): number | null {
  const direct = dff.get(date);
  if (typeof direct === "number") return direct;
  const level = levelOn(date, target);
  if (level) return level.kind === "range" ? (level.lower + level.upper) / 2 : level.lower;
  return null;
}

function symbolOf(point: PlotPoint): string {
  if (point.unscheduled && !point.direction) return "diamond";
  if (point.direction === "hike" || point.direction === "cut") return "triangle";
  if (point.direction === "hold") return "circle";
  return "emptyCircle";
}

function styleOf(cluster: Cluster<PlotPoint>): { color: string; borderColor: string; borderWidth: number } {
  if (cluster.items.length > 1) return { color: "#4b5568", borderColor: "#4b5568", borderWidth: 1 };
  const point = cluster.items[0];
  const color = point.direction === "hike" ? "#b42318" : point.direction === "cut" ? "#0f7a4a" : "#8b93a1";
  const hollow = point.tags.includes("cycle_last") && !point.tags.includes("cycle_first");
  return { color: hollow ? "#ffffff" : color, borderColor: color, borderWidth: 1.5 };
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
      const width = Math.max(end[0] - start[0], 1);
      const name = String(api.value(3));
      const short = name.split(" ").slice(-1)[0];
      const children: unknown[] = [{
        type: "rect",
        shape: { x: start[0], y: start[1] - 8, width, height: 16 },
        style: { fill: Number(api.value(2)) % 2 ? "#d5e2ef" : "#edf2f7" },
      }];
      if (width > 42) {
        children.push({
          type: "text",
          style: { text: width > 80 ? name : short, x: start[0] + 4, y: start[1] - 6, fill: "#1c2430", font: "11px sans-serif" },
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
  const rows = (Array.isArray(params) ? params : [params]) as Array<{ axisValue: number; seriesName?: string }>;
  if (!rows.length || !Number.isFinite(Number(rows[0].axisValue))) return "";
  const date = fromUtcNoon(Number(rows[0].axisValue));
  const lines = [props.rateFreq === "monthly" ? `<strong>${date.slice(0, 4)}年${Number(date.slice(5, 7))}月</strong>` : `<strong>${date}</strong>`];
  if (props.layers.includes("effr")) {
    if (props.rateFreq === "monthly") {
      const month = monthReading(indexPoints(props.effr), date);
      lines.push(month && month.value !== null ? `全月平均 ${formatNumber(month.value, 2)}%` : "该月暂无官方月均");
    } else {
      const daily = props.daily.find((point) => point[0] === date);
      lines.push(daily && daily[1] !== null ? `有效利率 ${formatNumber(daily[1], 2)}%（当日）` : "当日无观测");
    }
  }
  if (props.layers.includes("target") || props.layers.includes("band")) {
    const level = levelOn(date, props.target);
    if (level) {
      const text = Math.abs(level.lower - level.upper) < 1e-9
        ? `${formatNumber(level.lower, 2)}%`
        : `${formatNumber(level.lower, 2)}%–${formatNumber(level.upper, 2)}%`;
      lines.push(`当日已生效目标 ${text}`);
    }
  }
  for (const indicator of props.indicators) {
    if (indicator.axis === "sub" && props.collapsed.includes(indicator.id)) continue;
    const point = indicator.frequency === "monthly" || indicator.frequency === "weekly"
      ? indicator.points.find((item) => item[0].slice(0, 7) === date.slice(0, 7))
      : indicator.points.find((item) => item[0] === date);
    if (!point || point[1] === null) lines.push(`${indicator.name}：该期无观测`);
    else lines.push(`${indicator.name}：${formatNumber(point[1], indicator.precision)} ${indicator.unitLabel || indicator.unit}（${point[0]}）`);
  }
  const hit = props.events.find((event) => event.date === date);
  if (hit) {
    lines.push(hit.title);
    lines.push(`${hit.beforeText} → ${hit.afterText}`);
    if (hit.announcement && hit.announcement !== hit.date) lines.push(`公告 ${hit.announcement}`);
    if (hit.note) lines.push(hit.note);
  }
  return lines.join("<br/>");
}
