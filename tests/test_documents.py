"""Document import: explicit map, dedupe, and conflicts. Nearby dates are not attached."""

from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.documents import import_documents  # noqa: E402


class ImportTests(unittest.TestCase):
    def test_repeat_import_dedupes_and_reports_conflicts(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            inbox = root / "inbox"
            inbox.mkdir()
            (inbox / "stmt.txt").write_text("The Committee decided to maintain the target range.\n", encoding="utf-8")
            (inbox / "other.txt").write_text("A different account of the same meeting.\n", encoding="utf-8")
            mapping = root / "map.csv"
            mapping.write_text(
                "meeting_id,doc_type,doc_date,filename,source_url,title\n"
                "2024-07-31,statement,2024-07-31,stmt.txt,https://example.test/stmt,政策声明\n",
                encoding="utf-8",
            )
            dest = root / "out"
            first = import_documents(inbox, mapping, dest)
            self.assertEqual(first["imported"], 1)
            self.assertEqual(first["conflicts"], [])
            second = import_documents(inbox, mapping, dest)
            self.assertEqual(second["imported"], 0)
            self.assertEqual(second["duplicates"], 1)
            mapping.write_text(
                "meeting_id,doc_type,doc_date,filename,source_url,title\n"
                "2024-07-31,statement,2024-07-31,other.txt,https://example.test/other,政策声明\n",
                encoding="utf-8",
            )
            third = import_documents(inbox, mapping, dest)
            self.assertEqual(len(third["conflicts"]), 1)
            stored = (dest / "2024-07-31" / "statement.txt").read_text(encoding="utf-8")
            self.assertIn("maintain the target range", stored)

    def test_unmapped_file_is_not_attached_by_a_nearby_date(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            inbox = root / "inbox"
            inbox.mkdir()
            (inbox / "note-20240730.txt").write_text("private note\n", encoding="utf-8")
            mapping = root / "map.csv"
            mapping.write_text(
                "meeting_id,doc_type,doc_date,filename,source_url,title\n",
                encoding="utf-8",
            )
            report = import_documents(inbox, mapping, root / "out")
            self.assertEqual(report["imported"], 0)
            self.assertIn("note-20240730.txt", report["unmapped"])


if __name__ == "__main__":
    unittest.main()
