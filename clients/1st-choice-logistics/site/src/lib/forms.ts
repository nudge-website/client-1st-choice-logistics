/**
 * The one handler every form on the site posts to. Server only: each route
 * under src/pages/api/ is a short file that names its fields and calls
 * handle().
 *
 * Every lead is saved first, to this site's private Blob store, and only then
 * emailed to site.forms_to (else site.email) through Resend, with the
 * visitor's own address as the reply-to, so answering a lead is pressing
 * reply. Saved first since 2026-11-17, the way landing pages always did
 * (templates/landing/api/lead.js): before, a lead lived only in an email, so
 * one that went astray was gone and the board had nothing to count. The saved
 * lead carries where the visit came from (its ad click ids and utm values,
 * sent by forms-client.ts as `nudge_src`), which is how the board's Tracking &
 * analytics tab knows which ad brought it. src/pages/api/nudge-leads/ hands
 * them to the board.
 *
 * A lead sent from a staging link (a preview deployment) is saved and emailed
 * as before, so a test send still proves the form, but marked as a test: the
 * email's subject starts [Test] and the board counts none of them.
 *
 * 2026-11-30, the client's revisions to the quote form (her item 13). Five
 * things a form may now opt into through its FormSpec; a form that names none
 * of them behaves exactly as before:
 *
 *   labels/max/subjectFor/valid  readable email lines, per field length caps,
 *                 a subject built from the values, and a rule the required
 *                 list cannot say (total weight unless it is a container)
 *   rows          a repeatable group of inputs (pieces and their dimensions),
 *                 posted as repeated names and joined into readable lines
 *   files         attachments: capped in count and bytes (Vercel refuses a
 *                 request over 4.5MB), saved to the store under lead-files/
 *                 and attached to the email, so operations has them either way.
 *                 Not under leads/, which the board reads as leads, one JSON
 *                 file each, every fifteen minutes
 *   dedupe        a second send of the same request (a double tap, a resend
 *                 after a slow answer) is answered ok and not emailed again: a
 *                 marker in the store, keyed by the page's one time token, or
 *                 by the day and the values when there is none
 *   ack           an acknowledgment to the visitor once the lead is in, which
 *                 never fails the request
 *
 * 2026-12-08, every lead is also a row in a Google Sheet the studio shares
 * with the client, when the site has one (LEADS_SHEET_URL, the web app
 * address of the script in integrations/google-sheets-script.txt). Sent at
 * the same time as the email, never instead of it: the sheet being down
 * costs the row, not the lead.
 *
 * And for every form: a submission faster than a person could type (the
 * `nudge_t` milliseconds forms-client.ts sends, under 3 seconds) is told it
 * worked and dropped, like the honeypot. A form posted with no script sends no
 * `nudge_t` and is not judged by it.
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
 *   LEADS_SHEET_URL        the Google Sheet's web app address, handed over on
 *                          the board's Integrations tab (google-sheets)
 *
 * Read from process.env when a request arrives, never import.meta.env, which
 * Vite would write into the bundle at build time.
 *
 * It answers JSON to the page's own script (src/lib/forms-client.ts) and, with
 * no script, a 303 back to the page at #<form>-sent or #<form>-failed, which
 * the form's status lines show with :target. It never returns an error's
 * text: what went wrong is logged on Vercel, and the visitor is told to call.
 * The visitor is told it worked when the lead was saved, emailed or put in
 * the sheet, because any one of them reached the client.
 */
import type { APIContext } from "astro";
import { getEntry } from "astro:content";
import { put, head } from "@vercel/blob";
import { createHash } from "node:crypto";

