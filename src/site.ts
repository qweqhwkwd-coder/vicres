// One place for things that change: the public address, contact email.
// When the own domain is bought, change SITE_URL here (and in astro.config.mjs).
export const SITE_URL = "https://genealogy-victoria.vercel.app";
export const EMAIL = "rivnejew@gmail.com";

// Where archive scans are served from. Today they sit in public/scans/ inside the repo.
// When they move to separate storage (e.g. Cloudflare R2), put that address here, e.g.
// "https://scans.example.com" — nothing else in the site needs to change.
export const SCANS_BASE = "/scans";
