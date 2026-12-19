import { alignParagraphs, diffWords, type DiffPart } from "../lib/statementDiff";

interface Props {
  previousLabel: string;
  currentLabel: string;
  previousParagraphs: string[];
  currentParagraphs: string[];
  showChanges: boolean;
}

export function StatementDiff({ previousLabel, currentLabel, previousParagraphs, currentParagraphs, showChanges }: Props) {
  const rows = alignParagraphs(previousParagraphs, currentParagraphs);
  return (
    <div className="statement-diff" data-testid="statement-diff">
      <p className="diff-legend">
        <span className="diff-base">{previousLabel}</span>
        <span>→</span>
        <span className="diff-compare">{currentLabel}</span>
      </p>
      {rows.map((row, index) => (
        <p key={`${index}-${row.previous.slice(0, 24)}-${row.current.slice(0, 24)}`}>
          {showChanges ? renderDiff(diffWords(row.previous, row.current)) : (row.current || row.previous)}
        </p>
      ))}
    </div>
  );
}

function renderDiff(parts: DiffPart[]) {
  return parts.map((part, index) => {
    const previous = parts[index - 1];
    const gap = previous && previous.kind !== "same" && part.kind !== "same" && previous.kind !== part.kind && !/\s$/.test(previous.text) && !/^\s/.test(part.text);
    if (part.kind === "removed") return <span key={index}>{gap ? " " : ""}<del>{part.text}</del></span>;
    if (part.kind === "added") return <span key={index}>{gap ? " " : ""}<ins>{part.text}</ins></span>;
    return <span key={index}>{part.text}</span>;
  });
}
