import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { locales, path } from "../i18n/ui";
import { cases } from "../data/archive";

export const GET: APIRoute = async ({ site }) => {
  const pages = ["", "blog/", "archive/", "privacy/", ...cases.map((c) => `archive/${c.slug}/`)];
  const urls: string[] = [];
  for (const l of locales) for (const p of pages) urls.push(new URL(path(l, p), site).href);
  const posts = await getCollection("blog", (p) => !p.data.draft);
  for (const p of posts) urls.push(new URL(path(p.data.lang, `blog/${p.id.split("/").pop()}/`), site).href);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
