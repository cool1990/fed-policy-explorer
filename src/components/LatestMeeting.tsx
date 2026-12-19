import { useMemo, useState } from "react";
import { blackoutStart, daysUntil, latestBrief, monthDayLabel, monthDayRange, nextCalendarMeeting, type ChairTerm, type FomcCalendar } from "../lib/latestMeeting";
import { statementChangeNotes, statementParagraphs } from "../lib/statementDiff";
import type { Meeting, MeetingDocument } from "../types";
import { StatementDiff } from "./StatementDiff";

interface Props {
  meetings: Meeting[];
  chairs: ChairTerm[];
  calendar: FomcCalendar | null;
  currentDocument: MeetingDocument | null;
  previousDocument: MeetingDocument | null;
  onOpenMeeting: (id: string) => void;
}

export function LatestMeeting({ meetings, chairs, calendar, currentDocument, previousDocument, onOpenMeeting }: Props) {
  const [openDiff, setOpenDiff] = useState(false);
  const [showChanges, setShowChanges] = useState(true);
  const brief = useMemo(() => latestBrief(meetings, chairs), [meetings, chairs]);
  const today = localToday();
  const next = nextCalendarMeeting(calendar, today);
  const currentParagraphs = statementParagraphs(currentDocument);
  const previousParagraphs = statementParagraphs(previousDocument);
  const notes = brief ? statementChangeNotes(brief.previous, brief.meeting, previousParagraphs, currentParagraphs) : [];
  if (!brief) return null;
  const blackout = next ? blackoutStart(next.start) : "";
  const remain = next ? daysUntil(today, next.start) : null;
  return (
    <section className="latest-meeting" data-testid="latest-meeting">
      <div className="latest-cards">
        <article>
          <span>最新决议 · {monthDayLabel(brief.meeting.end)}</span>
          <strong>{brief.decision}</strong>
          <small>联邦基金利率 {brief.range}{brief.chair ? ` · ${brief.chair}主持` : ""}</small>
        </article>
        <article>
          <span>投票</span>
          <strong>{brief.vote}</strong>
          <small>{brief.previousVote || "上次表决待核实"}</small>
        </article>
        <article>
          <span>异议</span>
          <strong>{brief.dissent}</strong>
          <small>{brief.dissentDetail}</small>
        </article>
        <article>
          <span>下次议息</span>
          <strong>{next ? monthDayRange(next.start, next.end) : "日历待更新"}</strong>
          <small>
            {next && remain !== null ? `还有 ${remain} 天` : "暂无已公布日期"}
            {blackout ? ` · ${monthDayLabel(blackout)}起静默` : ""}
          </small>
        </article>
      </div>
      <div className="statement-changes" data-testid="statement-changes">
        <div className="statement-changes-head">
          <strong>声明改了什么</strong>
          <button type="button" className="text-link" onClick={() => setOpenDiff((value) => !value)}>
            {openDiff ? "收起逐句对比" : "看逐句对比 →"}
          </button>
        </div>
        {notes.length ? (
          <ul>
            {notes.map((note) => <li key={note}>{note}</li>)}
          </ul>
        ) : (
          <p>上次声明或本次声明尚未导入，暂不能列出改动。</p>
        )}
        {brief.previous ? (
          <p className="macro-note">
            对比 {brief.previous.end} 与 {brief.meeting.end} 的声明。
            <button type="button" className="text-link" onClick={() => onOpenMeeting(brief.meeting.id)}>打开本次会议</button>
          </p>
        ) : null}
        {openDiff && brief.previous ? (
          <div>
            <button type="button" onClick={() => setShowChanges((value) => !value)}>{showChanges ? "隐藏变化" : "显示变化"}</button>
            <StatementDiff
              previousLabel={brief.previous.end}
              currentLabel={brief.meeting.end}
              previousParagraphs={previousParagraphs}
              currentParagraphs={currentParagraphs}
              showChanges={showChanges}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function localToday(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}
