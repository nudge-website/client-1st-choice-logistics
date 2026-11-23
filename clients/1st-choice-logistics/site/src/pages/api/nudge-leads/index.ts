// GET /api/nudge-leads/?key=...&format=json|csv[&since=YYYY-MM-DD][&tests=1]
//
// Every lead src/lib/forms.ts saved, for the studio: the board's Tracking &
// analytics tab counts them (scripts/analytics.mjs) and an operator can
// download them. The same shape as a landing project's /api/leads
// (templates/landing/api/leads.js), so one reader serves both. Leads sent from
// the staging link are marked as tests and left out unless tests=1.
//
// Protected by LEADS_KEY, a long random value the studio mints and sets on the
// Vercel project (the deploy ledger's env-vars task) and nowhere else. Named
// nudge-leads so it never collides with a form of the client's called leads.
import type { APIRoute } from "astro";
import { list, get } from "@vercel/blob";
import { timingSafeEqual } from "node:crypto";

export const prerender = false;

function allowed(given: string | null): boolean {
  const want = process.env.LEADS_KEY || "";
  if (!want || !given) return false;
  const a = Buffer.from(String(given)), b = Buffer.from(want);
  return a.length === b.length && timingSafeEqual(a, b);
}

const cell = (v: unknown) => {
  const s = String(v ?? "");
  // A leading = + - @ would run as a formula in a spreadsheet: neutralise it.
  const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

type Lead = Record<string, unknown> & { created: string; test?: boolean; source?: Record<string, string> };

async function readAll(since: string): Promise<Lead[]> {
  const blobs: { pathname: string }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: "leads/", cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const wanted = blobs.filter((b) => !since || b.pathname.slice(6, 16) >= since);
  const leads = await Promise.all(wanted.map(async (b) => {
    const r = await get(b.pathname, { access: "private", useCache: false });
    if (!r || r.statusCode !== 200) return null;
    try { return JSON.parse(await new Response(r.stream).text()) as Lead; } catch { return null; }
  }));
  return leads.filter((l): l is Lead => Boolean(l)).sort((a, b) => a.created.localeCompare(b.created));
}

export const GET: APIRoute = async ({ request, url }) => {
  const headers: Record<string, string> = { "cache-control": "no-store", "x-robots-tag": "noindex" };
  if (!allowed(request.headers.get("x-leads-key") || url.searchParams.get("key"))) {
    return new Response(JSON.stringify({ ok: false, error: "key" }), { status: 401, headers: { ...headers, "content-type": "application/json" } });
  }
  const since = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("since") || "") ? String(url.searchParams.get("since")) : "";
  let leads: Lead[];
  try { leads = await readAll(since); } catch (e) {
    console.error("leads read failed", (e as Error).message);
    return new Response(JSON.stringify({ ok: false, error: "store" }), { status: 500, headers: { ...headers, "content-type": "application/json" } });
  }
  if (url.searchParams.get("tests") !== "1") leads = leads.filter((l) => !l.test);

  if (url.searchParams.get("format") === "csv") {
    const keys = ["created", "form", "name", "email", "phone", "message", "page", "country", "region"];
    const src = ["utm_source", "utm_medium", "utm_campaign", "gclid", "fbclid", "ref"];
    const rows = [[...keys, ...src, "test"], ...leads.map((l) => [...keys.map((k) => l[k]), ...src.map((k) => l.source?.[k]), l.test ? "yes" : ""])];
    const day = new Date().toISOString().slice(0, 10);
    return new Response(rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n", {
      status: 200, headers: { ...headers, "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="website-leads-${day}.csv"` },
    });
  }
  return new Response(JSON.stringify({ ok: true, count: leads.length, leads }), { status: 200, headers: { ...headers, "content-type": "application/json" } });
};

export const POST: APIRoute = () => new Response(null, { status: 405, headers: { allow: "GET" } });
