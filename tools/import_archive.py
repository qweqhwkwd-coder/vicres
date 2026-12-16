"""Turn index spreadsheets and transcribed texts into archive data for the site.

The site shows only tables and texts. No scans or photos of documents are published
(Victoria's rule): the "Фото (файл)" column is a working note and is dropped here.

For every case in tools/archive-cases.json:
  - "source": an .xlsx — each sheet becomes a table, with its own columns as in the file;
  - "csv": optional list of {"name": <section name>, "file": <path to .csv>} — more tables;
  - "about": optional {"en": [...], "uk": [...], "pl": [...], "he": [...]} — paragraphs about the case;
  - "texts": optional list of {"title": ..., "file": <path to .txt/.md>} — transcriptions, shown as written;
  - everything is written to src/data/archive/<slug>.json.

Paths are relative to the tools/ folder.
Run from the site folder:  python -X utf8 tools/import_archive.py [slug ...]   (needs openpyxl)
"""
import csv
import json
import sys
from pathlib import Path

import openpyxl

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
CONFIG = HERE / "archive-cases.json"
OUT_DIR = SITE / "src" / "data" / "archive"


def is_photo_col(name):
    """Working columns that point at photos never go to the site."""
    n = name.strip().lower()
    return n.startswith("фото") or n in ("скан", "photo", "file", "файл", "plate")


def clean(v):
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).strip()


def make_table(name, rows):
    rows = [[clean(c) for c in r] for r in rows]
    rows = [r for r in rows if any(r)]
    if not rows:
        return None
    header = rows[0]
    while header and header[-1] == "":
        header.pop()
    keep = [i for i, h in enumerate(header) if not is_photo_col(h)]
    out_rows = []
    for r in rows[1:]:
        r = (r + [""] * len(header))[: len(header)]
        cells = [r[i] for i in keep]
        if any(cells):
            out_rows.append({"c": cells})
    return {"name": name, "columns": [header[i] for i in keep], "rows": out_rows}


def import_case(case):
    slug = case["slug"]
    tables = []

    if case.get("source"):
        wb = openpyxl.load_workbook((HERE / case["source"]).resolve(), read_only=True, data_only=True)
        for ws in wb.worksheets:
            t = make_table(ws.title, ws.iter_rows(values_only=True))
            if t:
                tables.append(t)

    for item in case.get("csv", []):
        with open((HERE / item["file"]).resolve(), encoding="utf-8-sig", newline="") as f:
            t = make_table(item["name"], csv.reader(f))
        if t:
            tables.append(t)

    texts = []
    for item in case.get("texts", []):
        body = (HERE / item["file"]).resolve().read_text(encoding="utf-8").strip()
        texts.append({"title": item["title"], "body": body})

    data = {k: case[k] for k in ("slug", "place", "year", "title", "summary")}
    data.update({
        "archiveRef": case.get("archiveRef", ""),
        "about": case.get("about", {}),
        "texts": texts,
        "tables": tables,
    })
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / f"{slug}.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    total = sum(len(t["rows"]) for t in tables)
    print(f"{slug}: {len(tables)} tables, {total} rows, {len(texts)} texts")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    only = set(sys.argv[1:])
    for case in cfg["cases"]:
        if not only or case["slug"] in only:
            import_case(case)


if __name__ == "__main__":
    main()
