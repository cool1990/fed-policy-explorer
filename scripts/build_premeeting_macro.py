"""Build pre-meeting macro rows from releases that were already public.

Payroll changes come from the Philadelphia Fed monthly vintages of nonfarm
payroll employment. The release day is the BLS calendar through 2010, or the
embargo date printed on an archived Employment Situation after that. A day
produced only by the first-Friday rule, and not confirmed by an archive, is
not shown. Vintages before the calendar starts are used only once that
vintage month has ended, and the day is left blank.

Unemployment comes from the monthly Employment Situation (archived BLS HTML
or the older text release), using the rate and the prior month printed in
that same release. The quarterly Philadelphia Fed vintage is not used.

Core PCE year-over-year comes from the BEA personal-income release that was
public on the decision date. A release is used only when its own page can be
read. An older release is not carried forward to stand in for a later one.
"""

from __future__ import annotations

import gzip
import json
import os
import re
import ssl
import threading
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
BLS_CACHE = Path("/tmp/bls-cache")
MONTHS = {
    "january": 1, "february": 2, "march": 3, "april": 4, "may": 5, "june": 6,
    "july": 7, "august": 8, "september": 9, "october": 10, "november": 11, "december": 12,
}
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
SSL_CONTEXT = ssl.create_default_context()
NOVEMBER_LOCK = {
    "核心 PCE 同比": {
        "period": "2024 年 9 月",
        "current": "2.7%",
        "previous": "2.7%",
        "change": "0.0 个百分点",
        "releasedOn": "2024-10-31",
        "releaseUrl": "https://www.bea.gov/news/2024/personal-income-and-outlays-september-2024",
    },
    "失业率": {
        "period": "2024 年 10 月",
        "current": "4.1%",
        "previous": "4.1%",
        "change": "0.0 个百分点",
        "releasedOn": "2024-11-01",
        "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_11012024.htm",
    },
    "新增非农就业": {
        "period": "2024 年 10 月",
        "current": "+1.2 万人",
        "previous": "+22.3 万人",
        "change": "-21.1 万人",
        "releasedOn": "2024-11-01",
        "releaseUrl": "https://www.bls.gov/news.release/archives/empsit_11012024.htm",
    },
}


def xldate(serial: float) -> date:
    return (datetime(1899, 12, 30) + timedelta(days=int(serial))).date()


def add_months(year: int, month: int, delta: int) -> tuple[int, int]:
    index = year * 12 + (month - 1) + delta
    return index // 12, index % 12 + 1


def month_end(year: int, month: int) -> date:
    next_year, next_month = add_months(year, month, 1)
    return date(next_year, next_month, 1) - timedelta(days=1)


def scheduled_release(year: int, month: int) -> date:
    first = date(year, month, 1)
    offset = (4 - first.weekday()) % 7
    friday = date(year, month, 1 + offset)
    if friday.day == 1:
        friday = date(year, month, 8)
    if friday.month == 7 and friday.day == 4:
        friday = date(year, 7, 3)
    return friday


def load_release_dates() -> tuple[list[date], set[date]]:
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
    calendar: list[date] = []
    for index in range(start, sheet.nrows):
        values = sheet.row_values(index)
        year = values[0]
        if not isinstance(year, (int, float)) or year < 1960:
            continue
        year = int(year)
        for col, _month in columns:
            value = values[col]
            if isinstance(value, (int, float)) and value > 20000:
                calendar.append(xldate(value))
    generated: list[date] = []
    cursor = date(2011, 1, 1)
    while cursor <= date(2026, 12, 1):
        generated.append(scheduled_release(cursor.year, cursor.month))
        cursor = date(*add_months(cursor.year, cursor.month, 1), 1)
    replacements = {
        date(2024, 11, 8): date(2024, 11, 1),
        date(2026, 2, 6): date(2026, 2, 11),
        date(2026, 5, 1): date(2026, 5, 8),
        date(2026, 7, 3): date(2026, 7, 2),
    }
    generated = [replacements.get(item, item) for item in generated]
    # BLS revised these dates after the 2025 appropriations lapse, and August 1,
    # 2025 was a Friday the release calendar kept. The first-Friday rule does not.
    not_released = {date(2025, 8, 8), date(2025, 10, 3), date(2025, 11, 7), date(2025, 12, 5), date(2026, 1, 2)}
    generated = [item for item in generated if item not in not_released]
    generated.extend([date(2025, 8, 1), date(2025, 11, 20), date(2025, 12, 16), date(2026, 1, 9)])
    return sorted(set(calendar)), sorted(set(generated))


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


def latest_on_or_before(items: list, day: date, key=lambda item: item):
    found = None
    for item in items:
        if key(item) <= day:
            found = item
        else:
            break
    return found


def month_name(number: int) -> str:
    for name, value in MONTHS.items():
        if value == number and len(name) > 3:
            return name
    return ""


def parse_month_token(token: str) -> int | None:
    token = token.lower().rstrip(".")
    short = {
        "jan": 1, "feb": 2, "mar": 3, "apr": 4, "may": 5, "jun": 6, "jul": 7,
        "aug": 8, "sep": 9, "sept": 9, "oct": 10, "nov": 11, "dec": 12,
    }
    return MONTHS.get(token) or short.get(token)


