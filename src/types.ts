export type EventMode = "turns" | "actions" | "meetings" | "off" | "both";
export type RateFreq = "monthly" | "daily";
export type DocTab = "summary" | "statement" | "minutes" | "other";
export type MetricAxis = "sub" | "main" | "right";

export interface SeriesMeta {
  id: string;
  name: string;
  source: string;
  source_url: string;
  frequency: string;
  units: string;
  seasonal_adjustment: string;
  fetched_at: string;
  observation_start: string | null;
  observation_end: string | null;
  observations: number;
  revision_note: string;
  status?: string;
  last_attempt_at?: string | null;
  last_success_at?: string | null;
  last_change_at?: string | null;
  status_note?: string;
}

export interface Meta {
  generated_at: string;
  as_of: string;
  stale: boolean;
  notes: string[];
  latest: Record<string, { date: string; value: number } | null>;
  series: Record<string, SeriesMeta>;
  coverage: {
    meeting_count: number;
    event_count: number;
    matched_actions: number;
    unmatched_actions: number;
    statement_text: number;
    minutes_text: number;
    summaries: number;
    summary_complete?: number;
    summary_partial?: number;
    summary_excerpt?: number;
    summary_source_pending?: number;
    dff_start: string;
    dff_end: string;
    missing_years: number[];
    notes: string[];
  };
  method: string;
}

export interface CycleTag {
  id: string;
  label: string;
}

export interface Level {
  kind: "point" | "range";
  lower: number;
  upper: number;
}

export interface PolicyEvent {
  id: string;
  date: string;
  date_basis: string;
  effective_date: string | null;
  announcement_date: string | null;
  direction: "hike" | "cut" | "hold" | null;
  delta_bp: number | null;
  meeting_id: string | null;
  cycle_tags: CycleTag[];
  credibility: string;
  source: string;
  source_url: string;
  before: Level | null;
  after: Level | null;
  note: string;
  unscheduled: boolean;
  kind: "action" | "hold";
}

export interface MeetingDoc {
  type: string;
  title: string;
  url: string;
  release_date: string | null;
  source: string;
}

export interface Meeting {
  id: string;
  start: string;
  end: string;
  kind: string;
  year: number;
  title: string;
  announcement_date: string | null;
  effective_date?: string | null;
  decision: string | null;
  decision_status: string;
  delta_bp?: number | null;
  before?: Level | null;
  after?: Level | null;
  cycle_tags: CycleTag[];
  event_id?: string;
  credibility?: string;
  minutes_note?: string | null;
  minutes_status?: string | null;
  dissent?: string | null;
  source_url: string;
  has_summary: boolean;
  has_statement_text: boolean;
  has_minutes_text: boolean;
  summary_status?: string;
  summary_label?: string;
  documents: MeetingDoc[];
}

export interface IndicatorConfig {
  id: string;
  name: string;
  series: string;
  unit: string;
  frequency: string;
  transform: string;
  precision: number;
  chart: "line" | "bar";
  seasonal: string;
  description: string;
  zeroLine?: boolean;
  available?: boolean;
  unavailable_reason?: string;
}

export interface IndicatorSeries extends IndicatorConfig {
  points: [string, number | null][];
}

export interface Citation {
  doc: string;
  quote: string;
  paragraph?: number | null;
  status?: string;
}

export interface SummarySection {
  heading: string;
  kind: "official" | "interpretation";
  text: string;
  citations?: Citation[];
}

export interface MeetingDocument {
  id: string;
  summary?: { meeting_id: string; sections: SummarySection[] } | null;
  texts: Record<string, string[]>;
}

export interface Chair {
  name: string;
  start: string;
  end: string | null;
  official_term: string;
  source_url: string;
  note: string;
}

export interface Recession {
  start: string;
  end: string;
}

export interface TargetPayload {
  reconstructed: [string, number][];
  official_point: [string, number][];
  lower: [string, number][];
  upper: [string, number][];
  mid: [string, number][];
}

export interface Bundle {
  meta: Meta;
  dff: [string, number | null][];
  target: TargetPayload;
  recessions: Recession[];
  events: PolicyEvent[];
  meetings: Meeting[];
  chairs: Chair[];
  catalog: IndicatorConfig[];
}

export interface FedFundsFile {
  id: string;
  frequency: string;
  unit: string;
  source?: string;
  source_url?: string;
  observation_start: string | null;
  observation_end: string | null;
  pending_month?: string | null;
  status?: string;
  note?: string;
  points: [string, number | null][];
}

export interface ViewState {
  from: string;
  to: string;
  events: string;
  layers: string[];
  metrics: string[];
  collapsed: string[];
  meeting: string | null;
  event: string | null;
  rateFreq: RateFreq;
  tab: DocTab;
  chairs: boolean;
  yZero: boolean;
}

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
  layer: "turn" | "meeting" | "action";
}
