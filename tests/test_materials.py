"""Excerpt versus Chinese summary, and the December 2021 hold."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.materials import apply_statement_hold, classify_summary, normalize_kind  # noqa: E402


class MaterialTests(unittest.TestCase):
    def test_excerpt_is_not_a_chinese_summary(self):
        meeting = {"id": "2023-09-20", "documents": [{"url": "https://example.test"}]}
        excerpt = {
            "sections": [
                {
                    "heading": "声明摘录",
                    "kind": "official",
                    "text": "下面是政策声明里的决定句，不是另写的研究评论。",
                }
            ]
        }
        self.assertEqual(classify_summary(excerpt, meeting), "excerpt")
        complete = {
            "sections": [
                {"heading": "决策与原因", "text": "下调目标区间。", "citations": [{"doc": "statement", "quote": "lower"}]},
                {"heading": "增长、通胀与就业", "text": "就业放慢。", "citations": [{"doc": "statement", "quote": "job"}]},
            ]
        }
        self.assertEqual(classify_summary(complete, meeting), "complete")

    def test_december_2021_hold_from_statement_text(self):
        meeting = {"id": "2021-12-15", "end": "2021-12-15", "kind": "scheduled", "decision_status": "unverified", "documents": []}
        paragraphs = [
            "The Committee decided to keep the target range for the federal funds rate at 0 to 1/4 percent."
        ]
        self.assertIsNone(apply_statement_hold(meeting, paragraphs))
        self.assertEqual(meeting["decision"], "hold")
        self.assertEqual(meeting["delta_bp"], 0)
        self.assertEqual(meeting["after"]["upper"], 0.25)

    def test_notation_vote_is_not_a_regular_meeting(self):
        meeting = {"kind": "scheduled", "title": "August 22 (notation vote) Meeting - 2025"}
        normalize_kind(meeting)
        self.assertEqual(meeting["kind"], "notation")
        meeting["decision_status"] = "unverified"
        self.assertIsNone(
            apply_statement_hold(
                meeting,
                ["The Committee announced updates to its Statement on Longer-Run Goals and Monetary Policy Strategy."],
            )
        )
        self.assertNotEqual(meeting.get("decision"), "hold")


if __name__ == "__main__":
    unittest.main()