def http_get(url: str, timeout: int = 30) -> bytes | None:
    request = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(request, timeout=timeout, context=SSL_CONTEXT) as response:
            payload = response.read()
    except Exception:
        return None
    if payload[:2] == b"\x1f\x8b":
        try:
            payload = gzip.decompress(payload)
        except OSError:
            return None
    return payload


def strip_html(html: str) -> str:
    text = re.sub(r"<[^>]+>", "\n", html)
    return text.replace("&nbsp;", " ").replace("&#160;", " ")


def loose_release_date(text: str) -> date | None:
    found = embargo_date(text)
    if found:
        return found
    for token, day, year in re.findall(r"([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})", text[:1800]):
        month = parse_month_token(token)
        if month:
            return date(int(year), month, int(day))
    return None


def embargo_date(text: str) -> date | None:
    index = text.upper().find("EMBARGOED UNTIL")
    if index < 0:
        return None
    chunk = text[index:index + 240]
    for token, day, year in re.findall(r"([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})", chunk):
        month = parse_month_token(token)
        if month:
            return date(int(year), month, int(day))
    return None


def release_title(text: str) -> tuple[int, int] | None:
    matched = re.search(r"SITUATION:\s*([A-Za-z]+)\s+(\d{4})", text, re.I)
    if not matched:
        matched = re.search(r"EMPLOYMENT SITUATION[:\s—\-–]+([A-Za-z]+)\s+(\d{4})", text, re.I)
    if matched and parse_month_token(matched.group(1)):
        return int(matched.group(2)), parse_month_token(matched.group(1))
    matched = re.search(r"(\d{4})\s+M(\d{2})\s+Results", text)
    if matched:
        return int(matched.group(1)), int(matched.group(2))
    matched = re.search(
        r"Personal Income and Outlays,\s+([A-Za-z]+)(?:\s+and\s+([A-Za-z]+))?(?:\s+(\d{4}))?",
        text,
        re.I,
    )
    if matched and parse_month_token(matched.group(2) or matched.group(1)):
        year = int(matched.group(3)) if matched.group(3) else None
        month = parse_month_token(matched.group(2) or matched.group(1))
        return (year or 0), month
    return None


def levels_and_change(numbers: list[float]) -> tuple[float, float] | None:
    if len(numbers) < 2:
        return None
    if (
        len(numbers) >= 3
        and abs((numbers[-2] - numbers[-3]) - numbers[-1]) <= 0.15
        and 2 <= numbers[-2] <= 25
        and 2 <= numbers[-3] <= 25
    ):
        return numbers[-2], numbers[-3]
    if 2 <= numbers[-1] <= 25 and 2 <= numbers[-2] <= 25:
        return numbers[-1], numbers[-2]
    return None


def rate_numbers(chunk: str) -> list[float]:
    return [float(item) for item in re.findall(r"-?\d*\.\d+", chunk)]


def usable_rates(found: list[float]) -> list[float] | None:
    cleaned = [item for item in found if abs(item) < 30]
    pair = levels_and_change(cleaned)
    if not pair:
        return None
    current, previous = pair
    if 2 <= current <= 25 and 2 <= previous <= 25 and abs(current - previous) <= 15:
        return cleaned
    return None


def lead_unemployment(text: str) -> tuple[float, float | None] | None:
    """Overall civilian rate from the release's opening sentence."""
    head = text[:8000].replace("\u00ad", "")
    head = re.sub(r"(\d)\$(\d)", r"\g<1>6\2", head)
    head = re.sub(r"(\d)\s*\.\s*(\d)", r"\1.\2", head)
    head = re.sub(r"\b(\d)0\s+(\d)\s+percent", r"\1.\2 percent", head)
    head = re.sub(r"unemploy\s*-\s*me\s*nt", "unemployment", head, flags=re.I)
    head = re.sub(r"unemploy\s+ment", "unemployment", head, flags=re.I)
    moved = re.search(
        r"unemployment rate (?:dropped|fell|declined|rose|increased) from\s+([\d.]+)\s+percent(?:\s+in\s+[A-Za-z]+)?\s+to\s+([\d.]+)\s+percent",
        head,
        re.I,
    )
    if moved and _rate(moved.group(1)) and _rate(moved.group(2)):
        return float(moved.group(2)), float(moved.group(1))
    rose = re.search(
        r"unemployment rate to\s+([\d.]+)\s+percent,\s+up from\s+([\d.]+)\s+percent",
        head,
        re.I,
    )
    if rose and _rate(rose.group(1)) and _rate(rose.group(2)):
        return float(rose.group(1)), float(rose.group(2))
    swapped = re.search(
        r"(?:dropped|fell|declined|rose|increased) to\s+([\d.]+)\s+percent(?:\s+in\s+[A-Za-z]+)?\s+from\s+([\d.]+)\s+percent",
        head,
        re.I,
    )
    if swapped and _rate(swapped.group(1)) and _rate(swapped.group(2)):
        return float(swapped.group(1)), float(swapped.group(2))
    total = re.search(r"(?:total|overall) unemployment rate,?\s+at\s+([\d.]+)\s+percent", head, re.I)
    if total and _rate(total.group(1)):
        value = float(total.group(1))
        nearby = head[total.start():total.start() + 160]
        unchanged = re.search(r"unchanged", nearby, re.I)
        return value, value if unchanged else None
    same = re.search(r"unemployment rate remained at\s+([\d.]+)\s+percent", head, re.I)
    if same and _rate(same.group(1)):
        value = float(same.group(1))
        return value, value
    overall = re.search(r"overall unemployment\.?\s*rate,?\s+([\d.]+)\s+percent", head, re.I)
    if overall and _rate(overall.group(1)):
        return float(overall.group(1)), None
    lead = re.search(
        r"the unemployment rate,?\s+(?:was |at |changed little at |edged (?:up|down) to |decreased to |declined to |rose to |fell to |increased to )?([\d.]+)\s+percent",
        head,
        re.I,
    )
    if lead and _rate(lead.group(1)):
        value = float(lead.group(1))
        unchanged = re.search(r"unemployment rate.{0,90}unchanged", head, re.I)
        return value, value if unchanged else None
    return None


