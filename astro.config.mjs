// @ts-check
import { defineConfig } from "astro/config";
import vercel from "@astrojs/vercel";

// Public address of the site. Change it when the own domain is connected.
const SITE_URL = "https://genealogy-victoria.vercel.app";

export default defineConfig({
  site: SITE_URL,
  // Pages are static; only /api/request runs on the server (it sends the email).
  output: "static",
  adapter: vercel(),
  trailingSlash: "ignore",
  // Keep CSS in files: the Content-Security-Policy forbids inline styles.
  build: { inlineStylesheets: "never" },
  i18n: {
    locales: ["en", "uk", "pl", "he"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false }
  },
  devToolbar: { enabled: false },
  telemetry: false
});
