import { useEffect, useState } from "react";
import type { Bundle } from "../types";
import type { PolicyCycle } from "../lib/cycles";
import { addMonthsIso, daysBetween } from "../lib/time";
import { cumulative } from "../lib/researchWindow";
import { ReleaseTable, metrics } from "./ReleaseTable";
const offsets = [-12, -6, -3, 0, 3, 6, 12];
const horizons = [3, 6, 12];

export default function Research({ bundle, cycles, initialDate }: {
  bundle: Bundle; cycles: PolicyCycle[]; initialDate: string;
}) {
  const [direction, setDirection] = useState("cut");
  const [metric, setMetric] = useState<keyof typeof metrics>("unrate");
  const [date, setDate] = useState(initialDate);
  useEffect(() => setDate(initialDate), [initialDate]);
  const [all, setAll] = useState(false);
  const rows = cycles.filter(c => c.direction === direction).reverse();
  const selected = metrics[metric];
  return <div>
    <h3>以首次调息月为第 0 月</h3>
    <div className="research-tools">
      <select aria-label="周期方向" value={direction} onChange={e => setDirection(e.target.value)}>
        <option value="cut">首次降息</option><option value="hike">首次加息</option>
      </select>
      <select aria-label="比较指标" value={metric} onChange={e => setMetric(e.target.value as keyof typeof metrics)}>
        {Object.entries(metrics).map(([id, m]) => <option key={id} value={id}>{m.label}</option>)}
      </select>
      <label><input type="checkbox" checked={all} onChange={e => setAll(e.target.checked)} />全部周期</label>
    </div>
    <p>相对月份列为最新修订值。净调息含首次动作，按实际日期累计，降息为负。未满窗口或缺数显示 —。</p>
    <div className="table-scroll"><table>
      <thead><tr><th>首次调息</th>{offsets.map(n => <th key={n}>{n > 0 ? "+" : ""}{n} 月</th>)}
        {horizons.map(n => <th key={n}>{n} 月净变动 bp</th>)}<th>距衰退</th></tr></thead>
      <tbody>{rows.slice(0, all ? rows.length : 5).map(c => {
        const recession = bundle.recessions.find(r => r.end >= c.start);
        return <tr key={c.id}><td><button type="button" onClick={() => setDate(c.start)}>{c.start}</button></td>
          {offsets.map(n => {
            const month = addMonthsIso(c.start, n).slice(0, 7);
            const value = selected.values.get(month);
            return <td key={n} title={month}>{typeof value === "number" ? value.toFixed(metric === "pce" || metric === "cpi" ? 2 : metric === "unrate" ? 1 : 0) : "—"}</td>;
          })}
          {horizons.map(n => <td key={n}>{cumulative(bundle.events, c.start, n, bundle.meta.as_of) ?? "—"}</td>)}
          <td>{!recession ? "—" : recession.start <= c.start ? "已在衰退期" : daysBetween(c.start, recession.start) + " 天"}</td>
        </tr>;
      })}</tbody>
    </table></div>
    <h3>就业与通胀 · 历史版本</h3>
    <label>截止日期 <input type="date" max={bundle.meta.series.SP500?.observation_end || bundle.meta.as_of} value={date} onChange={e => setDate(e.target.value)} /></label>
    <p>点击上表日期可切换。此处包含截止日期全天，查阅开会前数据请打开对应会议详情。主图仍显示最新修订值。</p>
    <ReleaseTable date={date} />
  </div>;
}