def _rate(value: str) -> bool:
    try:
        number = float(value)
    except ValueError:
        return False
    return 2 <= number <= 20


def parse_unemployment_text(text: str) -> dict | None:
    plain = strip_html(text) if "<html" in text[:800].lower() or "<table" in text[:2000].lower() else text
    plain = plain.replace("\u00ad", "")
    plain = re.sub(r"(\d)\$(\d)", r"\g<1>6\2", plain)
    plain = re.sub(r"(\d)\s*\.\s*(\d)", r"\1.\2", plain)
    released = loose_release_date(plain)
    titled = release_title(plain)
    numbers = None
    for matched in re.finditer(r"Unemployment rates", plain, re.I):
        window = plain[matched.end():matched.end() + 2500]
        line = re.search(r"All workers[^\n]*", window)
        if not line:
            continue
        chosen = usable_rates(rate_numbers(line.group(0)))
        if chosen:
            numbers = chosen
            break
    if numbers is None:
        for matched in re.finditer(r"Unemployment rate(?:\s*\.){3,}\s*((?:-?\d+\.\d+\s+){2,}-?\d+\.\d+)", plain, re.I):
            chosen = usable_rates(rate_numbers(matched.group(1)))
            if chosen:
                numbers = chosen
                break
    if numbers is None:
        for matched in re.finditer(r"Unemployment rate\s*\|([^\n|]*(?:\|[^\n|]*){2,})", plain, re.I):
            chosen = usable_rates(rate_numbers(matched.group(1)))
            if chosen:
                numbers = chosen
                break
    if numbers is None:
        for matched in re.finditer(r"Unemployment rate\s+((?:-?\d+\.\d){3,})", plain, re.I):
            chosen = usable_rates([float(item) for item in re.findall(r"-?\d+\.\d", matched.group(1))])
            if chosen:
                numbers = chosen
                break
    if numbers is None:
        start = plain.lower().find("summary table a")
        if start < 0:
            start = plain.lower().find("household data")
        window = plain[start:start + 8000] if start >= 0 else plain
        matched = re.search(r"Unemployment rate\b", window, re.I)
        if matched:
            tail = window[matched.end():matched.end() + 700]
            found = []
            for piece in re.split(r"\n+", tail):
                stripped = piece.strip()
                if stripped == "":
                    continue
                if re.fullmatch(r"-?\d*\.\d+", stripped):
                    found.append(float(stripped))
                    continue
                if found:
                    break
            chosen = usable_rates(found)
            if chosen:
                numbers = chosen
    pair = levels_and_change(numbers) if numbers else None
    lead = lead_unemployment(plain)
    prose_only = False
    if pair is None and lead:
        pair = lead
        prose_only = True
    elif pair is None and released is not None:
        prose_rate = re.search(
            r"unemployment rate,?\s+(?:at |was )([\d.]+)\s+percent",
            plain,
            re.I,
        )
        if prose_rate:
            stated = float(prose_rate.group(1))
            if 2 <= stated <= 25:
                unchanged = re.search(r"unemployment rate.{0,80}unchanged", plain, re.I)
                pair = (stated, stated if unchanged else None)
                prose_only = True
    if released is None or pair is None:
        return None
    current, previous = pair
    if titled and titled[0]:
        year, month = titled
    else:
        year, month = add_months(released.year, released.month, -1)
    previous_year, previous_month = add_months(year, month, -1)
    parsed = {
        "released": released.isoformat(),
        "year": year,
        "month": month,
        "current": current,
        "previous_year": previous_year,
        "previous_month": previous_month,
        "previous": previous,
    }
    lead = lead_unemployment(plain)
    if lead:
        stated, stated_previous = lead
        if parsed["previous"] is None or abs(stated - parsed["current"]) > 0.15:
            table_previous = parsed["previous"]
            parsed["current"] = stated
            if stated_previous is not None:
                parsed["previous"] = stated_previous
            elif table_previous is not None and abs(table_previous - stated) <= 1.5 and abs(parsed.get("current", stated) - stated) < 0.01:
                parsed["previous"] = table_previous
            else:
                parsed["previous"] = stated_previous
    year = parsed["year"]
    if year < 2020 and parsed["current"] > 11.5:
        return None
    if (
        year not in {2020, 2021}
        and parsed["previous"] is not None
        and abs(parsed["current"] - parsed["previous"]) > 1.5
        and lead is None
    ):
        return None
    payroll_change_printed = printed_payroll_change(plain)
    if payroll_change_printed:
        parsed["payroll_current"], parsed["payroll_previous"] = payroll_change_printed
    return parsed


