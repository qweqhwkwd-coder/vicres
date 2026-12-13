# Victoria Chymshyt — Jewish Genealogy Research

Multilingual site (EN, UKR, PL, HE) built with Astro, hosted on Vercel.

## Run locally

    npm install
    npm run dev        # http://localhost:4321

## Where things live

- Texts for all four languages: `src/i18n/ui.ts`
- Site address and contact email: `src/site.ts` and `astro.config.mjs`
- Blog posts: `src/content/blog/<lang>/<slug>.md` (see `src/content/blog/README.md.txt`)
- Archive records: `src/data/archive.ts`
- Styles: `src/styles/site.css`

## Request form

The form posts to `/api/request`, which emails the request through Resend.
Set these environment variables in the Vercel project:

- `RESEND_API_KEY` — required
- `REQUEST_TO` — optional, defaults to the site email
- `REQUEST_FROM` — optional sender, e.g. `Site <requests@your-domain>` once the domain is verified in Resend

Without `RESEND_API_KEY` the form shows an error with the email address as a fallback.
