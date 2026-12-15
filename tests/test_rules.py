"""Turning points, transforms, the 2008 regime switch, and the 2022–2024 cycle."""

from __future__ import annotations

import sys
import unittest
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.core import (  # noqa: E402
    PolicyAction,
    label_actions,
    month_diff,
    parse_iso,
    trailing_mean,
    yoy_percent,
)
from lib.events import assemble_events, target_changes  # noqa: E402


def _levels(pairs):
    lower = [(item[0], item[1]) for item in pairs]
    upper = [(item[0], item[2]) for item in pairs]
    return lower, upper


def _meeting(end, announcement, direction, after, kind="scheduled", start=None):
    return {
        "id": end,
        "start": start or end,
        "end": end,
        "kind": kind,
        "announcement_date": announcement,
        "statement_decision": {"direction": direction, "delta_bp": None, "after": after},
        "documents": [],
    }


class CalendarDateTests(unittest.TestCase):
    def test_round_trip_does_not_shift_day(self):
        for value in ("1954-07-01", "2008-12-16", "2024-07-31", "2024-09-18"):
            self.assertEqual(parse_iso(value).isoformat(), value)

    def test_invalid_date_rejected(self):
        with self.assertRaises(ValueError):
            parse_iso("2024-02-31")


class TransformTests(unittest.TestCase):
    def test_yoy_uses_calendar_month_and_skips_gaps(self):
        points = [
            ("2020-01-01", 100.0),
            ("2020-03-01", 110.0),
            ("2021-01-01", 102.0),
            ("2021-02-01", 105.0),
            ("2021-03-01", 121.0),
        ]
        result = dict(yoy_percent(points))
        self.assertAlmostEqual(result["2021-01-01"], 2.0)
        self.assertIsNone(result["2021-02-01"])
        self.assertAlmostEqual(result["2021-03-01"], 10.0)

    def test_month_diff_does_not_bridge_a_missing_month(self):
        points = [
            ("2024-01-01", 1000.0),
            ("2024-02-01", 1010.0),
            ("2024-04-01", 1040.0),
        ]
        result = dict(month_diff(points))
        self.assertAlmostEqual(result["2024-02-01"], 10.0)
        self.assertIsNone(result["2024-04-01"])

    def test_trailing_mean_needs_three_real_months(self):
        diffs = month_diff(
            [
                ("2024-01-01", 100.0),
                ("2024-02-01", 110.0),
                ("2024-03-01", 130.0),
                ("2024-04-01", 160.0),
            ]
        )
        result = dict(trailing_mean(diffs, 3))
        self.assertIsNone(result["2024-02-01"])
        self.assertIsNone(result["2024-03-01"])
        self.assertAlmostEqual(result["2024-04-01"], (10 + 20 + 30) / 3)


class CycleRuleTests(unittest.TestCase):
    def test_pause_does_not_split_a_run(self):
        actions = [
            PolicyAction("a", "2022-03-16", "hike"),
            PolicyAction("b", "2022-05-04", "hike"),
            PolicyAction("c", "2022-06-15", "hike"),
        ]
        tags = label_actions(actions)
        self.assertIn("first_visible", tags["a"])
        self.assertNotIn("cycle_last", tags["b"])
        self.assertIn("latest", tags["c"])
        self.assertNotIn("cycle_last", tags["c"])

    def test_single_action_cycle_is_both_first_and_last(self):
        actions = [
            PolicyAction("h1", "2022-03-16", "hike"),
            PolicyAction("c1", "2024-09-18", "cut"),
            PolicyAction("h2", "2026-09-16", "hike"),
        ]
        tags = label_actions(actions)
        self.assertEqual(tags["c1"], ["cycle_first", "cycle_last"])
        self.assertIn("cycle_first", tags["h2"])
        self.assertIn("latest", tags["h2"])
        self.assertNotIn("cycle_last", tags["h2"])

    def test_gap_does_not_invent_a_cycle_start(self):
        actions = [
            PolicyAction("a", "1982-10-01", "cut", segment="early"),
            PolicyAction("b", "1994-02-04", "hike", segment="later"),
        ]
        tags = label_actions(actions)
        self.assertIn("first_visible", tags["a"])
        self.assertNotIn("latest", tags["a"])
        self.assertNotIn("cycle_last", tags["a"])
        self.assertIn("first_visible", tags["b"])
        self.assertIn("latest", tags["b"])
        self.assertNotIn("cycle_first", tags["b"])


