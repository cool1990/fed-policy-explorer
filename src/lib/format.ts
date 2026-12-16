import type { Level } from "../types";

export function formatNumber(value: number | null | undefined, digits: number): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "暂无数据";
  return value.toLocaleString("zh-CN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatLevel(level: Level | null | undefined): string {
  if (!level) return "暂无数据";
  if (level.kind === "point" || Math.abs(level.lower - level.upper) < 1e-9) {
    return `${formatNumber(level.lower, 2)}%`;
  }
  return `${formatNumber(level.lower, 2)}%–${formatNumber(level.upper, 2)}%`;
}

export function formatBp(delta: number | null | undefined): string {
  if (delta === null || delta === undefined) return "幅度未单列";
  if (Math.abs(delta) < 1e-9) return "0 bp";
  const magnitude = Math.abs(delta);
  const text = Number.isInteger(magnitude) ? String(magnitude) : magnitude.toFixed(1);
  return `${text} bp`;
}

export function decisionText(decision: string | null | undefined, delta: number | null | undefined, status?: string): string {
  return decisionSentence(decision, delta, null, null, status);
}

export function decisionSentence(
  decision: string | null | undefined,
  delta: number | null | undefined,
  before?: Level | null,
  after?: Level | null,
  status?: string,
): string {
  if (decision !== "hike" && decision !== "cut" && decision !== "hold") return decisionLabel(decision, status);
  const afterText = formatLevel(after);
  const beforeText = formatLevel(before);
  if (decision === "hold") {
    if (after) return `维持 ${afterText} 不变`;
    if (before) return `维持 ${beforeText} 不变`;
    return "维持利率不变";
  }
  const verb = decision === "hike" ? "加息" : "降息";
  const unique = delta !== null && delta !== undefined;
  if (unique && after) return `${verb} ${formatBp(delta)} 至 ${afterText}`;
  if (unique) return `${verb} ${formatBp(delta)}`;
  if (before && after) return `${verb}，${beforeText} 至 ${afterText}`;
  return verb;
}

export function decisionLabel(decision: string | null | undefined, status?: string): string {
  if (decision === "hike") return "加息";
  if (decision === "cut") return "降息";
  if (decision === "hold") return "维持";
  if (decision === "cancelled") return "已取消";
  if (status === "unverified") return "未核实";
  return "未核实";
}

export function kindLabel(kind: string): string {
  if (kind === "unscheduled") return "临时会议";
  if (kind === "notation") return "记名投票";
  if (kind === "cancelled") return "已取消";
  if (kind === "framework") return "政策框架";
  return "例会";
}

export function summaryStatusLabel(status: string | undefined, hasSummary: boolean): string {
  const labels: Record<string, string> = {
    complete: "完整中文总结",
    partial: "部分中文总结",
    excerpt: "仅声明摘录",
    source_pending: "已有原文，待总结",
    link_only: "仅官方链接",
    unpublished: "未公开",
    import_pending: "待导入",
    unverified: "待核实",
  };
  if (status && labels[status]) return labels[status];
  return hasSummary ? "完整中文总结" : "待核实";
}

export const DOC_LABEL: Record<string, string> = {
  statement: "政策声明",
  minutes: "会议纪要",
  historical_minutes: "历史纪要",
  policy_actions: "政策行动记录",
  discussion_memorandum: "讨论备忘录",
  transcript: "逐字稿",
  implementation_note: "实施说明",
  press_conference: "记者会",
  agenda: "议程",
  beige_book: "褐皮书",
  greenbook: "绿皮书",
  bluebook: "蓝皮书",
  tealbook: "青绿皮书",
  sep: "经济预测摘要",
  presentation: "演示材料",
  staff_memos: "工作人员备忘录",
  press_release: "新闻稿",
  other: "其他档案",
};

export function docLabel(type: string): string {
  return DOC_LABEL[type] || type;
}
