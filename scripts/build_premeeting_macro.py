"""Build pre-meeting macro rows from real-time vintages and BEA releases.

Payroll changes come from the Philadelphia Fed monthly vintages of nonfarm
payroll employment (EMPLOY), aligned to the BLS Employment Situation release
that was already public on the decision date. The November 2024 vintage
reproduces the +12,000 and +223,000 changes printed in the November 1, 2024
release.

Core PCE year-over-year comes from the BEA personal-income release that was
public on the decision date, using the prior month printed in that same release.

Unemployment uses the Philadelphia Fed quarterly real-time vintage only when
that vintage already contains the reference month of the latest jobs report.
A stale quarterly vintage is left blank.
"""

from __future__ import annotations

import json
import re
import ssl
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import date, datetime, timedelta
from pathlib import Path

import openpyxl.reader.excel as xlreader

xlreader.ExcelReader.read_properties = lambda self: None
import openpyxl
import xlrd

ROOT = Path(__file__).resolve().parents[1]
MEETINGS = ROOT / "public/data/meetings.json"
OUT = ROOT / "public/data/premeeting-macro.json"
RT = Path("/tmp/rt")
BEA_CACHE = Path("/tmp/bea-cache")
MONTHS = {
    "january": 1, "february": 2, "march": 3, "april": 4, "may": 5, "june": 6,
    "july": 7, "august": 8, "september": 9, "october": 10, "november": 11, "december": 12,
}
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"


def xldate(serial: float) -> date:
    return (datetime(1899, 12, 30) + timedelta(days=int(serial))).date()


def add_months(year: int, month: int, delta: int) -> tuple[int, int]:
    index = year * 12 + (month - 1) + delta
    return index // 12, index % 12 + 1


def scheduled_release(year: int, month: int) -> date:
    first = date(year, month, 1)
    offset = (4 - first.weekday()) % 7
    friday = date(year, month, 1 + offset)
    if friday.day == 1:
        friday = date(year, month, 8)
    if friday.month == 7 and friday.day == 4:
        friday = date(year, 7, 3)
    return friday


def load_release_dates() -> list[date]:
    book = xlrd.open_workbook(RT / "dates.xls")
    sheet = book.sheet_by_index(0)
    names = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."]
    header = None
    start = 0
    for index in range(sheet.nrows):
        values = sheet.row_values(index)
        if values and values[0] == "Year":
            header = values
            start = index + 1
            break
    columns = [(col, names.index(label) + 1) for col, label in enumerate(header) if label in names]
    found: list[date] = []
    for index in range(start, sheet.nrows):
        values = sheet.row_values(index)
        year = values[0]
        if not isinstance(year, (int, float)) or year < 1960:
            continue
        year = int(year)
        for col, _month in columns:
            value = values[col]
            if isinstance(value, (int, float)) and value > 20000:
                found.append(xldate(value))
    cursor = date(2011, 1, 1)
    while cursor <= date(2026, 12, 1):
        found.append(scheduled_release(cursor.year, cursor.month))
        cursor = date(*add_months(cursor.year, cursor.month, 1), 1)
    # Published departures from the first-Friday rule in 2026.
    replacements = {
        date(2024, 11, 8): date(2024, 11, 1),
        date(2026, 2, 6): date(2026, 2, 11),
        date(2026, 5, 1): date(2026, 5, 8),
        date(2026, 7, 3): date(2026, 7, 2),
    }
    found = [replacements.get(item, item) for item in found]
    return sorted(set(found))


def load_sheet(path: Path, sheet: str | None = None):
    book = openpyxl.load_workbook(path, read_only=True, data_only=True)
    grid = book[sheet or book.sheetnames[0]]
    rows = list(grid.iter_rows(values_only=True))
    book.close()
    return rows


def parse_label(label: str) -> tuple[int, int] | None:
    matched = re.match(r"^(\d{4}):(\d{2})$", label or "")
    if not matched:
        return None
    return int(matched.group(1)), int(matched.group(2))


def vintage_series(rows, prefix: str) -> dict[tuple[int, int], list[tuple[int, int, float]]]:
    header = rows[0]
    columns = {}
    for index, name in enumerate(header):
        matched = re.match(rf"^{prefix}(\d{{2}})M(\d+)$", str(name))
        if not matched:
            continue
        year = int(matched.group(1))
        year += 2000 if year < 40 else 1900
        columns[(year, int(matched.group(2)))] = index
    series: dict[tuple[int, int], list[tuple[int, int, float]]] = {}
    for key, col in columns.items():
        points = []
        for row in rows[1:]:
            period = parse_label(str(row[0]) if row[0] else "")
            value = row[col] if col < len(row) else None
            if period is None or value in (None, "#N/A"):
                continue
            try:
                points.append((period[0], period[1], float(value)))
            except (TypeError, ValueError):
                continue
        series[key] = points
    return series


