// Archive cases. Each case is one JSON file in src/data/archive/, made by
// tools/import_archive.py from a spreadsheet + a folder of scans
// (list of cases: tools/archive-cases.json). Do not edit the JSON by hand.
import type { Locale } from "../i18n/ui";
import { SCANS_BASE } from "../site";

export type ArchiveRow = { c: string[]; s: number | null };
export type ArchiveTable = { name: string; columns: string[]; rows: ArchiveRow[] };
export type ArchiveScan = { n: number; file: string; img: string; w: number; h: number };
export type ArchiveCase = {
  slug: string;
  place: Record<Locale, string>;
  year: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  archiveRef: string;
  scans: ArchiveScan[];
  tables: ArchiveTable[];
};

const files = import.meta.glob<ArchiveCase>("./archive/*.json", { eager: true, import: "default" });

export const cases: ArchiveCase[] = Object.values(files).sort(
  (a, b) => a.year.localeCompare(b.year) || a.slug.localeCompare(b.slug),
);

// Rows that only say "not in the register" are placeholders, not people.
export const isPlaceholder = (r: ArchiveRow) => r.c.some((v) => v.startsWith("[відсутній"));

export const recordCount = (c: ArchiveCase) =>
  c.tables.reduce((n, t) => n + t.rows.filter((r) => !isPlaceholder(r)).length, 0);

export const scanUrl = (c: ArchiveCase, n: number, size: "full" | "thumb" = "full") =>
  `${SCANS_BASE}/${c.slug}/${size}/${c.scans[n - 1].img}`;
