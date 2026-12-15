import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import type { Chair, IndicatorSeries, Recession, TargetPayload } from "../types";
import { fromUtcNoon, utcNoon } from "../lib/time";
import { formatBp, formatNumber } from "../lib/format";
import { clusterByPixel, type Cluster } from "../lib/cluster";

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
}

interface Props {
  dff: [string, number | null][];
  target: TargetPayload;
  recessions: Recession[];
  chairs: Chair[];
  events: PlotPoint[];
  indicators: IndicatorSeries[];
  collapsed: string[];
  from: string;
  to: string;
  fullFrom: string;
  fullTo: string;
  layers: string[];
  selectedDate: string | null;
  onRange: (from: string, to: string) => void;
  onPick: (point: PlotPoint) => void;
  onCluster: (points: PlotPoint[]) => void;
  onToggleCollapse: (id: string) => void;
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
    const onZoom = () => {
      if (suppress.current) return;
      const option = instance.getOption() as { dataZoom?: Array<{ startValue?: number; endValue?: number }> };
      const zoom = option.dataZoom?.[0];
      if (!zoom || zoom.startValue === undefined || zoom.endValue === undefined) return;
      const from = fromUtcNoon(Number(zoom.startValue));
      const to = fromUtcNoon(Number(zoom.endValue));
      if (from !== propsRef.current.from || to !== propsRef.current.to) {
        propsRef.current.onRange(from, to);
      }
    };
    instance.on("datazoom", onZoom);
    instance.on("click", (params) => {
      const data = params.data as { cluster?: PlotPoint[] } | undefined;
      const cluster = data?.cluster;
      if (!cluster?.length) return;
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
    const observer = new ResizeObserver(() => instance.resize());
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      instance.dispose();
      chart.current = null;
    };
  }, []);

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

  const height = 460 + props.indicators.reduce((sum, item) => sum + (props.collapsed.includes(item.id) ? 36 : 168), 0);
  return (
    <div className="chart-wrap">
      <div ref={host} className="chart-host" style={{ height }} data-testid="rate-chart" />
      <div className="chart-caption">
        1982-09-27 以前只有有效利率，没有连续目标利率。1994-02-04 以前的目标用虚线，来自历史重建。末次为事后确认，拖动视窗不会改写标签。
        {props.indicators.length > 0 && (
          <span> 月度数据可能包含事后修订，不能代表会议当日已知信息。</span>
        )}
      </div>
      <div className="collapse-row">
        {props.indicators.map((item) => (
          <button key={item.id} type="button" onClick={() => props.onToggleCollapse(item.id)}>
            {props.collapsed.includes(item.id) ? "展开" : "折叠"}
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}

function buildOption(props: Props, width: number): echarts.EChartsOption {
  const show = (layer: string) => props.layers.includes(layer);
  const grids: echarts.GridComponentOption[] = [];
  const xAxes: echarts.XAXisComponentOption[] = [];
  const yAxes: echarts.YAXisComponentOption[] = [];
  const series: echarts.SeriesOption[] = [];
  let top = 28;
  const mainHeight = 360;
  grids.push({ left: 64, right: 24, top, height: mainHeight });
  xAxes.push(axis(0, false));
  yAxes.push({
    type: "value",
    gridIndex: 0,
    scale: true,
    axisLabel: { formatter: (value: number) => value.toFixed(2), fontFamily: "ui-monospace, monospace" },
    splitLine: { lineStyle: { color: "#e6e9ee" } },
  });
  top += mainHeight + 8;
  grids.push({ left: 64, right: 24, top, height: 22 });
  xAxes.push(axis(1, false));
  yAxes.push({ type: "value", gridIndex: 1, min: 0, max: 1, show: false });
  top += 30;

  const dffMap = new Map(props.dff.map((point) => [point[0], point[1]]));
  if (show("recession")) {
    series.push({
      name: "衰退",
      type: "line",
      xAxisIndex: 0,
      yAxisIndex: 0,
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
  if (show("band") && props.target.lower.length) {
    series.push({
      name: "区间下限",
      type: "line",
      step: "end",
      stack: "band",
      xAxisIndex: 0,
      yAxisIndex: 0,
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
      xAxisIndex: 0,
      yAxisIndex: 0,
      symbol: "none",
      data: props.target.lower.map((point, index) => [utcNoon(point[0]), props.target.upper[index][1] - point[1]]),
      lineStyle: { width: 1, color: "#8aa0b8" },
      areaStyle: { color: "rgba(22, 58, 95, 0.16)" },
      z: 1,
    });
  }
  if (show("target")) {
    series.push(stepLine("重建目标", props.target.reconstructed, true));
    series.push(stepLine("目标利率", props.target.official_point, false));
  }
  if (show("mid")) {
    series.push({
      name: "区间中点",
      type: "line",
      step: "end",
      xAxisIndex: 0,
      yAxisIndex: 0,
      symbol: "none",
      data: props.target.mid.map((point) => [utcNoon(point[0]), point[1]]),
      lineStyle: { type: "dotted", width: 1, color: "#9aa6b5" },
    });
  }
  if (show("effr")) {
    series.push({
      name: "有效利率",
      type: "line",
      xAxisIndex: 0,
      yAxisIndex: 0,
      showSymbol: false,
      sampling: "minmax",
      smooth: false,
      connectNulls: false,
      data: props.dff.map((point) => [utcNoon(point[0]), point[1]]),
      lineStyle: { width: 1.4, color: NAVY },
      z: 3,
    });
  }
  const clusters = clusterByPixel(props.events, props.from, props.to, Math.max(width - 90, 240));
  series.push({
    name: "政策事件",
    type: "scatter",
    xAxisIndex: 0,
    yAxisIndex: 0,
    z: 5,
    data: clusters.map((cluster) => ({
      value: [utcNoon(cluster.anchor), markerY(cluster.anchor, dffMap, props.target)],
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
    })),
  });
  if (props.selectedDate) {
    series.push({
      name: "选中",
      type: "line",
      xAxisIndex: 0,
      yAxisIndex: 0,
      data: [],
      markLine: {
        silent: true,
        symbol: "none",
        lineStyle: { color: "#9a3412", width: 1 },
        label: { formatter: props.selectedDate, fontSize: 10 },
        data: [{ xAxis: utcNoon(props.selectedDate) }],
      },
    });
  }
  series.push(chairSeries(props.chairs, props.fullTo));

  props.indicators.forEach((indicator, index) => {
    const collapsed = props.collapsed.includes(indicator.id);
    const height = collapsed ? 22 : 132;
    const gridIndex = grids.length;
    grids.push({ left: 64, right: 24, top, height });
    xAxes.push(axis(gridIndex, index === props.indicators.length - 1));
    yAxes.push({
      type: "value",
      gridIndex,
      scale: true,
      show: !collapsed,
      axisLabel: { fontSize: 10, fontFamily: "ui-monospace, monospace" },
      splitLine: { lineStyle: { color: "#eef1f4" } },
    });
    const points = indicator.points
      .filter((point) => point[0] >= props.fullFrom && point[0] <= props.fullTo)
      .map((point) => [utcNoon(point[0]), point[1]]);
    series.push({
      name: indicator.name,
      type: indicator.chart === "bar" ? "bar" : "line",
      xAxisIndex: gridIndex,
      yAxisIndex: gridIndex,
      data: collapsed ? [] : points,
      showSymbol: false,
      sampling: "minmax",
      smooth: false,
      connectNulls: false,
      barMaxWidth: 8,
      lineStyle: { width: 1.3, color: index % 2 ? "#0f6f8c" : NAVY },
      itemStyle: indicator.chart === "bar"
        ? { color: barColor }
        : { color: index % 2 ? "#0f6f8c" : NAVY },
      markLine: indicator.zeroLine
        ? { silent: true, symbol: "none", data: [{ yAxis: 0 }], lineStyle: { color: "#98a2b3" } }
        : undefined,
    });
    top += height + 18;
  });

  const axisIndexes = xAxes.map((_, index) => index);
  return {
    animation: false,
    axisPointer: { link: [{ xAxisIndex: "all" }], label: { formatter: (params) => fromUtcNoon(Number(params.value)) } },
    tooltip: {
      trigger: "axis",
      confine: true,
      formatter: (params) => tooltip(params, props),
    },
    grid: grids,
    xAxis: xAxes,
    yAxis: yAxes,
    dataZoom: [
      {
        type: "inside",
        xAxisIndex: axisIndexes,
        filterMode: "filter",
        startValue: utcNoon(props.from),
        endValue: utcNoon(props.to),
      },
      {
        type: "slider",
        xAxisIndex: axisIndexes,
        filterMode: "filter",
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

function axis(gridIndex: number, showLabel: boolean): echarts.XAXisComponentOption {
  return {
    type: "time",
    gridIndex,
    axisLabel: { show: showLabel, hideOverlap: true, formatter: (value: number) => fromUtcNoon(value).slice(0, 7) },
    axisPointer: { label: { formatter: (params) => fromUtcNoon(Number(params.value)) } },
    splitLine: { show: false },
  };
}

function stepLine(name: string, points: [string, number][], dashed: boolean): echarts.SeriesOption {
  return {
    name,
    type: "line",
    step: "end",
    xAxisIndex: 0,
    yAxisIndex: 0,
    symbol: "none",
    data: points.map((point) => [utcNoon(point[0]), point[1]]),
    lineStyle: { width: 1.2, type: dashed ? "dashed" : "solid", color: dashed ? "#5c6b80" : "#24598a" },
    z: 2,
  };
}

function markerY(date: string, dff: Map<string, number | null>, target: TargetPayload): number {
  const direct = dff.get(date);
  if (typeof direct === "number") return direct;
  const upper = [...target.upper].reverse().find((point) => point[0] <= date);
  if (upper) return upper[1];
  const point = [...target.official_point, ...target.reconstructed].reverse().find((item) => item[0] <= date);
  return point ? point[1] : 0;
}

function symbolOf(point: PlotPoint): string {
  if (point.unscheduled && !point.direction) return "diamond";
  if (point.direction === "hike") return "triangle";
  if (point.direction === "cut") return "triangle";
  if (point.direction === "hold") return "circle";
  return "emptyCircle";
}

function styleOf(cluster: Cluster<PlotPoint>): { color: string; borderColor: string; borderWidth: number } {
  if (cluster.items.length > 1) return { color: "#4b5568", borderColor: "#4b5568", borderWidth: 1 };
  const point = cluster.items[0];
  const color = point.direction === "hike" ? "#b42318" : point.direction === "cut" ? "#0f7a4a" : "#8b93a1";
  const hollow = point.tags.includes("cycle_last") && !point.tags.includes("cycle_first");
  return {
    color: hollow ? "#ffffff" : color,
    borderColor: color,
    borderWidth: 1.5,
  };
}

function chairSeries(chairs: Chair[], asOf: string): echarts.SeriesOption {
  const visual = chairs.map((chair, index) => {
    const next = chairs[index + 1];
    let end = chair.end || asOf;
    if (next && end >= next.start) {
      end = fromUtcNoon(utcNoon(next.start) - 86400000);
    }
    return { ...chair, visualEnd: end };
  }).filter((chair) => chair.visualEnd >= chair.start);
  return {
    name: "主席",
    type: "custom",
    xAxisIndex: 1,
    yAxisIndex: 1,
    renderItem: (_params, api) => {
      const start = api.coord([api.value(0), 0]);
      const end = api.coord([api.value(1), 0]);
      const width = Math.max(end[0] - start[0], 1);
      return {
        type: "rect",
        shape: { x: start[0], y: start[1] - 7, width, height: 14 },
        style: { fill: Number(api.value(2)) % 2 ? "#d5e2ef" : "#edf2f7" },
      };
    },
    data: visual.map((chair, index) => [utcNoon(chair.start), utcNoon(chair.visualEnd), index, chair.name, chair.official_term]),
    tooltip: {
      trigger: "item",
      formatter: (params) => {
        const value = (params as { value: unknown[] }).value;
        return `${value[3]}<br/>${value[4]}<br/>口径：理事会主席任期`;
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
  const rows = (Array.isArray(params) ? params : [params]) as Array<{ axisValue: number; seriesName: string; value: unknown }>;
  if (!rows.length) return "";
  const date = fromUtcNoon(Number(rows[0].axisValue));
  const lines = [`<strong>${date}</strong>`];
  const dff = props.dff.find((point) => point[0] === date);
  if (props.layers.includes("effr")) {
    lines.push(`有效利率：${dff && dff[1] !== null ? `${formatNumber(dff[1], 2)}%（当日）` : "当日无观测"}`);
  }
  for (const indicator of props.indicators) {
    if (props.collapsed.includes(indicator.id)) continue;
    const point = indicator.frequency === "monthly"
      ? indicator.points.find((item) => item[0].slice(0, 7) === date.slice(0, 7))
      : indicator.points.find((item) => item[0] === date);
    if (!point || point[1] === null) {
      lines.push(`${indicator.name}：该期无观测`);
    } else {
      lines.push(`${indicator.name}：${formatNumber(point[1], indicator.precision)} ${indicator.unit}（${point[0]}，${indicator.frequency === "monthly" ? "月度" : indicator.frequency === "weekly" ? "周度" : "日度"}）`);
    }
  }
  const hit = props.events.find((event) => event.date === date);
  if (hit) {
    lines.push(`${hit.title} ${formatBp(hit.delta)}`);
    lines.push(`${hit.beforeText} → ${hit.afterText}`);
    if (hit.note) lines.push(hit.note);
  }
  return lines.join("<br/>");
}
