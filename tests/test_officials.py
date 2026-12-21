import json, unittest
from unittest.mock import patch
from tempfile import TemporaryDirectory
from pathlib import Path
from scripts import officials as o

class OfficialTests(unittest.TestCase):
    def test_archive(self):
        rows=json.loads(o.DEST.read_text())['items']
        self.assertGreaterEqual(len(rows),48)
        self.assertEqual(len(rows),len({r['url'] for r in rows}))
        self.assertTrue(all(r['url'].startswith('https://') for r in rows))
        self.assertEqual([r['time'] for r in rows],sorted((r['time'] for r in rows),reverse=True))

    def test_outage_keeps_history(self):
        with TemporaryDirectory() as folder:
            p=Path(folder)/'archive.json'
            p.write_bytes(o.DEST.read_bytes())
            expected=json.loads(p.read_text())['items']
            with patch.object(o,'DEST',p),patch.object(o,'get',side_effect=TimeoutError):
                o.refresh()
            self.assertEqual(json.loads(p.read_text())['items'],expected)

    def test_external_link(self):
        with self.assertRaises(ValueError):
            o.row('2026-12-18','Name','Title','https://example.org/x','纽约联储','演讲')
