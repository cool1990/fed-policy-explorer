"""Official-page parsers: 2020 emergency meetings and statement decisions."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.fed_parse import (  # noqa: E402
    article_paragraphs,
    parse_historical_year,
    parse_statement_decision,
)


FIXTURE = """
<h5 class="panel-heading">March 2 (unscheduled) Meeting - 2020</h5>
<div class="row">
  <p><a href="/newsevents/pressreleases/monetary20200303a.htm">Statement</a> (Released March 3, 2020)</p>
  <p>Minutes: <em>See end of minutes of March 15 meeting</em></p>
  <p><a href="/monetarypolicy/files/FOMC20200302confcall.pdf">Transcript (989 KB PDF)</a></p>
</div>
<h5>March 15 (unscheduled) Meeting - 2020</h5>
<div>
  <p><a href="/newsevents/pressreleases/monetary20200315a.htm">Statement</a></p>
  <p>Minutes (Released April 8, 2020): <a href="/monetarypolicy/fomcminutes20200315.htm">HTML</a></p>
</div>
<h5>March 17-18 (cancelled) Meeting - 2020</h5>
<div><p>Cancelled</p></div>
"""


class Historical2020Tests(unittest.TestCase):
    def test_march_meetings_keep_distinct_dates_and_combined_minutes(self):
        meetings = parse_historical_year(FIXTURE, "https://www.federalreserve.gov/monetarypolicy/fomchistorical2020.htm")
        by_end = {item["end"]: item for item in meetings}
        self.assertEqual(by_end["2020-03-02"]["kind"], "unscheduled")
        self.assertEqual(by_end["2020-03-02"]["announcement_date"], "2020-03-03")
        self.assertIn("March 15", by_end["2020-03-02"]["minutes_note"])
        self.assertTrue(any(doc["type"] == "statement" for doc in by_end["2020-03-02"]["documents"]))
        march15 = by_end["2020-03-15"]
        self.assertEqual(march15["kind"], "unscheduled")
        self.assertEqual(march15["announcement_date"], "2020-03-15")
        minutes = next(doc for doc in march15["documents"] if doc["type"] == "minutes")
        self.assertEqual(minutes["release_date"], "2020-04-08")
        self.assertEqual(by_end["2020-03-18"]["kind"], "cancelled")


class StatementDecisionTests(unittest.TestCase):
    def test_key_decisions(self):
        hike = parse_statement_decision(
            ["the Committee decided to raise the target range for the federal funds rate to 1/4 to 1/2 percent and anticipates"]
        )
        self.assertEqual(hike["direction"], "hike")
        self.assertEqual(hike["after"]["lower"], 0.25)
        self.assertEqual(hike["after"]["upper"], 0.5)
        hold = parse_statement_decision(
            ["the Committee decided to maintain the target range for the federal funds rate at 5-1/4 to 5-1/2 percent."]
        )
        self.assertEqual(hold["direction"], "hold")
        self.assertEqual(hold["delta_bp"], 0)
        self.assertEqual(hold["after"]["lower"], 5.25)
        self.assertEqual(hold["after"]["upper"], 5.5)
        cut = parse_statement_decision(
            ["the Committee decided to lower the target range for the federal funds rate by 1/2 percentage point to 4-3/4 to 5 percent."]
        )
        self.assertEqual(cut["direction"], "cut")
        self.assertEqual(cut["delta_bp"], 50)
        self.assertEqual(cut["after"]["lower"], 4.75)
        self.assertEqual(cut["after"]["upper"], 5)
        establish = parse_statement_decision(
            ["decided today to establish a target range for the federal funds rate of 0 to 1/4 percent."]
        )
        self.assertEqual(establish["direction"], "cut")
        self.assertIsNone(establish["delta_bp"])

    def test_keep_and_leave_are_holds_only_for_the_funds_rate(self):
        kept = parse_statement_decision(
            [
                "In support of these goals, the Committee decided to keep the target range for the federal funds rate at 0 to 1/4 percent. "
                "The Committee expects it will be appropriate to maintain this target range until labor market conditions have reached levels consistent with maximum employment."
            ]
        )
        self.assertEqual(kept["direction"], "hold")
        self.assertEqual(kept["delta_bp"], 0)
        self.assertEqual(kept["after"]["lower"], 0)
        self.assertEqual(kept["after"]["upper"], 0.25)
        self.assertEqual(kept["confidence"], "high")
        unchanged = parse_statement_decision(
            ["the Committee decided to leave the target range for the federal funds rate unchanged."]
        )
        self.assertEqual(unchanged["confidence"], "low")
        point = parse_statement_decision(
            ["The Committee decided today to keep its target for the federal funds rate at 5-1/4 percent."]
        )
        self.assertEqual(point["direction"], "hold")
        self.assertEqual(point["after"]["lower"], 5.25)
        self.assertIsNone(
            parse_statement_decision(
                ["the Board of Governors decided to lower the discount rate by 75 basis points, to 0.5 percent."]
            )
        )
        self.assertIsNone(
            parse_statement_decision(
                ["the Committee decided to purchase up to $300 billion of longer-term Treasury securities."]
            )
        )

    def test_paragraphs_from_real_statement_cache(self):
        path = ROOT / "data" / "cache" / "docs" / "stmt-20240918.htm"
        if not path.exists():
            self.skipTest("statement cache not present")
        paragraphs = article_paragraphs(path.read_text(encoding="utf-8", errors="replace"))
        decision = parse_statement_decision(paragraphs)
        self.assertEqual(decision["direction"], "cut")
        self.assertEqual(decision["delta_bp"], 50)


if __name__ == "__main__":
    unittest.main()