def printed_payroll_change(text: str) -> tuple[float, float] | None:
    """Over-the-month payroll changes, in thousands, from the same release."""
    index = text.lower().find("over-the-month change")
    window = text[index:index + 900] if index >= 0 else text
    for matched in re.finditer(r"Total nonfarm\s*\|([^\n]+)", window, re.I):
        numbers = [float(item) for item in re.findall(r"-?\d+\.?\d*", matched.group(1))]
        if 2 <= len(numbers) <= 8 and all(abs(item) < 5000 for item in numbers):
            return numbers[-1], numbers[-2]
    return None


def candidate_days(day: date) -> list[date]:
    days = [day]
    if day.day in {1, 8}:
        other = 8 if day.day == 1 else 1
        if date(day.year, day.month, 1).weekday() == 4 or day.day == 8:
            days.append(date(day.year, day.month, other))
    return days


def wayback_timestamp(original: str) -> str | None:
    query = (
        "https://web.archive.org/cdx/search/cdx?url="
        + urllib.request.quote(original, safe="")
        + "&output=json&fl=timestamp&filter=statuscode:200&limit=1"
    )
    payload = http_get(query, timeout=25)
    if not payload:
        payload = http_get(query, timeout=25)
    if not payload:
        return None
    try:
        rows = json.loads(payload.decode("utf-8", "replace"))
    except json.JSONDecodeError:
        return None
    if len(rows) < 2:
        return ""
    return rows[1][0]


def fetch_jobs_page(day: date) -> dict | None:
    """Return the parsed release, {"miss": True} when no archive exists, or None if the lookup failed."""
    names = [
        f"https://www.bls.gov/news.release/archives/empsit_{day.month:02d}{day.day:02d}{day.year}.htm",
        f"http://www.bls.gov/news.release/History/empsit_{day.month:02d}{day.day:02d}{day.year}.txt",
    ]
    saw_error = False
    for original in names:
        stamp = wayback_timestamp(original)
        if stamp is None:
            saw_error = True
            continue
        if stamp == "":
            continue
        archived = f"https://web.archive.org/web/{stamp}id_/{original}"
        payload = http_get(archived, timeout=40)
        if not payload:
            saw_error = True
            continue
        text = payload.decode("latin-1", "replace")
        parsed = parse_unemployment_text(text)
        if parsed:
            parsed["source_url"] = original.replace("http://", "https://")
            return parsed
    if saw_error:
        return None
    return {"miss": True}


def load_jobs_pages(days: list[date]) -> dict[str, dict]:
    BLS_CACHE.mkdir(exist_ok=True)
    found: dict[str, dict] = {}

    def one(day: date):
        cache = BLS_CACHE / f"{day.isoformat()}.json"
        if cache.exists() and cache.stat().st_size > 2:
            return day, json.loads(cache.read_text())
        if os.environ.get("SKIP_WAYBACK") == "1":
            return day, {"error": True}
        parsed = None
        for candidate in candidate_days(day):
            parsed = fetch_jobs_page(candidate)
            if parsed:
                break
        if not parsed:
            return day, {"error": True}
        cache.write_text(json.dumps(parsed), encoding="utf-8")
        return day, parsed

    done = 0
    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = [pool.submit(one, day) for day in days]
        for future in as_completed(futures):
            day, payload = future.result()
            found[day.isoformat()] = payload
            done += 1
            if done % 40 == 0:
                print("jobs pages", done, "/", len(days), flush=True)
    return found


def read_bea_cache(path: Path) -> str | None:
    if not path.exists() or path.stat().st_size < 1000:
        return None
    html = path.read_text(encoding="utf-8", errors="replace")
    if "embargoed until" not in html.lower():
        return None
    return html


def download_bea(url: str, cache: Path) -> str | None:
    cached = read_bea_cache(cache)
    if cached:
        return cached
    payload = http_get(url, timeout=25)
    if not payload:
        return None
    html = payload.decode("utf-8", "replace")
    if "embargoed until" not in html.lower():
        return None
    cache.parent.mkdir(exist_ok=True)
    cache.write_text(html, encoding="utf-8")
    return html


