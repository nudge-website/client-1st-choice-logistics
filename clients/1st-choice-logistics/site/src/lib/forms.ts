/**
 * The one handler every form on the site posts to. Server only: each route
 * under src/pages/api/ is a two line file that names its fields and calls
 * handle().
 *
 * Every lead is saved first, to this site's private Blob store, and only then
 * emailed to site.email through Resend, with the visitor's own address as the
 * reply-to, so answering a lead is pressing reply. Saved first since
 * 2026-11-17, the way landing pages always did (templates/landing/api/lead.js):
 * before, a lead lived only in an email, so one that went astray was gone and
 * the board had nothing to count. The saved lead carries where the visit came
 * from (its ad click ids and utm values, sent by forms-client.ts as
 * `nudge_src`), which is how the board's Tracking & analytics tab knows which
 * ad brought it. src/pages/api/nudge-leads/ hands them to the board.
 *
 * A lead sent from a staging link (a preview deployment) is saved and emailed
 * as before, so a test send still proves the form, but marked as a test: the
 * email's subject starts [Test] and the board counts none of them.
 *
 * It replaced mailto: forms, which opened the visitor's mail app (most never
 * sent from it) and put the address in the page for harvesters.
 *
 * Variables, all server only and all set by the studio, so one setup serves
 * every client (docs/DEPLOYMENT-STANDARD.md, "Forms"):
 *
 *   RESEND_API_KEY         this site's own Resend key, minted for it at deploy
 *   FORMS_FROM             the sender, on the domain verified in Resend
 *   BLOB_READ_WRITE_TOKEN  set by Vercel when the lead store is connected to
 *                          the project (the deploy ledger's lead-store task)
 *
 * Read from process.env when a request arrives, never import.meta.env, which
 * Vite would write into the bundle at build time.
 *
 * It answers JSON to the page's own script (src/lib/forms-client.ts) and, with
 * no script, a 303 back to the page at #<form>-sent or #<form>-failed, which
 * the form's status lines show with :target. It never returns an error's
 * text: what went wrong is logged on Vercel, and the visitor is told to call.
 * The visitor is told it worked when the lead was saved or emailed, because
 * either way it reached the client.
 */
import type { APIContext } from "astro";
import { getEntry } from "astro:content";
import { put } from "@vercel/blob";

/** The longest each field may be. Anything longer is not a person. */
const MAX: Record<string, number> = { name: 200, email: 254, phone: 40, address: 300, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** The status lines a form can point back at, by its hidden `form` field. */
const ANCHORS = new Set(["form", "signup", "report"]);   // add a name here when a page carries another form
/** What a visit's source may carry, from the Tracking component. Anything else is dropped. */
const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid", "ttclid", "msclkid", "ref", "land"];

export interface FormSpec {
  /** The email's subject line, before the sender's name. */
  subject: string;
  /** Every field read, in the order the email lists them. */
  fields: string[];
  required: string[];
}

export const methodNotAllowed = () => new Response(null, { status: 405, headers: { allow: "POST" } });

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, max);

/** The visit's source, as forms-client.ts sent it: known keys only, each capped. */
function readSource(raw: FormDataEntryValue | null): Record<string, string> {
  let given: Record<string, unknown> = {};
  try { given = JSON.parse(String(raw || "{}")) || {}; } catch { given = {}; }
  const out: Record<string, string> = {};
  for (const k of SOURCE_KEYS) if (given[k]) out[k] = clean(given[k], 200);
  return out;
}

/**
 * The staging link is a test, and so is a preview build on any other
 * vercel.app address; the same rule as the page's (Tracking.astro). Unknown
 * is not: a lead wrongly marked as a test would vanish from the board, so this
 * only says test when it knows.
 */
function isTest(ctx: APIContext): boolean {
  const host = (ctx.request.headers.get("x-forwarded-host") || ctx.url.hostname || "").split(":")[0];
  if (/-staging\.vercel\.app$/.test(host)) return true;
  const env = process.env.VERCEL_ENV;
  return (env === "preview" || env === "development") && /\.vercel\.app$/.test(host);
}

/** Where the visit came from, in the client's words, for the email. Empty when it says nothing. */
function described(src: Record<string, string>): string {
  if (src.gclid || src.gbraid || src.wbraid) return `a Google ad${src.utm_campaign ? ` (${src.utm_campaign})` : ""}`;
  if (src.utm_source) return `${src.utm_source}${src.utm_campaign ? `, ${src.utm_campaign}` : ""}`;
  if (src.fbclid) return "Facebook or Instagram";
  if (src.ref) return src.ref;
  return "";
}