/** The longest each field may be. Anything longer is not a person. A spec's `max` adds to it. */
const MAX: Record<string, number> = { name: 200, email: 254, phone: 40, address: 300, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** The status lines a form can point back at, by its hidden `form` field. */
const ANCHORS = new Set(["form", "signup", "report"]);   // add a name here when a page carries another form
/** What a visit's source may carry, from the Tracking component. Anything else is dropped. */
const SOURCE_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid", "ttclid", "msclkid", "ref", "land"];
/** Faster than this from page load to send is a script, not a person. */
const TOO_FAST_MS = 3000;

export interface FormSpec {
  /** The email's subject line, before the sender's name. */
  subject: string;
  /** Every field read, in the order the email lists them. */
  fields: string[];
  required: string[];
  /** The email's line label for a field; a field with none is its key, capitalised. */
  labels?: Record<string, string>;
  /** Length caps for this form's own fields, on top of MAX (500 when neither names one). */
  max?: Record<string, number>;
  /** The whole subject line from the values, in place of `subject: name`. */
  subjectFor?: (values: Record<string, string>) => string;
  /** A rule the required list cannot say. False refuses the send, as a missing field does. */
  valid?: (values: Record<string, string>) => boolean;
  /** A repeatable group of inputs, each posted once per row under the same name, joined into `key`. */
  rows?: { key: string; fields: string[]; max: number; line: (cells: Record<string, string>) => string };
  /** Attachments from one file input. */
  files?: { field: string; maxFiles: number; maxBytes: number; types: string[] };
  /** Answer a repeat of the same request ok without emailing it again. */
  dedupe?: boolean;
  /** An acknowledgment to the visitor's email address once the lead is in. */
  ack?: { subject: string; summary: string[] };
}

export const methodNotAllowed = () => new Response(null, { status: 405, headers: { allow: "POST" } });

const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, max);
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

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

/** A file's name, safe for a store path and an email attachment. */
const safeName = (name: string) => (name.replace(/[^\w.\- ]+/g, "_").replace(/^[.\s]+/, "").slice(-100) || "attachment");

interface Upload { name: string; size: number; type: string; data: Buffer; pathname?: string }

/** Each attachment into the store beside the lead. Never throws; a file not saved is still emailed. */
async function saveFiles(files: Upload[], created: string, key: string): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  for (const f of files) {
    try {
      const r = await put(`lead-files/${created.slice(0, 10)}/${created.replace(/[:.]/g, "-")}-${key}/${f.name}`, f.data, {
        access: "private", contentType: f.type || "application/octet-stream", addRandomSuffix: true,
      });
      f.pathname = r.pathname;
    } catch (e) {
      console.error(`form '${key}': attachment not saved (${(e as Error).message})`);
    }
  }
}

/** Whether this request was already handled. Any doubt (no store, a store error) is no, so a lead is never lost to it. */
async function seen(marker: string): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  try {
    await head(marker);
    return true;
  } catch {
    return false; // BlobNotFoundError is the usual answer; anything else is not worth refusing a lead over
  }
}

async function remember(marker: string, key: string): Promise<void> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  try {
    await put(marker, new Date().toISOString(), { access: "private", contentType: "text/plain", addRandomSuffix: false, allowOverwrite: true });
  } catch (e) {
    console.error(`form '${key}': duplicate marker not written (${(e as Error).message})`);
  }
}

/**
 * The lead as one row of the Google Sheet. The script behind the address
 * (integrations/google-sheets-script.txt) appends it under the column of the
 * same label, adds a column for a label it has not seen, and puts a test lead
 * on its own tab. It answers {"ok":true} once the row is in; anything else,
 * including Google's sign in page when the web app is not open to anyone, is
 * a failure. Logged, never thrown.
 */
async function toSheet(url: string, row: { received: string; test: boolean; columns: [string, string][] }, key: string): Promise<boolean> {
  try {
    // Apps Script answers a POST with a redirect to the result, which fetch
    // follows as a GET; the row is written before the redirect.
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(15000),
    });
    let ok = false;
    try { ok = res.ok && (await res.json())?.ok === true; } catch { ok = false; }
    if (!ok) console.error(`form '${key}': the Google Sheet did not take the lead (${res.status})`);
    return ok;
  } catch (e) {
    console.error(`form '${key}': could not reach the Google Sheet (${(e as Error).name})`);
    return false;
  }
}

