"""Turn source spreadsheets and scans into archive data for the site.

For every case in tools/archive-cases.json:
  - each sheet of the .xlsx becomes a table (its own columns, as in the file);
  - the "Фото (файл)" column says which scan a row was read from; rows below inherit it;
  - scans are resized into public/scans/<slug>/ (full/ for reading, thumb/ for the grid);
  - everything is written to src/data/archive/<slug>.json.

Run from the site folder:  python tools/import_archive.py   (needs openpyxl and Pillow)
"""
import json
import re
import sys
from pathlib import Path

import openpyxl
from PIL import Image, ImageOps

HERE = Path(__file__).resolve().parent
SITE = HERE.parent
CONFIG = HERE / "archive-cases.json"
FULL_PX = 2200   # long side of the reading copy; handwriting needs detail
THUMB_PX = 420
PHOTO_COL = "Фото (файл)"
SCAN_RE = re.compile(r"IMG_\d+_\d+(?:[_~]\d+)?\.jpg", re.I)


def key(name):
    """Match file names written slightly differently (IMG_x~2.jpg vs IMG_x_2.jpg)."""
    return name.lower().replace("~", "_")


def clean(v):
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        v = int(v)
    return str(v).strip()


def import_case(case):
    slug = case["slug"]
    src = (HERE / case["source"]).resolve()
    scan_dir = (HERE / case["scans"]).resolve()
    out_img = SITE / "public" / "scans" / slug
    import shutil
    shutil.rmtree(out_img, ignore_errors=True)  # rebuild from scratch so removed scans disappear
    (out_img / "full").mkdir(parents=True, exist_ok=True)
    (out_img / "thumb").mkdir(parents=True, exist_ok=True)

    # Scans: every image in the folder, in file-name order, numbered from 1.
    files = sorted(p for p in scan_dir.iterdir() if p.suffix.lower() in (".jpg", ".jpeg", ".png"))
    scans, index_of = [], {}
    for i, p in enumerate(files, 1):
        name = re.sub(r"[^a-z0-9_-]+", "-", p.stem.lower()) + ".jpg"  # stable: adding a scan never renames others
        full, thumb = out_img / "full" / name, out_img / "thumb" / name
        with Image.open(p) as im:
                im = ImageOps.exif_transpose(im).convert("RGB")
                big = im.copy(); big.thumbnail((FULL_PX, FULL_PX)); big.save(full, "JPEG", quality=78, optimize=True, progressive=True)
                small = im.copy(); small.thumbnail((THUMB_PX, THUMB_PX)); small.save(thumb, "JPEG", quality=72, optimize=True)
        with Image.open(full) as im:
            w, h = im.size
        scans.append({"n": i, "file": p.name, "img": name, "w": w, "h": h})
        index_of[key(p.name)] = i

    # Tables: one per sheet.
    wb = openpyxl.load_workbook(src, read_only=True, data_only=True)
    tables, missing = [], set()
    for ws in wb.worksheets:
        rows = [[clean(c) for c in r] for r in ws.iter_rows(values_only=True)]
        rows = [r for r in rows if any(r)]
        if not rows:
            continue
        header = rows[0]
        while header and header[-1] == "":
            header.pop()
        photo_i = header.index(PHOTO_COL) if PHOTO_COL in header else None
        cols = [h for i, h in enumerate(header) if i != photo_i]
        current, out_rows = None, []
        for r in rows[1:]:
            r = (r + [""] * len(header))[: len(header)]
            if photo_i is not None and r[photo_i]:
                m = SCAN_RE.search(r[photo_i])
                if m:
                    current = index_of.get(key(m.group(0)))
                    if current is None:
                        missing.add(m.group(0))
            cells = [v for i, v in enumerate(r) if i != photo_i]
            if not any(cells):
                continue
            out_rows.append({"c": cells, "s": current})
        tables.append({"name": ws.title, "columns": cols, "rows": out_rows})

    data = {k: case[k] for k in ("slug", "place", "year", "title", "summary")}
    data.update({"archiveRef": case.get("archiveRef", ""), "scans": scans, "tables": tables})
    out = SITE / "src" / "data" / "archive" / f"{slug}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    total = sum(len(t["rows"]) for t in tables)
    print(f"{slug}: {len(scans)} scans, {len(tables)} tables, {total} rows")
    if missing:
        print("  scans named in the table but not found in the folder:", ", ".join(sorted(missing)))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    only = set(sys.argv[1:])
    for case in cfg["cases"]:
        if not only or case["slug"] in only:
            import_case(case)


if __name__ == "__main__":
    main()