/** The lead into the site's own store. False, logged, when it could not be saved; never throws. */
async function save(lead: Record<string, unknown>, key: string): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.error(`form '${key}': no lead store connected (BLOB_READ_WRITE_TOKEN), so the lead was only emailed`);
    return false;
  }
  const created = String(lead.created);
  try {
    await put(`leads/${created.slice(0, 10)}/${created.replace(/[:.]/g, "-")}-${key}.json`, JSON.stringify(lead, null, 2), {
      access: "private", contentType: "application/json", addRandomSuffix: true,
    });
    return true;
  } catch (e) {
    console.error(`form '${key}': lead not saved (${(e as Error).message})`);
    return false;
  }
}

export async function handle(ctx: APIContext, spec: FormSpec): Promise<Response> {
  const json = (ctx.request.headers.get("accept") || "").includes("application/json");
  let anchor = "form";
  const reply = (ok: boolean, status = ok ? 200 : 400) => {
    if (json) {
      return new Response(JSON.stringify({ ok }), { status, headers: { "content-type": "application/json" } });
    }
    // Back to the page it came from, and only ever to this site.
    let path = "/";
    try {
      const ref = new URL(ctx.request.headers.get("referer") || "");
      if (ref.origin === ctx.url.origin) path = ref.pathname;
    } catch { /* no referer: home */ }
    return new Response(null, { status: 303, headers: { location: `${path}#${anchor}-${ok ? "sent" : "failed"}` } });
  };

  let form: FormData;
  try {
    form = await ctx.request.formData();
  } catch {
    return reply(false);
  }
  const a = String(form.get("form") || "");
  if (ANCHORS.has(a)) anchor = a;

  // The hidden field nobody can see. A person leaves it empty; a bot filling
  // every input does not, and is told it worked so it does not try again.
  if (String(form.get("website") || "").trim()) return reply(true);

  const values: Record<string, string> = {};
  for (const f of spec.fields) {
    const v = String(form.get(f) ?? "").trim();
    if (v.length > (MAX[f] ?? 500)) return reply(false);
    values[f] = v;
  }
  if (spec.required.some((f) => !values[f])) return reply(false);
  if (values.email && !EMAIL.test(values.email)) return reply(false);

  const site = (await getEntry("site", "site"))?.data;
  const page = String(form.get("page") || "").slice(0, 200);
  const source = readSource(form.get("nudge_src"));
  const test = isTest(ctx);
  const key = ctx.url.pathname.replace(/^\/api\/|\/$/g, "").replace(/[^a-z0-9-]/gi, "-").slice(0, 40) || "form";

  const created = new Date().toISOString();
  const saved = await save({
    created, form: key, subject: spec.subject,
    ...values, ...(values.email ? { email: values.email.toLowerCase() } : {}),
    page: page || clean(ctx.request.headers.get("referer"), 200),
    source, test,
    country: clean(ctx.request.headers.get("x-vercel-ip-country"), 4),
    region: clean(ctx.request.headers.get("x-vercel-ip-country-region"), 8),
    user_agent: clean(ctx.request.headers.get("user-agent"), 300),
  }, key);

  // site.forms_to when set (the operator asked on 2026-11-26 for quote leads
  // to go to dj@, while info@ stays the address the site shows), else site.email.
  const to = site?.forms_to || site?.email;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM;
  if (!to || !resendKey || !from) {
    console.error(`form '${spec.subject}': not configured (${[!to && "site.forms_to or site.email", !resendKey && "RESEND_API_KEY", !from && "FORMS_FROM"].filter(Boolean).join(", ")})`);
    return saved ? reply(true) : reply(false, 503);
  }

  const who = (values.name || values.email || "").replace(/[\r\n]+/g, " ");
  const came = described(source);
  const text = [
    ...spec.fields.filter((f) => values[f]).map((f) => `${f[0].toUpperCase()}${f.slice(1)}: ${values[f]}`),
    "",
    `Sent from ${site?.name ?? "the website"}${page ? `, ${page}` : ""}${came ? `. They came from ${came}` : ""}. Reply to this email to answer them.`,
    ...(test ? ["", "This was sent from the staging link, so it is a test and is not counted."] : []),
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${resendKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: from.includes("<") ? from : `${site?.name ?? "Website"} <${from}>`,
        to: [to],
        reply_to: values.email || undefined,
        subject: `${test ? "[Test] " : ""}${spec.subject}${who ? `: ${who}` : ""}`.slice(0, 150),
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) {
      console.error(`form '${spec.subject}': Resend answered ${res.status}`);
      return saved ? reply(true) : reply(false, 502);
    }
  } catch (e) {
    console.error(`form '${spec.subject}': could not reach Resend (${(e as Error).name})`);
    return saved ? reply(true) : reply(false, 502);
  }
  return reply(true);
}
