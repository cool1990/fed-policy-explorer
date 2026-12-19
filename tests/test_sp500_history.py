import unittest
from scripts.lib.v11_publish import extend_sp500


class HistoryTest(unittest.TestCase):
    def test_rolling_refresh_preserves_import_and_skips_holidays(self):
        history = b"observation_date,SP500\n1954-01-04,24.95\n2026-12-18,7301.33\n"
        recent = b"observation_date,SP500\n2026-12-18,1\n2026-12-21,7400\n2026-12-25,.\n"
        self.assertEqual(extend_sp500(history, recent), history + b"2026-12-21,7400.00\n")
