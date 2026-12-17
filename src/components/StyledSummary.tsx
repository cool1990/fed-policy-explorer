import type { ReactNode } from "react";
import type { MeetingDocument } from "../types";
import {
  inSiteParagraphs,
  releaseDayLabel,
  resolveSource,
  sourceCaption,
  type StyledMeetingSummary,
  type TextSource,
} from "../lib/styledSummary";

interface Props {
  summary: StyledMeetingSummary;
  document: MeetingDocument | null;
  onHighlight: (doc: string, paragraph: number | null, quote: string, paragraphEnd?: number | null) => void;
}

export function StyledSummary({ summary, document, onHighlight }: Props) {
  const sources = uniqueSources(summary.reasons.passages.map((passage) => passage.source));
  return (
    <article className="styled-summary" data-testid="styled-summary">
      <h2>会议总结</h2>
      <section className="decision-line" data-testid="summary-decision">
        <span>{summary.decision.label || "利率决议"}</span>
        <strong>{summary.decision.text || "未核实"}</strong>
      </section>
      <section data-testid="summary-reasons" data-expanded={summary.reasons.expanded ? "true" : "false"}>
        <h3>决策理由</h3>
        {summary.reasons.judgment ? <p className="judgment">{summary.reasons.judgment}</p> : null}
        <ReasonBody expanded={summary.reasons.expanded}>
          {summary.reasons.passages.filter((passage) => passage.text).map((passage) => (
            <p key={passage.text} className="reason-copy">{passage.text}</p>
          ))}
          {sources.map((source) => (
            <p key={sourceCaption(source)} className="source-line">
              <span>{sourceCaption(source)}</span>
              <SourceControl source={source} document={document} onHighlight={onHighlight} className="text-link" testId="summary-source">
                查看原文
              </SourceControl>
            </p>
          ))}
          {!summary.reasons.judgment && sources.length === 0 ? <p className="macro-note">暂无已核验的决策理由。</p> : null}
        </ReasonBody>
      </section>
      <section className="split" data-testid="summary-macro">
        <h3>会前宏观数据</h3>
        <p className="macro-note">{summary.macro.subtitle}</p>
        <table className="pre-macro">
          <thead>
            <tr>
              <th>指标 / 统计期</th>
              <th>本次</th>
              <th>上次</th>
              <th>变化</th>
              <th>发布日期</th>
            </tr>
          </thead>
          <tbody>
            {summary.macro.rows.map((row) => (
              <tr key={row.name}>
                <td>
                  <span className="ind-name">{row.name}</span>
                  <span className="ind-period">{row.period}</span>
                </td>
                <td>{row.current}</td>
                <td>{row.previous}</td>
                <td>{row.change}</td>
                <td>
                  {row.releasedOn && row.releaseUrl ? (
                    <a href={row.releaseUrl} target="_blank" rel="noreferrer" title={row.releasedOn}>{releaseDayLabel(row.releasedOn)}</a>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="split" data-testid="summary-dissent">
        <h3>反对意见</h3>
        <Vote summary={summary} document={document} onHighlight={onHighlight} />
      </section>
    </article>
  );
}

function ReasonBody({ expanded, children }: { expanded: boolean; children: ReactNode }) {
  if (expanded) return <div className="reason-body">{children}</div>;
  return (
    <details className="reason-body">
      <summary>展开说明</summary>
      {children}
    </details>
  );
}

function Vote({ summary, document, onHighlight }: Props) {
  const { vote } = summary;
  if (vote.yes === null || vote.no === null) {
    return (
      <p className="vote-missing">
        {vote.note || "未披露"}
        {vote.source && (
          <> <SourceControl source={vote.source} document={document} onHighlight={onHighlight} className="text-link">
            查看原文
          </SourceControl></>
        )}
      </p>
    );
  }
  const tally = (
    <>
      <span className="vote-count"><strong>{vote.yes}</strong> 票赞成</span>
      <span className="vote-rule" aria-hidden="true" />
      <span className="vote-count"><strong>{vote.no}</strong> 票反对</span>
    </>
  );
  const label = `${vote.yes} 票赞成，${vote.no} 票反对，查看正式表决原文`;
  return (
    <>
      {vote.source ? (
        <SourceControl source={vote.source} document={document} onHighlight={onHighlight} className="vote-tally" testId="summary-vote" ariaLabel={label}>
          {tally}
        </SourceControl>
      ) : (
        <p className="vote-tally" data-testid="summary-vote">{tally}</p>
      )}
      {vote.dissents.length > 0 && (
        <ul className="dissent-list">
          {vote.dissents.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong>
              <span>{item.alternative}</span>
              {item.reason ? <p>{item.reason}</p> : null}
              {item.source && (
                <SourceControl source={item.source} document={document} onHighlight={onHighlight} className="text-link">
                  查看原文
                </SourceControl>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function SourceControl({
  source,
  document,
  onHighlight,
  className,
  children,
  testId,
  ariaLabel,
}: {
  source: TextSource;
  document: MeetingDocument | null;
  onHighlight: Props["onHighlight"];
  className: string;
  children: ReactNode;
  testId?: string;
  ariaLabel?: string;
}) {
  const target = resolveSource(source, inSiteParagraphs(document, source.doc));
  if (target.kind === "external") {
    return <a className={className} href={target.url} target="_blank" rel="noreferrer" data-testid={testId} aria-label={ariaLabel}>{children}</a>;
  }
  return (
    <button
      type="button"
      className={className}
      data-testid={testId}
      aria-label={ariaLabel}
      onClick={() => onHighlight(target.doc, target.start, sourceCaption(source), target.end)}
    >
      {children}
    </button>
  );
}

function uniqueSources(sources: Array<TextSource | null>): TextSource[] {
  const seen = new Set<string>();
  const result: TextSource[] = [];
  for (const source of sources) {
    if (!source) continue;
    const range = source.paragraphs ? `${source.paragraphs.start}-${source.paragraphs.end}` : "";
    const key = `${source.doc}:${range}:${source.officialUrl}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(source);
  }
  return result;
}
