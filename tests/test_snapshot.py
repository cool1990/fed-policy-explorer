"""Acceptance checks against the built snapshot. Skips only if the snapshot is absent."""

from __future__ import annotations

import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "public" / "data"


class SnapshotTests(unittest.TestCase):
    def setUp(self):
        if not (DATA / "meetings.json").exists():
            self.skipTest("snapshot not built")
        self.meetings = {item["id"]: item for item in json.loads((DATA / "meetings.json").read_text())}
        self.events = json.loads((DATA / "events.json").read_text())
        self.dff = json.loads((DATA / "dff.json").read_text())["points"]

    def test_dff_starts_on_the_first_official_day(self):
        self.assertEqual(self.dff[0][0], "1954-07-01")
        self.assertIsNotNone(self.dff[0][1])

    def test_key_cycle_and_hold(self):
        self.assertIn("cycle_first", self._tags("2022-03-16"))
        self.assertEqual(self.meetings["2022-03-16"]["delta_bp"], 25)
        self.assertIn("cycle_last", self._tags("2023-07-26"))
        self.assertEqual(self.meetings["2024-07-31"]["decision"], "hold")
        self.assertEqual(self.meetings["2024-07-31"]["after"]["lower"], 5.25)
        self.assertEqual(self.meetings["2024-09-18"]["decision"], "cut")
        self.assertEqual(self.meetings["2024-09-18"]["delta_bp"], 50)
        self.assertIn("cycle_first", self._tags("2024-09-18"))

    def test_2022_cycle_magnitude_and_gap(self):
        from datetime import date

        events = json.loads((ROOT / "public" / "data" / "events.json").read_text(encoding="utf-8"))
        hikes = [
            event for event in events
            if event.get("kind") == "action" and event.get("direction") == "hike"
            and "2022-03-16" <= event["date"] <= "2023-07-26"
        ]
        self.assertEqual(len(hikes), 11)
        self.assertEqual(sum(event["delta_bp"] for event in hikes), 525)
        self.assertEqual((date(2024, 9, 18) - date(2023, 7, 26)).days, 420)
        self.assertEqual((date(2023, 7, 26) - date(2022, 3, 16)).days, 497)

    def test_march_2020_dates_stay_distinct(self):
        early = self.meetings["2020-03-02"]
        later = self.meetings["2020-03-15"]
        self.assertEqual(early["kind"], "unscheduled")
        self.assertEqual(early["announcement_date"], "2020-03-03")
        self.assertIn("March 15", early["minutes_note"])
        self.assertEqual(later["announcement_date"], "2020-03-15")
        self.assertTrue(later["has_minutes_text"])

    def _tags(self, meeting_id: str) -> list[str]:
        return [item["id"] for item in self.meetings[meeting_id]["cycle_tags"]]


if __name__ == "__main__":
    unittest.main()
