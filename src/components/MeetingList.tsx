import { useMemo, useState } from "react";
import type { Meeting } from "../types";
import { decisionSentence, formatLevel, kindLabel, summaryStatusLabel } from "../lib/format";

interface Props {
  meetings: Meeting[];
  from: string;
  to: string;
  selected: string | null;
  onOpen: (id: string) => void;
}

export function MeetingList(props: Props) {
  const [year, setYear] = useState("all");
  const [decision, setDecision] = useState("all");
  const [material, setMaterial] = useState("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(true);
  const years = useMemo(() => Array.from(new Set(props.meetings.map((item) => item.year))).sort((a, b) => b - a), [props.meetings]);
  const rows = props.meetings.filter((meeting) => {
    if (meeting.end < props.from || meeting.start > props.to) return false;
    if (year !== "all" && String(meeting.year) !== year) return false;
    if (decision === "unscheduled" && meeting.kind !== "unscheduled") return false;
    if (decision === "notation" && meeting.kind !== "notation") return false;
    if (decision === "unverified" && meeting.decision_status !== "unverified") return false;
    if (["hike", "cut", "hold"].includes(decision) && meeting.decision !== decision) return false;
    if (material === "complete" && meeting.summary_status !== "complete") return false;
    if (material === "minutes" && !meeting.has_minutes_text && !meeting.minutes_note) return false;
    if (material === "link" && meeting.summary_status !== "link_only") return false;
    if (material === "excerpt" && meeting.summary_status !== "excerpt") return false;
    if (query && !`${meeting.start} ${meeting.end} ${meeting.title}`.toLowerCase().includes(query.trim().toLowerCase())) return false;
    return true;
  });
  return (
    <section className="meeting-list" data-testid="meeting-list">
      <button type="button" className="section-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        会议列表 · 当前视窗 {rows.length} 场
      </button>
      {open && (
        <>
          <div className="filters">
            <label>年份
              <select value={year} onChange={(event) => setYear(event.target.value)} aria-label="按年份筛选">
                <option value="all">全部</option>
                {years.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>决策
              <select value={decision} onChange={(event) => setDecision(event.target.value)} aria-label="按决策类型筛选">
                <option value="all">全部</option>
                <option value="hike">加息</option>
                <option value="cut">降息</option>
                <option value="hold">维持</option>
                <option value="unverified">未核实</option>
                <option value="unscheduled">临时会议</option>
                <option value="notation">记名投票</option>
              </select>
            </label>
            <label>资料
              <select value={material} onChange={(event) => setMaterial(event.target.value)} aria-label="按资料完整度筛选">
                <option value="all">全部</option>
                <option value="complete">有完整总结</option>
                <option value="minutes">有纪要</option>
                <option value="excerpt">仅声明摘录</option>
                <option value="link">仅官方链接</option>
              </select>
            </label>
            <label>搜索
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="日期或标题" aria-label="搜索会议" />
            </label>
            {(query || year !== "all" || decision !== "all" || material !== "all") && (
              <button type="button" onClick={() => { setQuery(""); setYear("all"); setDecision("all"); setMaterial("all"); }}>清除筛选</button>
            )}
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>结束日</th><th>类型</th><th>决策</th><th>前后目标</th><th>周期</th><th>资料</th></tr>
              </thead>
              <tbody>
                {rows.map((meeting) => (
                  <tr key={meeting.id} className={meeting.id === props.selected ? "is-selected" : ""}>
                    <td>
                      <button type="button" data-testid="meeting-row" data-meeting={meeting.id} onClick={() => props.onOpen(meeting.id)}>
                        {meeting.end}
                      </button>
                    </td>
                    <td>{kindLabel(meeting.kind)}</td>
                    <td>{decisionSentence(meeting.decision, meeting.delta_bp, meeting.before, meeting.after, meeting.decision_status)}</td>
                    <td className="num">{formatLevel(meeting.before)} → {formatLevel(meeting.after)}</td>
                    <td>{meeting.cycle_tags.map((tag) => tag.label).join(" ")}</td>
                    <td>{summaryStatusLabel(meeting.summary_status, meeting.has_summary)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!rows.length && <p>这个范围内没有会议。</p>}
          </div>
        </>
      )}
    </section>
  );
}