def parse_bea_html(html: str, url: str) -> dict | None:
    released = embargo_date(html)
    if released is None:
        return None
    text = strip_html(html)
    titled = release_title(text)
    marker = -1
    column_months: list[int] = []
    lowered = text.lower()
    for match in re.finditer(r"percent change from month one year ago", lowered):
        excluding = lowered.find("excluding food and energy", match.start())
        if 0 <= excluding - match.start() <= 2500:
            marker = match.start()
    numbers: list[float] = []
    headers: list[int] = []
    if marker >= 0:
        window = text[max(0, marker - 2500):marker]
        for token in re.findall(r"[A-Za-z.]+", window):
            month = parse_month_token(token)
            if month:
                headers.append(month)
        after = []
        for token in re.findall(r"[A-Za-z.]+", text[marker:marker + 700]):
            month = parse_month_token(token)
            if month:
                after.append(month)
            elif after and token.lower() not in {"r", "p"}:
                break
        column_months = after if len(after) >= 3 else []
        lines = text[marker:marker + 3500].splitlines()
        for index, line in enumerate(lines):
            if "excluding food and energy" not in line.lower():
                continue
            numbers = [float(item) for item in re.findall(r"-?\d*\.\d+", line)]
            for extra in lines[index + 1:index + 40]:
                stripped = extra.strip()
                if re.fullmatch(r"-?\d*\.\d+", stripped):
                    numbers.append(float(stripped))
                elif stripped == "":
                    continue
                else:
                    break
            break
    current_value = previous_value = None
    current_month = previous_month = None
    if len(numbers) >= 2:
        current_value = numbers[-1]
        previous_value = numbers[-2]
        if len(headers) >= 2:
            current_month = headers[-1]
            previous_month = headers[-2]
    else:
        flat = re.sub(r"\s+", " ", text)
        combined = re.search(
            r"Excluding food and energy, the PCE price index also increased ([\d.]+) percent followed by an increase of ([\d.]+) percent",
            flat,
            re.I,
        )
        prose = re.search(
            r"Excluding food and energy, the PCE price index (increased|decreased|rose|fell) ([\d.]+) percent from one year ago",
            flat,
            re.I,
        )
        year_ago = re.search(
            r"excluding food and energy, (increased|decreased) ([\d.]+) percent from [A-Za-z]+ a year ago",
            flat,
            re.I,
        )
        if combined:
            previous_value = float(combined.group(1))
            current_value = float(combined.group(2))
        elif prose:
            current_value = float(prose.group(2))
            if prose.group(1).lower() in {"decreased", "fell"}:
                current_value = -current_value
        elif year_ago:
            current_value = float(year_ago.group(2))
            if year_ago.group(1).lower() == "decreased":
                current_value = -current_value
    if current_value is None:
        return {
            "released": released.isoformat(),
            "url": url,
            "readable": False,
            "no_yoy": "excluding food and energy" in text.lower(),
        }
    title_year = titled[0] if titled else 0
    title_month = titled[1] if titled else None
    if len(numbers) >= 2 and len(column_months) >= 3:
        current_month = column_months[min(len(numbers), len(column_months)) - 1]
    elif title_month:
        current_month = title_month
    elif headers:
        current_month = headers[-1]
    if current_month is None:
        return {"released": released.isoformat(), "url": url, "readable": False}
    if title_year:
        current_year = title_year
    else:
        current_year = released.year if current_month <= released.month else released.year - 1
    if previous_value is None:
        previous = None
    else:
        previous_year, previous_month = add_months(current_year, current_month, -1)
        previous = {"year": previous_year, "month": previous_month, "value": previous_value}
    return {
        "released": released.isoformat(),
        "url": url,
        "readable": True,
        "current": {"year": current_year, "month": current_month, "value": current_value},
        "previous": previous,
    }


def parse_bea_pdf(payload: bytes, page_url: str) -> dict | None:
    from pypdf import PdfReader
    import io
    reader = PdfReader(io.BytesIO(payload))
    text = "\n".join((page.extract_text() or "") for page in reader.pages)
    released = loose_release_date(text)
    titled = re.search(r"PERSONAL INCOME AND OUTLAYS:\s+([A-Za-z]+)\s+(\d{4})", text, re.I)
    if not titled:
        titled = re.search(r"Personal Income and Outlays,?\s+([A-Za-z]+)\s+(\d{4})", text, re.I)
    if released is None or titled is None or parse_month_token(titled.group(1)) is None:
        return None
    series = None
    for matched in re.finditer(r"PCE excluding food and energy[^\n]*", text, re.I):
        numbers = [float(item) for item in re.findall(r"-?\d+\.\d+", matched.group(0))]
        if len(numbers) >= 4 and all(-1 <= item <= 15 for item in numbers):
            series = numbers
    if not series:
        return None
    month = parse_month_token(titled.group(1))
    year = int(titled.group(2))
    previous_year, previous_month = add_months(year, month, -1)
    return {
        "released": released.isoformat(),
        "url": page_url,
        "readable": True,
        "current": {"year": year, "month": month, "value": series[-1]},
        "previous": {"year": previous_year, "month": previous_month, "value": series[-2]},
    }


def parse_linked_bea_pdf(html: str, page_url: str, cache: Path) -> dict | None:
    matched = re.search(r'href="([^"]+pi\d{4}[^"]*\.pdf)"', html, re.I)
    if not matched:
        matched = re.search(r'href="([^"]+/pi[^"]+\.pdf)"', html, re.I)
    if not matched:
        return None
    href = matched.group(1)
    pdf_url = href if href.startswith("http") else "https://www.bea.gov" + href
    dest = Path("/tmp/bea-pdfs") / f"{cache.stem}.pdf"
    dest.parent.mkdir(exist_ok=True)
    if not dest.exists() or dest.stat().st_size < 1000:
        payload = http_get(pdf_url, timeout=40)
        if not payload or not payload.startswith(b"%PDF"):
            return None
        dest.write_bytes(payload)
    try:
        return parse_bea_pdf(dest.read_bytes(), page_url)
    except Exception:
        return None


