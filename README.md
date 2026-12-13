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

## Як додати архівну справу

1. Покласти таблицю (.xlsx) і папку зі сканами в `../sources/<Місто рік тема>/` (таблиця + `скани/`).
   У таблиці перша колонка «Фото (файл)» — ім'я скану, з якого прочитано рядок (рядки нижче беруть той самий скан).
   Кожен аркуш таблиці стає окремим розділом справи, з тими колонками, які в ньому є.
2. Додати справу в `tools/archive-cases.json` (slug, шляхи, назва й опис чотирма мовами).
3. Запустити `python tools/import_archive.py` (потрібні `pip install openpyxl Pillow`).
   Скрипт зменшить скани в `public/scans/<slug>/` і запише дані в `src/data/archive/<slug>.json`.
4. Закомітити й запушити — Vercel опублікує сам.

Сканы зараз лежать у репозиторії. Коли їх стане забагато — перенести у зовнішнє сховище
і змінити одну настройку `SCANS_BASE` у `src/site.ts`.
