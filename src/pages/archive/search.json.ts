// One small file with every name in every case, for the search box on the Archive page.
import type { APIRoute } from "astro";
import { cases, isPlaceholder } from "../../data/archive";
import { sectionName } from "../../i18n/archive-terms";
import { locales } from "../../i18n/ui";

export const GET: APIRoute = () => {
  const data = {
    cases: cases.map((c) => ({
      slug: c.slug,
      title: c.title,
      sections: c.tables.map((t) => Object.fromEntries(locales.map((l) => [l, sectionName(t.name, l)]))),
    })),
    // [case index, section index, row index, text]
    rows: cases.flatMap((c, ci) =>
      c.tables.flatMap((t, ti) =>
        t.rows.flatMap((r, ri) => (isPlaceholder(r) ? [] : [[ci, ti, ri, r.c.filter((v) => !/^\d+$/.test(v)).join(" · ")]])),
      ),
    ),
  };
  return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json; charset=utf-8" } });
};
