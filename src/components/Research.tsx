import { useState } from "react";
import type { Bundle } from "../types";
import type { PolicyCycle } from "../lib/cycles";
import { addMonthsIso, daysBetween } from "../lib/time";
import { cumulative, vintageAt } from "../lib/researchWindow";
import archives from "../lib/vintages.json";
import payroll from "../../public/data/indicators/payems_diff.json";
import unemployment from "../../public/data/indicators/unrate.json";
import core from "../../public/data/indicators/pce_core_yoy.json";

function monthly(rows: (string | number | null)[][]) {
  return new Map(rows.map(([date, value]) => [String(date).slice(0, 7), value]));
}
const metrics = {
  unrate: { label: "失业率（%）", values: monthly(unemployment.points) },
  payems_diff: { label: "新增非农（千人）", values: monthly(payroll.points) },
  pce: { label: "核心 PCE 同比（%）", values: monthly(core.points) },
};
const offsets = [-12, -6, -3, 0, 3, 6, 12];
const horizons = [3, 6, 12];

export default function Research({ bundle, cycles, initialDate }: {
  bundle: Bundle; cycles: PolicyCycle[]; initialDate: string;
}) {
  const [direction, setDirection] = useState("cut");
  const [metric, setMetric] = useState<keyof typeof metrics>("unrate");
  const [date, setDate] = useState(initialDate);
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
            return <td key={n} title={month}>{typeof value === "number" ? value.toFixed(metric === "pce" ? 2 : metric === "unrate" ? 1 : 0) : "—"}</td>;
          })}
          {horizons.map(n => <td key={n}>{cumulative(bundle.events, c.start, n, bundle.meta.as_of) ?? "—"}</td>)}
          <td>{!recession ? "—" : recession.start <= c.start ? "已在衰退期" : daysBetween(c.start, recession.start) + " 天"}</td>
        </tr>;
      })}</tbody>
    </table></div>
    <h3>当时可见的就业数据</h3>
    <label>截止日期 <input type="date" max={bundle.meta.series.SP500?.observation_end || bundle.meta.as_of} value={date} onChange={e => setDate(e.target.value)} /></label>
    <p>点击上表日期可切换。仅使用截止日前已结束的月度或季度版本，可能比当天已公布数据更早。主图仍显示最新修订值。</p>
    <div className="table-scroll"><table><thead><tr><th>指标</th><th>历史版本</th><th>观测月</th><th>当时值</th><th>同月最新值</th><th>修订量</th></tr></thead>
      <tbody>{(["payems_diff", "unrate"] as const).map(id => {
        const v = vintageAt(archives[id], date);
        const now = v && metrics[id].values.get(v.period);
        const month = v && addMonthsIso(v.cutoff, -1).slice(0, 7);
        const version = month && id === "unrate" ? month.slice(0, 4) + " Q" + Number(month.slice(5)) / 3 : month;
        return <tr key={id}><td>{metrics[id].label}</td><td>{version || "无可用版本"}</td><td>{v?.period ?? "—"}</td>
          <td>{v?.value ?? "—"}</td><td>{now ?? "—"}</td>
          <td>{v && typeof now === "number" ? +(now - v.value).toFixed(2) + (id === "unrate" ? " 个百分点" : " 千人") : "—"}</td></tr>;
      })}</tbody></table></div>
    <p>费城联储历史快照 · <a href="https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/employ">非农月版</a>（同版就业总数月差） · <a href="https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/ruc">失业率季版</a>。历史版本单独更新，非农收录至 2026 年 11 月版，失业率至 2026 年第 4 季度版。</p>
  </div>;
}