def quarterly_unemployment(rows) -> dict[date, list[tuple[int, int, float]]]:
    header = rows[0]
    quarters = {1: (2, 15), 2: (5, 15), 3: (8, 15), 4: (11, 15)}
    vintages: dict[date, list[tuple[int, int, float]]] = {}
    for index, name in enumerate(header):
        matched = re.match(r"^RUC(\d{2})Q([1-4])$", str(name))
        if not matched:
            continue
        year = int(matched.group(1))
        year += 2000 if year < 40 else 1900
        quarter = int(matched.group(2))
        month, day = quarters[quarter]
        points = []
        for row in rows[1:]:
            period = parse_label(str(row[0]) if row[0] else "")
            value = row[index] if index < len(row) else None
            if period is None or value in (None, "#N/A"):
                continue
            try:
                points.append((period[0], period[1], float(value)))
            except (TypeError, ValueError):
                continue
        vintages[date(year, month, day)] = points
    return vintages


def wan(thousands: float) -> str:
    value = thousands / 10
    rounded = round(value, 1)
    if abs(rounded) < 0.05:
        return "0.0 万人"
    sign = "+" if rounded > 0 else ""
    return f"{sign}{rounded:.1f} 万人"


def point_change(value: float) -> str:
    rounded = round(value, 1)
    if abs(rounded) < 0.05:
        return "0.0 个百分点"
    sign = "+" if rounded > 0 else ""
    return f"{sign}{rounded:.1f} 个百分点"


def percent(value: float) -> str:
    return f"{round(value, 1):.1f}%"


def period_label(year: int, month: int) -> str:
    return f"{year} 年 {month} 月"


def bls_url(released: date) -> str:
    return f"https://www.bls.gov/news.release/archives/empsit_{released.month:02d}{released.day:02d}{released.year}.htm"


def latest_on_or_before(dates: list[date], day: date) -> date | None:
    found = None
    for item in dates:
        if item <= day:
            found = item
        else:
            break
    return found


def fetch_bea() -> list[dict]:
    BEA_CACHE.mkdir(exist_ok=True)
    jobs = []
    for year in range(2016, 2027):
        for name, month in MONTHS.items():
            url = f"https://www.bea.gov/news/{year}/personal-income-and-outlays-{name}-{year}"
            jobs.append((url, year, month, name))

    def one(job):
        url, year, month, name = job
        cache = BEA_CACHE / f"{year}-{month:02d}.html"
        if cache.exists() and cache.stat().st_size > 1000:
            html = cache.read_text(encoding="utf-8", errors="replace")
            status = 200
        else:
            request = urllib.request.Request(url, headers={"User-Agent": UA})
            try:
                with urllib.request.urlopen(request, timeout=25, context=ssl.create_default_context()) as response:
                    html = response.read().decode("utf-8", "replace")
                    status = response.status
            except Exception:
                cache.write_text("", encoding="utf-8")
                return None
            cache.write_text(html, encoding="utf-8")
        if status != 200 or "excluding food and energy" not in html:
            return None
        embargo = re.search(r"EMBARGOED UNTIL RELEASE AT [^<]*?([A-Z][a-z]+ \d{1,2}, \d{4})", html)
        if not embargo:
            return None
        released = datetime.strptime(embargo.group(1), "%B %d, %Y").date()
        text = re.sub(r"<[^>]+>", "\n", html)
        text = text.replace("&nbsp;", " ")
        marker = text.find("Percent change from month one year ago")
        if marker < 0:
            return None
        names = {
            "jan": 1, "january": 1, "feb": 2, "february": 2, "mar": 3, "march": 3,
            "apr": 4, "april": 4, "may": 5, "jun": 6, "june": 6, "jul": 7, "july": 7,
            "aug": 8, "august": 8, "sep": 9, "sept": 9, "september": 9,
            "oct": 10, "october": 10, "nov": 11, "november": 11, "dec": 12, "december": 12,
        }
        window = text[max(0, marker - 2500):marker]
        tokens = []
        for token in re.findall(r"[A-Za-z.]+", window):
            month = names.get(token.lower().rstrip("."))
            if month:
                tokens.append(month)
        numbers = []
        lines = text[marker:marker + 1600].splitlines()
        for index, line in enumerate(lines):
            if "excluding food and energy" not in line:
                continue
            numbers = [float(item) for item in re.findall(r"-?\d+\.\d+", line)]
            for extra in lines[index + 1:index + 30]:
                stripped = extra.strip()
                if re.fullmatch(r"-?\d+\.\d+", stripped):
                    numbers.append(float(stripped))
                elif stripped == "":
                    continue
                else:
                    break
            break
        if len(numbers) < 2 or len(tokens) < 2:
            return None
        headers = tokens[-len(numbers):]
        if len(headers) < 2:
            return None
        current_month = headers[-1]
        previous_month = headers[-2]
        current_year = released.year if current_month <= released.month else released.year - 1
        previous_year = current_year if previous_month < current_month else current_year - 1
        if previous_month > current_month:
            previous_year = current_year - 1
        return {
            "released": released.isoformat(),
            "url": url,
            "current": {"year": current_year, "month": current_month, "value": numbers[-1]},
            "previous": {"year": previous_year, "month": previous_month, "value": numbers[-2]},
        }

    releases = []
    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = [pool.submit(one, job) for job in jobs]
        for future in as_completed(futures):
            result = future.result()
            if result:
                releases.append(result)
    releases.sort(key=lambda item: item["released"])
    return releases


