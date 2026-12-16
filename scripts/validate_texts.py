"""Check stored meeting texts before they can enter a summary.

Error pages and navigation shells are removed from the document shown to the
app and written under public/data/audit/rejected. A cleaned copy stays in place
when a real minutes body is buried in site chrome.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "public" / "data" / "docs"
MEETINGS = ROOT / "public" / "data" / "meetings.json"
REJECTED = ROOT / "public" / "data" / "audit" / "rejected"
AUDIT = ROOT / "public" / "data" / "audit" / "documents.json"

ERROR_PAGE = re.compile(r"page you were looking for|has been moved or no longer exists", re.I)
NAV_MARK = re.compile(r"Monetary Policy Principles and Practice|Site Map|Skip to main content")
HTML_SHELL = re.compile(r"<\s*(html|body|font)\b", re.I)


def clean_paragraph(paragraph: str) -> list[str]:
    text = re.sub(r"<[^>]+>", " ", paragraph)
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return []
    if ERROR_PAGE.search(text) and NAV_MARK.search(text):
        return []
    start = text.find("Minutes of the Federal Open Market Committee")
    if start > 0:
        text = text[start:]
    end = text.find("Stay Connected")
    if end < 0:
        end = text.find("Website Policies | Privacy")
    if end > 200:
        text = text[:end]
    if is_navigation(text):
        return []
    if "Minutes of the Federal Open Market Committee" in text and len(text) > 1500:
        parts = [item.strip() for item in re.split(r"\s(?=\d+\s+[A-Z])", text)]
        parts = [item for item in parts if len(item) > 80 and not is_navigation(item)]
        if len(parts) >= 2:
            return parts
    return [text]


def is_navigation(text: str) -> bool:
    marks = ["About the Fed", "Monetary Policy", "Supervision", "Payment Systems", "Economic Research", "Data", "Consumers & Communities"]
    hits = sum(1 for mark in marks if mark in text)
    return hits >= 3 and not re.search(r"federal funds rate|participants|inflation", text, re.I)


def assess(paragraphs: list[str] | None) -> tuple[str, list[str]]:
    if not paragraphs or not any(item.strip() for item in paragraphs):
        return "empty", []
    blob = "\n".join(paragraphs)
    if ERROR_PAGE.search(blob) and (NAV_MARK.search(blob) or "Search" in blob):
        return "error_page", []
    cleaned: list[str] = []
    for paragraph in paragraphs:
        cleaned.extend(clean_paragraph(paragraph))
    cleaned = [item for item in cleaned if len(item) > 40]
    if not cleaned:
        return "empty", []
    if HTML_SHELL.search(blob) and not re.search(r"federal funds rate|FOMC", cleaned[0] + blob, re.I):
        return "html", []
    return "ok", cleaned


def main() -> None:
    REJECTED.mkdir(parents=True, exist_ok=True)
    meetings = json.loads(MEETINGS.read_text(encoding="utf-8"))
    by_id = {meeting["id"]: meeting for meeting in meetings}
    report = []
    for path in sorted(DOCS.glob("*.json")):
        document = json.loads(path.read_text(encoding="utf-8"))
        texts = document.get("texts") or {}
        meeting = by_id.get(document.get("id") or path.stem)
        changed = False
        for kind in list(texts):
            status, cleaned = assess(texts.get(kind))
            original = texts.get(kind) or []
            if status != "ok":
                (REJECTED / f"{path.stem}.{kind}.json").write_text(
                    json.dumps({"status": status, "paragraphs": original}, ensure_ascii=False),
                    encoding="utf-8",
                )
                texts.pop(kind, None)
                changed = True
                if meeting and kind == "minutes" and not any(item.get("type") == "minutes" and item.get("url") for item in meeting.get("documents") or []):
                    if meeting["id"] == "2026-12-09":
                        meeting["minutes_status"] = "unpublished"
                report.append({"id": path.stem, "kind": kind, "status": status, "kept": False})
                continue
            if cleaned != original:
                texts[kind] = cleaned
                changed = True
                report.append({"id": path.stem, "kind": kind, "status": "cleaned", "kept": True, "paragraphs": len(cleaned)})
        if meeting and meeting.get("id") == "2026-12-09":
            meeting["minutes_status"] = "unpublished"
            meeting["has_minutes_text"] = False
            meeting["documents"] = [
                item for item in meeting["documents"]
                if not (item.get("type") == "minutes" and not item.get("url"))
            ]
        if changed:
            document["texts"] = texts
            path.write_text(json.dumps(document, ensure_ascii=False), encoding="utf-8")
        if not meeting:
            continue
        statement_ok = assess((json.loads(path.read_text(encoding="utf-8")).get("texts") or {}).get("statement")).__getitem__(0) == "ok" if path.exists() else False
        current = json.loads(path.read_text(encoding="utf-8"))
        fields = current.get("texts") or {}
        meeting["has_statement_text"] = assess(fields.get("statement"))[0] == "ok"
        meeting["has_minutes_text"] = any(assess(fields.get(kind))[0] == "ok" for kind in ("minutes", "historical_minutes", "policy_actions"))
        if meeting["id"] == "2026-12-09":
            meeting["has_minutes_text"] = False
            meeting["minutes_status"] = "unpublished"
        kept_docs = []
        for item in meeting.get("documents") or []:
            if item.get("url"):
                kept_docs.append(item)
                continue
            kind = item.get("type")
            if kind in fields and assess(fields.get(kind))[0] == "ok":
                if item.get("release_date") in {meeting["id"], meeting.get("end"), meeting.get("start")}:
                    item = {**item, "release_date": None}
                kept_docs.append(item)
            else:
                report.append({"id": meeting["id"], "kind": kind, "status": "dropped_empty_link", "kept": False, "title": item.get("title")})
        meeting["documents"] = kept_docs
    MEETINGS.write_text(json.dumps(meetings, ensure_ascii=False), encoding="utf-8")
    AUDIT.parent.mkdir(parents=True, exist_ok=True)
    AUDIT.write_text(json.dumps({"checked_on": "2026-12-16", "items": report}, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"records {len(report)}")


if __name__ == "__main__":
    main()