class RegimeAndCycleTests(unittest.TestCase):
    def test_2008_switch_is_one_cut_without_a_fake_magnitude(self):
        point = [("2008-12-14", 1.5), ("2008-12-15", 1.0)]
        lower = [("2008-12-16", 0.0), ("2008-12-17", 0.0)]
        upper = [("2008-12-16", 0.25), ("2008-12-17", 0.25)]
        changes = target_changes(point, lower, upper)
        self.assertEqual([item["date"] for item in changes], ["2008-12-15", "2008-12-16"])
        meetings = [
            _meeting(
                "2008-12-16",
                "2008-12-16",
                "cut",
                {"kind": "range", "lower": 0.0, "upper": 0.25},
            )
        ]
        meetings[0]["statement_decision"]["note"] = "声明写明建立目标区间，没有给出唯一基点幅度。"
        meetings[0]["statement_decision"]["delta_bp"] = None
        events = [
            event
            for event in assemble_events(
                changes,
                meetings,
                [
                    {
                        "match_announcement_date": "2008-12-16",
                        "direction": "cut",
                        "delta_bp": None,
                        "reason": "没有唯一幅度",
                        "source_url": "https://www.federalreserve.gov/newsevents/press/monetary/20081216b.htm",
                    }
                ],
            )
            if event["kind"] == "action"
        ]
        switch = [event for event in events if event["effective_date"] == "2008-12-16"]
        self.assertEqual(len(switch), 1)
        self.assertEqual(switch[0]["direction"], "cut")
        self.assertIsNone(switch[0]["delta_bp"])
        self.assertEqual(switch[0]["after"], {"kind": "range", "lower": 0.0, "upper": 0.25})
        self.assertEqual(switch[0]["meeting_id"], "2008-12-16")
        self.assertNotIn("中点", switch[0]["note"])

    def _hiking_fixture(self, through="2024-09-19"):
        rows = [
            ("2020-03-03", 1.50, 1.75),
            ("2020-03-04", 1.00, 1.25),
            ("2020-03-15", 1.00, 1.25),
            ("2020-03-16", 0.00, 0.25),
            ("2022-03-16", 0.00, 0.25),
            ("2022-03-17", 0.25, 0.50),
        ]
        lo, hi = 0.25, 0.50
        cursor = date(2022, 3, 18)
        while lo < 5.0 - 1e-9:
            lo = round(lo + 0.25, 2)
            hi = round(hi + 0.25, 2)
            rows.append((cursor.isoformat(), lo, hi))
            cursor += timedelta(days=1)
        rows.append(("2023-07-26", 5.00, 5.25))
        rows.append(("2023-07-27", 5.25, 5.50))
        rows.append(("2024-07-31", 5.25, 5.50))
        rows.append(("2024-09-18", 5.25, 5.50))
        rows.append(("2024-09-19", 4.75, 5.00))
        rows = [row for row in rows if row[0] <= through]
        lower, upper = _levels(rows)
        meetings = [
            _meeting("2020-03-03", "2020-03-03", "cut", {"kind": "range", "lower": 1.0, "upper": 1.25}, "unscheduled", "2020-03-02"),
            _meeting("2020-03-15", "2020-03-15", "cut", {"kind": "range", "lower": 0.0, "upper": 0.25}, "unscheduled"),
            _meeting("2022-03-16", "2022-03-16", "hike", {"kind": "range", "lower": 0.25, "upper": 0.5}, start="2022-03-15"),
            _meeting("2023-07-26", "2023-07-26", "hike", {"kind": "range", "lower": 5.25, "upper": 5.5}, start="2023-07-25"),
            _meeting("2024-07-31", "2024-07-31", "hold", {"kind": "range", "lower": 5.25, "upper": 5.5}, start="2024-07-30"),
            _meeting("2024-09-18", "2024-09-18", "cut", {"kind": "range", "lower": 4.75, "upper": 5.0}, start="2024-09-17"),
        ]
        for meeting in meetings:
            if meeting["statement_decision"]["direction"] == "hike":
                meeting["statement_decision"]["delta_bp"] = 25
            elif meeting["statement_decision"]["direction"] == "cut" and meeting["id"] == "2024-09-18":
                meeting["statement_decision"]["delta_bp"] = 50
            elif meeting["statement_decision"]["direction"] == "hold":
                meeting["statement_decision"]["delta_bp"] = 0
        if through < "2024-09-18":
            meetings = [meeting for meeting in meetings if meeting["end"] <= through]
        return assemble_events(target_changes([], lower, upper), meetings)

    def test_2022_cycle_labels_and_hold(self):
        events = self._hiking_fixture()
        by_meeting = {}
        for event in events:
            if event.get("meeting_id"):
                by_meeting.setdefault(event["meeting_id"], []).append(event)
        first = by_meeting["2022-03-16"][0]
        last = by_meeting["2023-07-26"][0]
        hold = by_meeting["2024-07-31"][0]
        cut = by_meeting["2024-09-18"][0]
        self.assertEqual(first["direction"], "hike")
        self.assertEqual(first["delta_bp"], 25)
        self.assertEqual(first["date"], "2022-03-16")
        self.assertIn("cycle_first", [tag["id"] for tag in first["cycle_tags"]])
        self.assertEqual(last["delta_bp"], 25)
        self.assertEqual(last["after"]["lower"], 5.25)
        self.assertEqual(last["after"]["upper"], 5.5)
        self.assertIn("cycle_last", [tag["id"] for tag in last["cycle_tags"]])
        self.assertEqual(hold["direction"], "hold")
        self.assertEqual(hold["delta_bp"], 0)
        self.assertEqual(hold["cycle_tags"], [])
        self.assertEqual(cut["direction"], "cut")
        self.assertEqual(cut["delta_bp"], 50)
        self.assertEqual(cut["after"], {"kind": "range", "lower": 4.75, "upper": 5.0})
        self.assertIn("cycle_first", [tag["id"] for tag in cut["cycle_tags"]])
        self.assertNotIn("cycle_last", [tag["id"] for tag in cut["cycle_tags"]])

    def test_truncated_sample_does_not_confirm_the_last_hike(self):
        events = self._hiking_fixture(through="2024-07-31")
        hike = next(event for event in events if event.get("meeting_id") == "2023-07-26")
        labels = [tag["id"] for tag in hike["cycle_tags"]]
        self.assertIn("latest", labels)
        self.assertNotIn("cycle_last", labels)
        self.assertFalse(any(event.get("meeting_id") == "2024-09-18" for event in events))


if __name__ == "__main__":
    unittest.main()
