"""Import Philadelphia Fed RTDSM from four local workbooks or --refresh."""
import tempfile
import math
import subprocess
from html import unescape

import json
import re
import sys
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET


FILES = {
    "payems_diff": ("employ", "employMvMd.xlsx"),
    "unrate": ("ruc", "rucQvMd.xlsx"),
    "cpi": ("pcpix", "pcpixMvMd.xlsx"),
    "quarterPce": ("pconx", "pconxMvQd.xlsx"),
}


def extract(path, key):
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
        month = period if key != "unrate" else period * 3
        cutoff = f"{year + month // 12:04}-{month % 12 + 1:02}-01"
        for i in range(len(rows)-1, 1, -1):
            try:
                value = float(rows[i][col])
                if key == "payems_diff":
                    value -= float(rows[i-1][col])
                elif key in ("cpi", "quarterPce"):
                    lag = 12 if key == "cpi" else 4
                    if i <= lag:
                        continue
                    year_obs, part = rows[i]["A"].split(":")
                    if rows[i-lag]["A"] != f"{int(year_obs)-1}:{part}":
                        raise RuntimeError("Nonconsecutive periods")
                    value = round((value / float(rows[i-lag][col]) - 1) * 100, 2)
            except (KeyError, ValueError, TypeError):
                continue
            obs = rows[i]["A"].replace(":", "-")
            if not math.isfinite(value):
                raise ValueError(title)
            if obs >= cutoff[:7] and key != "quarterPce":
                raise ValueError(title)
            out.append(dict(cutoff=cutoff, period=obs, value=value))
            break
    if not out:
        raise ValueError("Empty vintage archive")
    if key == "quarterPce":
        # Compare historical quarterly YoY only with the same quarter in the newest column.
        latest = {}
        for i in range(5, len(rows)):
            try:
                latest[rows[i]["A"].replace(":", "-")] = round(
                    (float(rows[i][col]) / float(rows[i-4][col]) - 1) * 100, 2)
            except (ValueError, TypeError, KeyError):
                continue
        for entry in out:
            entry["latest"] = latest.get(entry["period"])
    return out


def download(folder, page, name):
    base = "https://www.philadelphiafed.org"
    def fetch(url):
        return subprocess.check_output(["curl", "--fail", "--silent", "--show-error",
                                        "--location", "--proto", "=https", "--max-time", "60", url])

    html = fetch(f"{base}/surveys-and-data/real-time-data-research/{page}").decode()
    link = next(unescape(url) for url in re.findall(r'href="([^"]+)"', html)
                if url.split("?")[0].lower().endswith("/"+name.lower()) and url.startswith("/-/media/"))
    path = Path(folder) / name
    path.write_bytes(fetch(base + link))
    return path


def main(args):
    dest = Path("src/lib/vintages.json")
    data = json.loads(dest.read_text())
    refresh = args == ["--refresh"]
    if not refresh and len(args) != len(FILES):
        raise ValueError("Expected --refresh or employ, ruc, pcpix and pconx workbook paths")
    with tempfile.TemporaryDirectory() as folder:
        for i, (key, source) in enumerate(FILES.items()):
            try:
                result = extract(download(folder, *source) if refresh else args[i], key)
                previous = data.get(key, [])
                if not {r["cutoff"] for r in previous}.issubset(r["cutoff"] for r in result):
                    raise ValueError("Archive truncated")
                if any(a["cutoff"] >= b["cutoff"] for a, b in zip(result, result[1:])):
                    raise ValueError("Non-increasing vintages")
                data[key] = result
                print(key, len(result), result[-1])
            except Exception as error:
                if not refresh or not data.get(key):
                    raise
                print(f"::warning::Retained {key} archive: {error}")
    dest.write_text(json.dumps(data, separators=(",", ":"), allow_nan=False)+"\n")


if __name__ == "__main__":
    main(sys.argv[1:])