async function resend(key: string, payload: Record<string, unknown>, timeout: number): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) console.error(`Resend answered ${res.status}`);
  return res.ok;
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
  // The time trap: sent faster than anyone types. Missing (no script) is not judged.
  const t = String(form.get("nudge_t") ?? "").trim();
  if (t && /^\d+$/.test(t) && Number(t) < TOO_FAST_MS) return reply(true);

  const caps = { ...MAX, ...(spec.max ?? {}) };
  const values: Record<string, string> = {};
  for (const f of spec.fields) {
    const v = String(form.get(f) ?? "").trim();
    if (v.length > (caps[f] ?? 500)) return reply(false);
    values[f] = v;
  }

  // Repeated inputs, one row each: kept when any cell in the row says something.
  if (spec.rows) {
    const cols = spec.rows.fields.map((f) => form.getAll(f).map((v) => (typeof v === "string" ? clean(v, 40) : "")));
    const count = Math.min(spec.rows.max, Math.max(0, ...cols.map((c) => c.length)));
    const lines: string[] = [];
    for (let i = 0; i < count; i++) {
      const cells = Object.fromEntries(spec.rows.fields.map((f, j) => [f, cols[j][i] ?? ""]));
      if (Object.values(cells).some(Boolean)) lines.push(spec.rows.line(cells));
    }
    values[spec.rows.key] = lines.join("\n");
  }

  if (spec.required.some((f) => !values[f])) return reply(false);
  if (values.email && !EMAIL.test(values.email)) return reply(false);
  if (spec.valid && !spec.valid(values)) return reply(false);

  // Attachments: refused whole when over the limits the page states, so
  // nothing arrives half sent. The page checks the same before it sends.
  const uploads: Upload[] = [];
  if (spec.files) {
    const got = form.getAll(spec.files.field).filter((v): v is File => typeof v !== "string" && v.size > 0);
    const total = got.reduce((n, f) => n + f.size, 0);
    if (got.length > spec.files.maxFiles || total > spec.files.maxBytes) return reply(false);
    for (const f of got) {
      const name = safeName(f.name);
      const ext = (name.split(".").pop() || "").toLowerCase();
      if (!spec.files.types.includes(ext)) return reply(false);
      uploads.push({ name, size: f.size, type: f.type, data: Buffer.from(await f.arrayBuffer()) });
    }
  }

  const site = (await getEntry("site", "site"))?.data;
  const page = String(form.get("page") || "").slice(0, 200);
  const source = readSource(form.get("nudge_src"));
  const test = isTest(ctx);
  const key = ctx.url.pathname.replace(/^\/api\/|\/$/g, "").replace(/[^a-z0-9-]/gi, "-").slice(0, 40) || "form";
  const created = new Date().toISOString();

  // The same request twice: the page's one time token when it sent one, else
  // the day and the values, so the same load can still be asked for tomorrow.
  let marker = "";
  if (spec.dedupe) {
    const token = clean(form.get("nudge_once"), 100);
    const basis = token ? `t:${token}` : `v:${created.slice(0, 10)}:${JSON.stringify(values)}:${uploads.map((u) => `${u.name}/${u.size}`).join(",")}`;
    marker = `dedupe/${key}/${createHash("sha256").update(basis).digest("hex")}.txt`;
    if (await seen(marker)) return reply(true);
  }

  await saveFiles(uploads, created, key);
  const saved = await save({
    created, form: key, subject: spec.subject,
    ...values, ...(values.email ? { email: values.email.toLowerCase() } : {}),
    ...(uploads.length ? { files: uploads.map((u) => ({ name: u.name, size: u.size, type: u.type, pathname: u.pathname ?? null })) } : {}),
    page: page || clean(ctx.request.headers.get("referer"), 200),
    source, test,
    country: clean(ctx.request.headers.get("x-vercel-ip-country"), 4),
    region: clean(ctx.request.headers.get("x-vercel-ip-country-region"), 8),
    user_agent: clean(ctx.request.headers.get("user-agent"), 300),
  }, key);
  const done = async () => {
    if (marker) await remember(marker, key);
    return reply(true);
  };

  const label = (f: string) => spec.labels?.[f] ?? `${f[0].toUpperCase()}${f.slice(1)}`;
  const came = described(source);

  // The sheet's row, started now so it is written while the email is sent.
  // Every field is a column whether it was filled in or not, so the first row
  // lays out all of them and later rows line up under the same headings.
  const sheetUrl = process.env.LEADS_SHEET_URL;
  let sheeted: Promise<boolean> = Promise.resolve(false);
  if (sheetUrl) {
    const columns: [string, string][] = spec.fields.map((f) => [label(f), values[f] ?? ""]);
    if (spec.rows && !spec.fields.includes(spec.rows.key)) columns.push([label(spec.rows.key), values[spec.rows.key] ?? ""]);
    if (spec.files) columns.push([label(spec.files.field), uploads.map((u) => u.name).join(", ")]);
    columns.push(["Page", page || clean(ctx.request.headers.get("referer"), 200)], ["Came from", came]);
    sheeted = toSheet(sheetUrl, { received: created, test, columns }, key);
  }

  // site.forms_to when set (the client asked on 2026-11-30 for quote requests
  // to go to quotes@, while info@ stays the address the site shows), else site.email.
  // One address or a list: since 2026-12-08 quotes@ and dj@ both get every
  // lead, and a customer's reply to their acknowledgment reaches both.
  const to = ([] as string[]).concat(site?.forms_to || site?.email || []).map((a) => a.trim()).filter(Boolean);
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM;
  if (!to.length || !resendKey || !from) {
    console.error(`form '${spec.subject}': not configured (${[!to.length && "site.forms_to or site.email", !resendKey && "RESEND_API_KEY", !from && "FORMS_FROM"].filter(Boolean).join(", ")})`);
    const inSheet = await sheeted;
    return saved || inSheet ? done() : reply(false, 503);
  }
  const sender = from.includes("<") ? from : `${site?.name ?? "Website"} <${from}>`;

  const lineFor = (f: string) => (values[f].includes("\n")
    ? `${label(f)}:\n${values[f].split("\n").map((l) => `  ${l}`).join("\n")}`
    : `${label(f)}: ${values[f]}`);
  const who = oneLine(values.name || values.email || "");
  const text = [
    ...spec.fields.filter((f) => values[f]).map(lineFor),
    ...(uploads.length
      ? ["", `${label(spec.files!.field)}: attached to this email${uploads.every((u) => u.pathname) ? ", and saved in the website's lead store" : ""}.`, ...uploads.map((u) => `  ${u.name} (${Math.max(1, Math.round(u.size / 1024))} KB)`)]
      : []),
    "",
    `Sent from ${site?.name ?? "the website"}${page ? `, ${page}` : ""}${came ? `. They came from ${came}` : ""}. Reply to this email to answer them.`,
    ...(test ? ["", "This was sent from the staging link, so it is a test and is not counted."] : []),
  ].join("\n");
  const subject = spec.subjectFor ? oneLine(spec.subjectFor(values)) : `${spec.subject}${who ? `: ${who}` : ""}`;

  let sent = false;
  try {
    sent = await resend(resendKey, {
      from: sender,
      to,
      reply_to: values.email || undefined,
      subject: `${test ? "[Test] " : ""}${subject}`.slice(0, 150),
      text,
      ...(uploads.length ? { attachments: uploads.map((u) => ({ filename: u.name, content: u.data.toString("base64") })) } : {}),
    }, uploads.length ? 25000 : 10000);
    if (!sent) console.error(`form '${spec.subject}': the lead email was refused`);
  } catch (e) {
    console.error(`form '${spec.subject}': could not reach Resend (${(e as Error).name})`);
  }
  // Settled before answering, because Vercel may stop the function once it has.
  const inSheet = await sheeted;
  if (!sent && !saved && !inSheet) return reply(false, 502);

  // The visitor's acknowledgment. Best effort: the lead is in whatever happens here.
  if (spec.ack && values.email && EMAIL.test(values.email)) {
    const summary = spec.ack.summary.filter((f) => values[f]).map((f) => `${label(f)}: ${oneLine(values[f]).slice(0, 160)}`);
    const contact = [site?.phone && `call ${site.phone}`, site?.email && `email ${site.email}`].filter(Boolean).join(" or ");
    const ack = [
      site?.forms?.sent ?? "Thank you. We have received your request.",
      ...(summary.length ? ["", "What you sent:", ...summary] : []),
      "",
      `If anything changes, reply to this email${contact ? `, ${contact}` : ""}.`,
      "",
      site?.name ?? "",
      ...(test ? ["", "This was sent from the staging link, so it is a test."] : []),
    ].join("\n");
    try {
      const ok = await resend(resendKey, {
        from: sender,
        to: [values.email],
        reply_to: to,
        subject: `${test ? "[Test] " : ""}${spec.ack.subject}`.slice(0, 150),
        text: ack,
      }, 10000);
      if (!ok) console.error(`form '${spec.subject}': the acknowledgment was refused`);
    } catch (e) {
      console.error(`form '${spec.subject}': acknowledgment not sent (${(e as Error).name})`);
    }
  }
  return done();
}