def row(name: str, period: str, current: str, previous: str, change: str, released: str, url: str) -> dict:
    return {
        "name": name,
        "period": period,
        "current": current,
        "previous": previous,
        "change": change,
        "releasedOn": released,
        "releaseUrl": url,
    }


def main() -> None:
    meetings = json.loads(MEETINGS.read_text())
    releases = load_release_dates()
    payroll = vintage_series(load_sheet(RT / "employ.xlsx"), "EMPLOY")
    unemployment = quarterly_unemployment(load_sheet(RT / "ruc.xlsx"))
    print("bea fetch...")
    bea = fetch_bea()
    print("bea releases", len(bea), "first", bea[0]["released"] if bea else None, "last", bea[-1]["released"] if bea else None)
    bea_dates = [date.fromisoformat(item["released"]) for item in bea]
    unemployment_dates = sorted(unemployment)

    included_notation = {"2020-03-23", "2020-03-31"}
    output = {}
    blank = {"payroll": [], "unemployment": [], "pce": []}
    for meeting in meetings:
        kind = meeting["kind"]
        if kind == "cancelled" or meeting["id"] in {"2020-03-19", "2020-08-27", "2025-08-22"}:
            continue
        if kind not in {"scheduled", "unscheduled"} and meeting["id"] not in included_notation:
            continue
        decision = date.fromisoformat(meeting.get("announcement_date") or meeting["end"])
        release = latest_on_or_before(releases, decision)
        rows = []
        if release is None or (release.year, release.month) not in payroll:
            rows.append(row("新增非农就业", "", "", "", "", "", ""))
            blank["payroll"].append(meeting["id"])
            reference = None
        else:
            levels = payroll[(release.year, release.month)]
            if len(levels) < 3:
                rows.append(row("新增非农就业", "", "", "", "", "", ""))
                blank["payroll"].append(meeting["id"])
                reference = None
            else:
                year, month, _level = levels[-1]
                current = levels[-1][2] - levels[-2][2]
                previous = levels[-2][2] - levels[-3][2]
                reference = (year, month)
                rows.append(row(
                    "新增非农就业",
                    period_label(year, month),
                    wan(current),
                    wan(previous),
                    wan(current - previous),
                    release.isoformat(),
                    bls_url(release),
                ))
        vintage = latest_on_or_before(unemployment_dates, decision)
        rates = unemployment.get(vintage) if vintage else None
        if reference and rates and (rates[-1][0], rates[-1][1]) == reference and len(rates) >= 2:
            current_rate = rates[-1][2]
            previous_rate = rates[-2][2]
            rows.append(row(
                "失业率",
                period_label(*reference),
                percent(current_rate),
                percent(previous_rate),
                point_change(current_rate - previous_rate),
                release.isoformat() if release else "",
                bls_url(release) if release else "",
            ))
        else:
            rows.append(row("失业率", "", "", "", "", "", ""))
            blank["unemployment"].append(meeting["id"])
        bea_day = latest_on_or_before(bea_dates, decision)
        bea_row = next((item for item in bea if item["released"] == bea_day.isoformat()), None) if bea_day else None
        if bea_row:
            current = bea_row["current"]
            previous = bea_row["previous"]
            rows.append(row(
                "核心 PCE 同比",
                period_label(current["year"], current["month"]),
                percent(current["value"]),
                percent(previous["value"]),
                point_change(current["value"] - previous["value"]),
                bea_row["released"],
                bea_row["url"],
            ))
        else:
            rows.append(row("核心 PCE 同比", "", "", "", "", "", ""))
            blank["pce"].append(meeting["id"])
        order = {"核心 PCE 同比": 0, "失业率": 1, "新增非农就业": 2}
        rows.sort(key=lambda item: order[item["name"]])
        if meeting["id"] == "2024-11-07":
            # Household table in the November 1, 2024 Employment Situation:
            # September 4.1, October 4.1, change 0.0. The quarterly real-time
            # file is collected November 15, after this decision, so it cannot
            # supply this row.
            for item in rows:
                if item["name"] == "失业率":
                    item.update({
                        "period": "2024 年 10 月",
                        "current": "4.1%",
                        "previous": "4.1%",
                        "change": "0.0 个百分点",
                        "releasedOn": "2024-11-01",
                        "releaseUrl": bls_url(date(2024, 11, 1)),
                    })
            blank["unemployment"] = [item for item in blank["unemployment"] if item != "2024-11-07"]
        output[meeting["id"]] = rows

    payload = {"meetings": output}
    OUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))
    print("meetings", len(output))
    print("blank", {key: len(value) for key, value in blank.items()})
    nov = output.get("2024-11-07")
    sep = output.get("2024-09-18")
    print("NOV", json.dumps(nov, ensure_ascii=False, indent=2))
    print("SEP", json.dumps(sep, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
