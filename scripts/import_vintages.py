"""ALFRED monthly series, one reading per actual vintage. Run --refresh or pass a ZIP directory."""
import csv
import io
import json
import re
import subprocess
import sys
from datetime import date
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
from urllib.parse import urlencode
from zipfile import ZipFile

SERIES = {"payems_diff": "PAYEMS", "unrate": "UNRATE", "cpi": "CPILFESL", "pce": "PCEPILFE"}
DEST = Path("src/lib/vintages.json")


def download(code):
    url = "https://alfred.stlouisfed.org/series/downloaddata?seid=" + code
    cmd = ["curl", "-fsSL", "--proto", "=https", "--max-time", "120", "--retry", "2", url]
    html = subprocess.check_output(cmd).decode()
    dates = re.findall(r'option value="(\d{4}-\d\d-\d\d)"', html)
    end = re.search(r'id="form_obs_end_date"[^>]*value="([^"]+)', html)[1]
    if not dates:
        raise ValueError("Missing vintage dates")
    body = urlencode({"form[units]": "lin", "form[obs_start_date]": "1952-01-01"
                      if code in ("UNRATE", "PAYEMS") else "1960-01-01",
                      "form[obs_end_date]": end, "form[file_type]": "2", "form[file_format]": "csv",
                      "form[download_data]": "", "form[selected_vintage_dates][]": dates}, doseq=True)
    payload = subprocess.check_output(cmd + ["--data-binary", "@-"], input=body.encode())
    result = extract(io.BytesIO(payload), code)
    if result[-1]["cutoff"] != dates[-1]:
        raise ValueError("Incomplete download")
    return result


def extract(source, code):
    result = []
    with ZipFile(source) as z:
        for name in z.namelist():
            if not name.endswith(".csv"):
                continue
            rows = list(csv.reader(io.StringIO(z.read(name).decode("utf-8-sig"))))
            for j, title in enumerate(rows[0][1:], 1):
                stamp = re.fullmatch(code + r"_(\d{8})", title)[1]
                release = date.fromisoformat(stamp)
                values = {row[0][:7]: Decimal(row[j]) for row in rows[1:] if row[j] not in ("", ".")}
                period = max(values)
                year, month = map(int, period.split("-"))
                if date(year, month, 1) > release:
                    raise ValueError("Future observation")
                value = values[period]
                if code == "PAYEMS":
                    prior = f"{year - (month == 1):04}-{(month - 2) % 12 + 1:02}"
                    value = value - values[prior] if prior in values else None
                elif code != "UNRATE":
                    prior = f"{year - 1:04}-{month:02}"
                    value = ((value / values[prior] - 1) * 100).quantize(
                        Decimal("0.01"), rounding=ROUND_HALF_UP) if values.get(prior) else None
                result.append(dict(cutoff=release.isoformat(), period=period,
                                   value=float(value) if value is not None else None))
    result.sort(key=lambda r: r["cutoff"])
    if not result or len({r["cutoff"] for r in result}) != len(result):
        raise ValueError("Empty or duplicated archive")
    return result


if __name__ == "__main__":
    arg = sys.argv[1]
    data = json.loads(DEST.read_text()) if arg == "--refresh" else {}
    for key, code in SERIES.items():
        try:
            rows = download(code) if arg == "--refresh" else extract(Path(arg) / (code + ".zip"), code)
            if not {r["cutoff"] for r in data.get(key, [])}.issubset(r["cutoff"] for r in rows):
                raise ValueError("Archive truncated")
            data[key] = rows
            print(code, len(rows), rows[0], rows[-1])
        except Exception as error:
            if not data.get(key):
                raise
            print(f"::warning::Retained {code}: {error}")
    DEST.write_text(json.dumps(data, separators=(",", ":"), allow_nan=False)+chr(10))
