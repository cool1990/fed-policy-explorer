import { useState } from "react";
import type { Meeting } from "../types";
import archives from "../lib/vintages.json";
import { vintageAt } from "../lib/researchWindow";
import payroll from "../../public/data/indicators/payems_diff.json";
import unemployment from "../../public/data/indicators/unrate.json";
import core from "../../public/data/indicators/pce_core_yoy.json";
import cpi from "../../public/data/indicators/cpi_core_yoy.json";

function monthly(rows: (string | number | null)[][]) {
  return new Map(rows.map(([date, value]) => [String(date).slice(0, 7), value]));
}
export const metrics = {
  unrate: { label: "失业率（%）", code:"UNRATE", values: monthly(unemployment.points) },
  payems_diff: { label: "新增非农（千人）", code:"PAYEMS", values: monthly(payroll.points) },
  cpi: { label: "核心 CPI 同比（%）", code:"CPILFESL", values: monthly(cpi.points) },
  pce: { label: "核心 PCE 同比（%）", code:"PCEPILFE", values: monthly(core.points) },
};
export function ReleaseTable({ date, before = false, compact = false }: {date:string; before?:boolean; compact?:boolean}) {
  const [compare, setCompare] = useState(false);
  const full = !compact || compare;
  return <>
    {compact && <label style={{display:"block", marginTop:8}}><input type="checkbox" checked={compare} onChange={e=>setCompare(e.target.checked)} /> 对照事后修订值</label>}
    <div className="table-scroll"><table className="release-table">
      <thead><tr><th>指标</th><th>发布日期</th><th>观测月</th><th>当时值</th>{full && <><th>同月最新值</th><th>修订量</th></>}</tr></thead>
      <tbody>{(Object.keys(metrics) as (keyof typeof metrics)[]).map(id => {
        const m = metrics[id];
        const v = vintageAt(archives[id], date, before);
        const now = v && m.values.get(v.period);
        const revised = typeof now === "number" ? +now.toFixed(2) : null;
        return <tr key={id}><td><a href={"https://alfred.stlouisfed.org/series?seid="+m.code} target="_blank" rel="noreferrer">{m.label}</a></td>
          <td>{v?.cutoff ?? "无历史版本"}</td><td>{v?.period ?? "—"}</td>
          <td>{v?.value ?? "—"}</td>{full && <><td>{revised ?? "—"}</td>
          <td>{v?.value != null && revised !== null ? +(revised - v.value).toFixed(2) + (id === "payems_diff" ? " 千人" : " 个百分点") : "—"}</td></>}</tr>;
      })}</tbody>
    </table></div>
    <p className="macro-note">按 ALFRED 公开版本日查询，含修订。新增非农与核心通胀按同版月差和同比计算。缺少历史版本或基期时留空。最新值仅供事后对照。</p>
  </>;
}

export function MeetingReleases({ meeting }: {meeting:Meeting}) {
  const [mode, setMode] = useState("before");
  const before = mode === "before";
  const date = before ? meeting.start : meeting.end;
  return <section className="meeting-releases">
    <h3>会议时点 · 就业与通胀</h3>
    <select aria-label="会议数据截止口径" value={mode} onChange={e=>setMode(e.target.value)}>
      <option value="before">开会前 · 不含 {meeting.start} 当天</option>
      <option value="end">会议结束日 · 含 {meeting.end} 全天</option>
    </select>
    {!before && <p>未核实日内先后，当日发布的数据可能晚于决议。</p>}
    <ReleaseTable date={date} before={before} compact />
  </section>;
}
