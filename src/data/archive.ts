// Archive cases. Each case is one JSON file in src/data/archive/, made by
// tools/import_archive.py from index spreadsheets and transcribed texts
// (list of cases: tools/archive-cases.json). Do not edit the JSON by hand.
// Only tables and texts are published — never scans or photos of documents.
import type { Locale } from "../i18n/ui";

export type ArchiveRow = { c: string[] };
export type ArchiveTable = { name: string; columns: string[]; rows: ArchiveRow[] };
export type ArchiveText = { title: string; body: string };
export type ArchiveCase = {
  slug: string;
  place: Record<Locale, string>;
  year: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  archiveRef: string;
  about: Partial<Record<Locale, string[]>>;
  texts: ArchiveText[];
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

// Paragraphs about the case in this language; falls back to Ukrainian, then English.
export const aboutText = (c: ArchiveCase, lang: Locale): string[] =>
  c.about?.[lang] ?? c.about?.uk ?? c.about?.en ?? [];
