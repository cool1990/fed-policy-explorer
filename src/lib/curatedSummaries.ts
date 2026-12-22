import type { StyledMeetingSummary } from "./styledSummary";
import summaries from "./summaries.json";

export const CURATED_SUMMARIES: ReadonlyMap<string, StyledMeetingSummary> =
  new Map(Object.entries(summaries as unknown as Record<string, StyledMeetingSummary>));
