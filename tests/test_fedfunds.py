"""FEDFUNDS stays on the official monthly print. It is not a business-day mean."""

from __future__ import annotations

import json
import sys
import unittest
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.fedfunds import FedFundsError, parse_fedfunds_csv, pending_month  # noqa: E402


class FedFundsParseTests(unittest.TestCase):
    def test_official_sample_and_open_month(self):
        text = "\n".join(
            [
                "DATE,FEDFUNDS",
                "1954-07-01,0.80",
                "2020-03-01,0.65",
                "2022-03-01,0.20",
                "2024-08-01,5.33",
                "2024-09-01,5.13",
                "2024-10-01,4.83",
                "2026-11-01,3.88",
                "2026-12-01,9.99",
            ]
        )
        rows = parse_fedfunds_csv(text, date(2026, 12, 15))
        values = {item[0][:7]: item[1] for item in rows}
        self.assertEqual(values["1954-07"], 0.80)
        self.assertEqual(values["2024-09"], 5.13)
        self.assertEqual(values["2026-11"], 3.88)
        self.assertNotIn("2026-12", values)
        self.assertIsNone(pending_month(rows, date(2026, 12, 15)))
        missing = [item for item in rows if not item[0].startswith("2026-11")]
        self.assertEqual(pending_month(missing, date(2026, 12, 15)), "2026-11")

    def test_html_and_regression_are_rejected(self):
        with self.assertRaises(FedFundsError):
            parse_fedfunds_csv("<html><title>Error</title></html>", date(2026, 12, 15))
        with self.assertRaises(FedFundsError):
            parse_fedfunds_csv("observation_date,FEDFUNDS\n2024-09-01,5.13\n2024-08-01,5.33\n", date(2026, 12, 15))

    def test_snapshot_matches_fred_and_not_the_business_day_mean(self):
        path = ROOT / "data" / "snapshot" / "fred" / "FEDFUNDS.csv"
        if not path.exists():
            self.skipTest("snapshot not downloaded")
        rows = parse_fedfunds_csv(path.read_text(encoding="utf-8"), date(2026, 12, 15))
        values = {item[0][:7]: item[1] for item in rows}
        self.assertEqual(values["1954-07"], 0.80)
        self.assertEqual(values["2020-03"], 0.65)
        self.assertEqual(values["2022-03"], 0.20)
        self.assertEqual(values["2024-08"], 5.33)
        self.assertEqual(values["2024-09"], 5.13)
        self.assertEqual(values["2024-10"], 4.83)
        dff = json.loads((ROOT / "public" / "data" / "dff.json").read_text(encoding="utf-8"))["points"]
        july = [point[1] for point in dff if point[0].startswith("1954-07") and point[1] is not None]
        business_mean = round(sum(july) / len(july) + 1e-12, 2)
        self.assertEqual(business_mean, 0.75)
        self.assertNotEqual(business_mean, values["1954-07"])


if __name__ == "__main__":
    unittest.main()
