// Receives the request form and emails it to Victoria through Resend.
// Needs the environment variable RESEND_API_KEY (set in the hosting settings).
// Optional: REQUEST_TO (default rivnejew@gmail.com), REQUEST_FROM (default Resend's test sender).
import type { APIRoute } from "astro";
import { EMAIL } from "../../site";

export const prerender = false;

const LIMITS: Record<string, number> = { name: 120, email: 200, who: 5000, place: 200, years: 100, format: 120, lang: 5 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Light per-instance throttle: at most 5 requests per IP per 10 minutes.
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json(403, { ok: false, error: "origin" });

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json(400, { ok: false, error: "format" });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (typeof data.company === "string" && data.company.trim() !== "") return json(200, { ok: true });

  const f: Record<string, string> = {};
  for (const [k, max] of Object.entries(LIMITS)) {
    const v = typeof data[k] === "string" ? (data[k] as string).trim() : "";
    if (v.length > max) return json(400, { ok: false, error: "too_long", field: k });
    f[k] = v;
  }
  if (!f.name || !EMAIL_RE.test(f.email) || !f.who || data.consent !== true) {
    return json(400, { ok: false, error: "invalid" });
  }

  let ip = "unknown";
  try { ip = clientAddress; } catch {}
  if (tooMany(ip)) return json(429, { ok: false, error: "rate" });

  const key = process.env.RESEND_API_KEY;
  if (!key) return json(503, { ok: false, error: "not_configured" });

  const to = process.env.REQUEST_TO || EMAIL;
  const from = process.env.REQUEST_FROM || "Genealogy site <onboarding@resend.dev>";
  const text = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    `Site language: ${f.lang || "-"}`,
    `Interested in: ${f.format || "-"}`,
    `Town: ${f.place || "-"}`,
    `Years: ${f.years || "-"}`,
    "",
    "Who are we looking for:",
    f.who
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: f.email,
        subject: `New request from the site: ${f.name.replace(/[\r\n]+/g, " ")}`,
        text
      })
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return json(502, { ok: false, error: "send" });
    }
  } catch (e) {
    console.error("Resend fetch failed", e);
    return json(502, { ok: false, error: "send" });
  }
  return json(200, { ok: true });
};
