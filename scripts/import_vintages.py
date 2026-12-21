"""Run with Philadelphia Fed employMvMd.xlsx and rucQvMd.xlsx paths."""
import json
import re
import sys
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET


def extract(path, payroll):
    with ZipFile(path) as book:
        strings = []
        if "xl/sharedStrings.xml" in book.namelist():
            strings = ["".join(n.itertext()) for n in ET.fromstring(book.read("xl/sharedStrings.xml"))]
        rows = []
        for _, row in ET.iterparse(book.open("xl/worksheets/sheet1.xml")):
            if not row.tag.endswith("}row"):
                continue
            cells = {}
            for cell in row:
                col = re.match("[A-Z]+", cell.get("r")).group()
                v = cell.findtext("{*}v")
                if cell.get("t") == "s":
                    v = strings[int(v)]
                if cell.get("t") == "inlineStr":
                    v = "".join(cell.itertext())
                cells[col] = v
            rows.append(cells)
            row.clear()
    out = []
    for col, title in rows[0].items():
        if col == "A":
            continue
        yy, period = map(int, re.search(r"(\d\d)[MQ](\d+)$", title).groups())
        year = 1900 + yy if yy >= 64 else 2000 + yy
        month = period if payroll else period * 3
        cutoff = f"{year + month // 12:04}-{month % 12 + 1:02}-01"
        for i in range(len(rows)-1, 1, -1):
            try:
                value = float(rows[i][col])
                if payroll:
                    value -= float(rows[i-1][col])
            except (KeyError, ValueError, TypeError):
                continue
            obs = rows[i]["A"].replace(":", "-")
            if obs >= cutoff[:7]:
                raise ValueError(title)
            out.append(dict(cutoff=cutoff, period=obs, value=value))
            break
    if not out:
        raise ValueError("Empty vintage archive")
    return out


if __name__ == "__main__":
    data = dict(payems_diff=extract(sys.argv[1], True), unrate=extract(sys.argv[2], False))
    Path("src/lib/vintages.json").write_text(json.dumps(data, separators=(",", ":"))+"\n")