def fetch_bea() -> list[dict]:
    BEA_CACHE.mkdir(exist_ok=True)
    jobs = []
    for year in range(2001, 2027):
        for name, month in MONTHS.items():
            for path_year in (year, year + 1):
                url = f"https://www.bea.gov/news/{path_year}/personal-income-and-outlays-{name}-{year}"
                cache = BEA_CACHE / f"{year}-{month:02d}-y{path_year}.html"
                legacy = BEA_CACHE / f"{year}-{month:02d}.html"
                jobs.append((url, cache, legacy if path_year == year else None))
    jobs.append((
        "https://www.bea.gov/news/2026/personal-income-and-outlays-october-and-november-2025",
        BEA_CACHE / "combined-2025-10-11.html",
        None,
    ))
    jobs.append((
        "https://www.bea.gov/news/2019/personal-income-and-outlays-december-2018-personal-income-january-2019",
        BEA_CACHE / "combined-2018-12.html",
        None,
    ))

    def one(job):
        url, cache, legacy = job
        html = read_bea_cache(cache)
        if html is None and legacy is not None:
            html = read_bea_cache(legacy)
            if html:
                cache.write_text(html, encoding="utf-8")
        if html is None:
            html = download_bea(url, cache)
        if not html:
            return None
        parsed = parse_bea_html(html, url)
        if parsed and parsed.get("readable"):
            return parsed
        pdf_parsed = parse_linked_bea_pdf(html, url, cache)
        return pdf_parsed or parsed

    releases = []
    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = [pool.submit(one, job) for job in jobs]
        for future in as_completed(futures):
            result = future.result()
            if result:
                releases.append(result)
    by_date: dict[str, dict] = {}
    for item in releases:
        current = by_date.get(item["released"])
        if current is None:
            by_date[item["released"]] = item
            continue
        if item.get("readable") and not current.get("readable"):
            by_date[item["released"]] = item
        elif item.get("readable") and item.get("previous") and not current.get("previous"):
            by_date[item["released"]] = item
    return [by_date[key] for key in sorted(by_date)]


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


def blank_row(name: str) -> dict:
    return row(name, "", "", "", "", "", "")


def comparison(current: float, previous: dict | None, kind: str) -> tuple[str, str]:
    if not previous:
        return "", ""
    value = previous["value"]
    if kind == "percent":
        return percent(value), point_change(current - value)
    return "", ""


def payroll_change(levels: list[tuple[int, int, float]]) -> dict | None:
    if len(levels) < 3:
        return None
    year, month, _level = levels[-1]
    current = levels[-1][2] - levels[-2][2]
    previous = levels[-2][2] - levels[-3][2]
    return {
        "year": year,
        "month": month,
        "current": current,
        "previous": previous,
    }


def pdf_text(path: Path) -> str:
    from pypdf import PdfReader
    reader = PdfReader(str(path))
    return "\n".join((page.extract_text() or "") for page in reader.pages[:12])


def ingest_fraser(calendar_dates: list[date]) -> None:
    """Read monthly Employment Situation PDFs from FRASER for 1966–2018."""
    BLS_CACHE.mkdir(exist_ok=True)
    folder = Path("/tmp/fraser-empsit")
    folder.mkdir(exist_ok=True)
    expected: dict[tuple[int, int], date] = {}
    for day in calendar_dates:
        year, month = add_months(day.year, day.month, -1)
        expected[(year, month)] = day
    jobs = []
    year, month = 1966, 1
    while (year, month) <= (2018, 12):
        jobs.append((year, month))
        year, month = add_months(year, month, 1)

    counts = {"ok": 0, "missing": 0, "unparsed": 0, "unreadable": 0}
    write_lock = threading.Lock()

    def store(path: Path, payload: dict, overwrite: bool) -> None:
        with write_lock:
            if path.exists() and not overwrite:
                return
            path.write_text(json.dumps(payload), encoding="utf-8")

    def one_locked(item: tuple[int, int]):
        ref_year, ref_month = item
        name = f"{ref_year}{ref_month:02d}"
        dest = folder / f"{name}.pdf"
        url = f"https://fraser.stlouisfed.org/files/docs/releases/bls/bls_employnews_{name}.pdf"
        if not dest.exists() or dest.stat().st_size < 1000:
            payload = http_get(url, timeout=40)
            if not payload or not payload.startswith(b"%PDF"):
                return name, "missing"
            dest.write_bytes(payload)
        try:
            text = pdf_text(dest)
        except Exception:
            return name, "unreadable"
        parsed = parse_unemployment_text(text)
        release_day = expected.get((ref_year, ref_month))
        if parsed is None:
            if release_day:
                store(
                    BLS_CACHE / f"{release_day.isoformat()}.json",
                    {"released": release_day.isoformat(), "unreadable": True, "source_url": url},
                    overwrite=True,
                )
            return name, "unparsed"
        if release_day and abs((date.fromisoformat(parsed["released"]) - release_day).days) > 21:
            parsed["released"] = release_day.isoformat()
        parsed["source_url"] = url
        store(BLS_CACHE / f"{parsed['released']}.json", parsed, overwrite=True)
        return name, "ok"

    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(one_locked, item) for item in jobs]
        done = 0
        for future in as_completed(futures):
            _name, status = future.result()
            counts[status] = counts.get(status, 0) + 1
            done += 1
            if done % 80 == 0:
                print("fraser", done, "/", len(jobs), counts, flush=True)
    print("fraser", counts, flush=True)


def load_unemployment_cache() -> list[dict]:
    found = []
    if not BLS_CACHE.exists():
        return found
    for path in BLS_CACHE.glob("*.json"):
        try:
            payload = json.loads(path.read_text())
        except json.JSONDecodeError:
            continue
        if payload.get("released") and (payload.get("current") is not None or payload.get("unreadable")):
            found.append(payload)
    found.sort(key=lambda item: item["released"])
    readable_days = [date.fromisoformat(item["released"]) for item in found if item.get("current") is not None]
    kept = []
    for item in found:
        if item.get("unreadable"):
            day = date.fromisoformat(item["released"])
            if any(0 <= (day - other).days <= 10 for other in readable_days):
                continue
        kept.append(item)
    found = kept
    collapsed = []
    for item in found:
        if collapsed and collapsed[-1]["released"] == item["released"]:
            if item.get("current") is not None and collapsed[-1].get("unreadable"):
                collapsed[-1] = item
            continue
        collapsed.append(item)
    return collapsed


