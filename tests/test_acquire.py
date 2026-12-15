"""Cache fallback must not pretend a failed or offline run succeeded."""

from __future__ import annotations

import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.acquire import FetchLedger, bounds_conflict, dates_regressed, refresh_bytes  # noqa: E402


class AcquireTests(unittest.TestCase):
    def test_offline_does_not_fetch_or_stamp_success(self, ):
        ledger = FetchLedger()
        ledger.entry("FEDFUNDS").last_success_at = "2026-12-01T00:00:00+00:00"
        dest = Path(self.id().replace(".", "_") + ".csv")
        try:
            dest.write_bytes(b"observation_date,FEDFUNDS\n1954-07-01,0.80\n")
            called = {"n": 0}

            def fetcher():
                called["n"] += 1
                return b"nope"

            refresh_bytes(
                series_id="FEDFUNDS",
                dest=dest,
                offline=True,
                fetcher=fetcher,
                accept=lambda _new, _old: None,
                ledger=ledger,
                now=datetime(2026, 12, 15, tzinfo=timezone.utc),
            )
            self.assertEqual(called["n"], 0)
            self.assertEqual(ledger.entry("FEDFUNDS").status, "使用缓存")
            self.assertEqual(ledger.entry("FEDFUNDS").last_success_at, "2026-12-01T00:00:00+00:00")
            self.assertIsNone(ledger.entry("FEDFUNDS").last_attempt_at)
        finally:
            dest.unlink(missing_ok=True)

    def test_error_page_empty_and_regression_do_not_replace(self):
        dest = Path("acquire-guard.csv")
        original = b"observation_date,FEDFUNDS\n1954-07-01,0.80\n2024-09-01,5.13\n"
        dest.write_bytes(original)
        try:
            ledger = FetchLedger()

            def accept(payload: bytes, previous: bytes | None) -> str | None:
                if b"<html" in payload.lower():
                    return "错误页"
                if not payload.strip():
                    return "空文件"
                new_dates = [line.split(b",")[0].decode() for line in payload.splitlines()[1:] if line]
                old_dates = [line.split(b",")[0].decode() for line in (previous or b"").splitlines()[1:] if line]
                return dates_regressed(old_dates, new_dates)

            for payload in (b"<html>nope</html>", b"", b"observation_date,FEDFUNDS\n2024-09-01,5.13\n"):
                refresh_bytes(
                    series_id="FEDFUNDS",
                    dest=dest,
                    offline=False,
                    fetcher=lambda payload=payload: payload,
                    accept=accept,
                    ledger=ledger,
                )
                self.assertEqual(dest.read_bytes(), original)
                self.assertEqual(ledger.entry("FEDFUNDS").status, "使用缓存")
                self.assertIsNone(ledger.entry("FEDFUNDS").last_success_at)
        finally:
            dest.unlink(missing_ok=True)

    def test_bounds_conflict_is_reported(self):
        self.assertIn("下限高于上限", bounds_conflict([("2024-01-01", 5.5)], [("2024-01-01", 5.0)]))
        self.assertIsNone(bounds_conflict([("2024-01-01", 4.75)], [("2024-01-01", 5.0)]))


if __name__ == "__main__":
    unittest.main()
