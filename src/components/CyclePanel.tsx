import { useMemo, useState } from "react";
import type { PolicyStage } from "../lib/cycles";

interface Props {
  stages: PolicyStage[];
  selectedId: string | null;
  onSelect: (stage: PolicyStage) => void;
  onClose: () => void;
}

const FILTERS: Array<{ id: "all" | PolicyStage["kind"]; label: string }> = [
  { id: "all", label: "全部" },
  { id: "hike", label: "加息" },
  { id: "cut", label: "降息" },
  { id: "hold", label: "维持" },
];

export function CyclePanel({ stages, selectedId, onSelect, onClose }: Props) {
  const [filter, setFilter] = useState<"all" | PolicyStage["kind"]>("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const rows = useMemo(() => {
    const filtered = stages.filter((stage) => filter === "all" || stage.kind === filter);
    return newestFirst ? filtered.slice().reverse() : filtered;
  }, [stages, filter, newestFirst]);
  return (
    <div className="cycle-panel" role="dialog" aria-label="历史周期" data-testid="cycle-panel">
      <div className="cycle-panel-head">
        <strong>历史周期</strong>
        <button type="button" className="cycle-close" onClick={onClose} aria-label="关闭历史周期">×</button>
      </div>
      <div className="cycle-panel-tools">
        <div className="group" role="group" aria-label="周期类型">
          {FILTERS.map((item) => (
            <button key={item.id} type="button" aria-pressed={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>
          ))}
        </div>
        <button type="button" className="cycle-sort" onClick={() => setNewestFirst((value) => !value)}>
          {newestFirst ? "按时间倒序" : "按时间顺序"}
        </button>
      </div>
      <div className="cycle-table-wrap">
        <table className="cycle-table">
          <thead>
            <tr>
              <th>政策阶段</th>
              <th>起止时间</th>
              <th>调整次数</th>
              <th>累计变动</th>
              <th>持续时间</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((stage) => (
              <tr key={stage.id} className={stage.id === selectedId ? "is-selected" : ""} onClick={() => onSelect(stage)}>
                <td>
                  <button type="button" className={`stage-pill stage-${stage.kind}`} onClick={() => onSelect(stage)}>
                    {stage.kind === "hike" ? "加息" : stage.kind === "cut" ? "降息" : "维持"}
                    {stage.id === selectedId ? " ✓" : ""}
                  </button>
                </td>
                <td>{dotDate(stage.start)} – {stage.open ? "进行中" : dotDate(stage.end)}</td>
                <td>{stage.count === null ? "—" : `${stage.count} 次`}</td>
                <td className={stage.kind === "hike" ? "bp-up" : stage.kind === "cut" ? "bp-down" : ""}>{bpText(stage)}</td>
                <td>{stage.days} 天</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function dotDate(iso: string): string {
  return iso.replaceAll("-", ".");
}

function bpText(stage: PolicyStage): string {
  if (stage.totalBp === null) return "幅度不全";
  if (stage.totalBp > 0) return `+${stage.totalBp} bp`;
  return `${stage.totalBp} bp`;
}