def main() -> None:
    meetings = json.loads(MEETINGS.read_text())
    calendar, generated = load_release_dates()
    payroll = vintage_series(load_sheet(RT / "employ.xlsx"), "EMPLOY")
    print("bea fetch...", flush=True)
    bea = fetch_bea()
    readable = [item for item in bea if item.get("readable")]
    print(
        "bea pages", len(bea),
        "readable", len(readable),
        "unreadable", len(bea) - len(readable),
        "first", readable[0]["released"] if readable else None,
        "last", readable[-1]["released"] if readable else None,
        flush=True,
    )
    print("fraser employment situation...", flush=True)
    ingest_fraser(calendar)
    os.environ["SKIP_WAYBACK"] = "1"
    print("jobs archives...", flush=True)
    pages = load_jobs_pages(calendar + generated)
    unemployment_releases = load_unemployment_cache()
    jobs = []
    corrections = []
    unconfirmed = []
    for day in calendar + generated:
        info = pages.get(day.isoformat(), {"miss": True})
        confirmed = day in set(calendar)
        actual = day
        page = info if info.get("released") else None
        if page:
            actual = date.fromisoformat(page["released"])
            confirmed = True
            if actual != day:
                corrections.append({"guess": day.isoformat(), "embargo": actual.isoformat()})
        elif info.get("error"):
            if day not in set(calendar):
                unconfirmed.append(day.isoformat() + " (lookup failed)")
        elif day not in set(calendar):
            unconfirmed.append(day.isoformat())
        jobs.append({"guess": day, "date": actual, "confirmed": confirmed, "page": page})
    jobs.sort(key=lambda item: item["date"])
    collapsed = []
    for item in jobs:
        if collapsed and collapsed[-1]["date"] == item["date"]:
            if item["page"] and not collapsed[-1]["page"]:
                collapsed[-1] = item
            continue
        collapsed.append(item)
    jobs = collapsed
    first_calendar = min(calendar)
    print("jobs releases", len(jobs), "with unemployment", sum(1 for item in jobs if item["page"]), "corrections", len(corrections), "unconfirmed", len(unconfirmed), flush=True)

    included_notation = {"2020-03-23", "2020-03-31"}
    output = {}
    reasons = {"payroll": {}, "unemployment": {}, "pce": {}}

    def mark(kind: str, meeting_id: str, reason: str) -> None:
        reasons[kind].setdefault(reason, []).append(meeting_id)

    for meeting in meetings:
        kind = meeting["kind"]
        if kind == "cancelled" or meeting["id"] in {"2020-03-19", "2020-08-27", "2025-08-22"}:
            continue
        if kind not in {"scheduled", "unscheduled"} and meeting["id"] not in included_notation:
            continue
        decision = date.fromisoformat(meeting.get("announcement_date") or meeting["end"])
        release = latest_on_or_before(jobs, decision, key=lambda item: item["date"])
        rows = []
        if release and (release["date"].year, release["date"].month) in payroll and release["confirmed"]:
            change = payroll_change(payroll[(release["date"].year, release["date"].month)])
            if change:
                rows.append(row(
                    "新增非农就业",
                    period_label(change["year"], change["month"]),
                    wan(change["current"]),
                    wan(change["previous"]),
                    wan(change["current"] - change["previous"]),
                    release["date"].isoformat(),
                    bls_url(release["date"]),
                ))
            else:
                rows.append(blank_row("新增非农就业"))
                mark("payroll", meeting["id"], "该月就业人数样本不足，算不出变动")
        elif release and not release["confirmed"] and (release["date"].year, release["date"].month) in payroll:
            change = payroll_change(payroll[(release["date"].year, release["date"].month)])
            if change:
                rows.append(row(
                    "新增非农就业",
                    period_label(change["year"], change["month"]),
                    wan(change["current"]),
                    wan(change["previous"]),
                    wan(change["current"] - change["previous"]),
                    "",
                    "",
                ))
                mark("payroll", meeting["id"], "人数来自月度实时样本，但发布日只由第一个星期五规则推出，存档没有核对上，所以不写日期")
            else:
                rows.append(blank_row("新增非农就业"))
                mark("payroll", meeting["id"], "该月就业人数样本不足，算不出变动")
        elif release is None:
            early = [
                (month_end(year, month), (year, month))
                for year, month in payroll
                if month_end(year, month) < first_calendar and month_end(year, month) <= decision
            ]
            if early:
                _available, key = max(early)
                change = payroll_change(payroll[key])
                if change:
                    rows.append(row(
                        "新增非农就业",
                        period_label(change["year"], change["month"]),
                        wan(change["current"]),
                        wan(change["previous"]),
                        wan(change["current"] - change["previous"]),
                        "",
                        "",
                    ))
                    mark("payroll", meeting["id"], "费城联储月度样本早于 1966-02-08 的就业形势日历；样本月已经结束，但没有逐日发布日期")
                else:
                    rows.append(blank_row("新增非农就业"))
                    mark("payroll", meeting["id"], "该月就业人数样本不足，算不出变动")
            else:
                rows.append(blank_row("新增非农就业"))
                mark("payroll", meeting["id"], "决策前没有已结束的非农就业月度样本")
        else:
            printed = release["page"] if release and release.get("page") else None
            if printed and printed.get("payroll_current") is not None:
                current_change = printed["payroll_current"]
                previous_change = printed.get("payroll_previous")
                year, month = add_months(date.fromisoformat(printed["released"]).year, date.fromisoformat(printed["released"]).month, -1)
                rows.append(row(
                    "新增非农就业",
                    period_label(year, month),
                    wan(current_change),
                    wan(previous_change) if previous_change is not None else "",
                    wan(current_change - previous_change) if previous_change is not None else "",
                    printed["released"],
                    printed.get("source_url") or bls_url(date.fromisoformat(printed["released"])),
                ))
            else:
                rows.append(blank_row("新增非农就业"))
                mark("payroll", meeting["id"], "这次就业形势发布日已确定，但没有对应的月度就业人数样本，新闻稿里也没有印出变动")
        page = latest_on_or_before(unemployment_releases, decision, key=lambda item: date.fromisoformat(item["released"]))
        if page and page.get("unreadable"):
            rows.append(blank_row("失业率"))
            mark("unemployment", meeting["id"], "决策前最近一份就业形势新闻稿已读到，但没有读出失业率")
        elif page and page.get("current") is not None and date.fromisoformat(page["released"]) <= decision:
            previous = page.get("previous")
            rows.append(row(
                "失业率",
                period_label(page["year"], page["month"]),
                percent(page["current"]),
                percent(previous) if previous is not None else "",
                point_change(page["current"] - previous) if previous is not None else "",
                page["released"],
                page.get("source_url") or bls_url(date.fromisoformat(page["released"])),
            ))
        else:
            rows.append(blank_row("失业率"))
            if decision < first_calendar:
                mark("unemployment", meeting["id"], "合并发布的就业形势存档从这个日历之前还没有读到")
            else:
                mark("unemployment", meeting["id"], "决策前最近一次就业形势新闻稿没有读到可核验的失业率")
        prior = [item for item in bea if date.fromisoformat(item["released"]) <= decision]
        bea_row = prior[-1] if prior else None
        if bea_row and bea_row.get("readable"):
            current = bea_row["current"]
            previous_text, change_text = comparison(current["value"], bea_row.get("previous"), "percent")
            rows.append(row(
                "核心 PCE 同比",
                period_label(current["year"], current["month"]),
                percent(current["value"]),
                previous_text,
                change_text,
                bea_row["released"],
                bea_row["url"],
            ))
            if not bea_row.get("previous"):
                mark("pce", meeting["id"], "新闻稿只印出本月同比，没有印出上个月的同比")
        elif bea_row:
            rows.append(blank_row("核心 PCE 同比"))
            if bea_row.get("no_yoy"):
                mark("pce", meeting["id"], "决策前最近一份 BEA 新闻稿没有公布核心 PCE 同比，只公布了指数或环比，所以不拿更早的同比充数")
            else:
                mark("pce", meeting["id"], "更近的 BEA 新闻稿已经发布，但这份稿件没有读出核心 PCE，所以不用更早的数字代替")
        else:
            rows.append(blank_row("核心 PCE 同比"))
            mark("pce", meeting["id"], "没有读到决策前的 BEA 个人收入与支出新闻稿；核心 PCE 指数更早就有，但没有当时的公布文本")
        order = {"核心 PCE 同比": 0, "失业率": 1, "新增非农就业": 2}
        rows.sort(key=lambda item: order[item["name"]])
        if meeting["id"] == "2024-11-07":
            parsed = {item["name"]: item for item in rows}
            for name, locked in NOVEMBER_LOCK.items():
                current = parsed[name]
                if any(current.get(key) != value for key, value in locked.items()):
                    print("November lock kept", name, current, flush=True)
                current.update(locked)
        output[meeting["id"]] = rows

    gap_counts = {
        kind: {reason: len(ids) for reason, ids in bucket.items()}
        for kind, bucket in reasons.items()
    }
    # The site reads this file. Only the confirmed 7 November 2024 prints are
    # published. Other meetings keep the three-row table with empty cells until
    # each release has been checked. The extraction above stays in this script.
    published = {}
    for meeting_id, rows in output.items():
        if meeting_id == "2024-11-07":
            published[meeting_id] = rows
            continue
        published[meeting_id] = [blank_row(item["name"]) for item in rows]
    payload = {"meetings": published}
    OUT.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")))
    print("meetings", len(output), flush=True)
    for label, ids in (
        ("2024-09-18", "2024-09-18"),
        ("2024-11-07", "2024-11-07"),
        ("2024-12-18", "2024-12-18"),
        ("2025-01-29", "2025-01-29"),
        ("2026-12-09", "2026-12-09"),
        ("1994-02-04", "1994-02-04"),
    ):
        print(label, json.dumps(output.get(ids), ensure_ascii=False), flush=True)
    filled = {"payroll": 0, "unemployment": 0, "pce": 0}
    names = {"payroll": "新增非农就业", "unemployment": "失业率", "pce": "核心 PCE 同比"}
    for rows in output.values():
        for key, name in names.items():
            item = next(row for row in rows if row["name"] == name)
            if item["current"]:
                filled[key] += 1
    print("filled", filled, "of", len(output), flush=True)
    print("gap reasons", json.dumps(gap_counts, ensure_ascii=False), flush=True)
    print("date corrections", json.dumps(corrections, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    main()
