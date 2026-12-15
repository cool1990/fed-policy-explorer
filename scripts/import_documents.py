#!/usr/bin/env python3
"""Import meeting documents with an explicit mapping table.

Example:
  python3 scripts/import_documents.py --input data/inbox --map data/config/document-map.example.csv --out data/imported
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from lib.documents import import_documents  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser(description="按映射表导入会议原文")
    parser.add_argument("--input", required=True, help="原始文件目录，应放在被 gitignore 的 data/inbox")
    parser.add_argument("--map", required=True, help="CSV 映射表")
    parser.add_argument("--out", default=str(ROOT / "data" / "imported"), help="导入结果目录")
    args = parser.parse_args()
    report = import_documents(Path(args.input), Path(args.map), Path(args.out))
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
