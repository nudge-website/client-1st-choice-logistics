import type { APIRoute } from "astro";
import { getEntry } from "astro:content";
import { handle, methodNotAllowed } from "../../../lib/forms";

// The one quote form (brief capabilities.forms, key quote).
//
// 2026-11-30, the client's revisions (her item 13): contact and shipment
// information in her order and with her required fields (company, contact
// name, email, origin, destination, pickup date, equipment, commodity, total
// weight; telephone now optional), the intermodal and drayage details that
// the page shows only when that service is picked, pieces with their own
// dimensions, and attachments. Every request goes to site.forms_to
// (quotes@), with the files attached, and the customer gets an
// acknowledgment. A resend of the same request is not emailed twice.
//
// The email's line labels are the form's own field titles, read from
// quote.yaml, so the email says what the customer was asked.
export const prerender = false;

const FIELDS = [
  "company", "name", "email", "phone",
  "service", "equipment", "origin", "destination", "pickup", "delivery", "commodity", "weight",
  "im_type", "container", "cargo_weight", "available", "chassis",
  "direction", "port", "container_no", "steamship", "lfd", "return_notes",
  "pieces", "message",
];

const MAX: Record<string, number> = {
  company: 200, service: 80, equipment: 80, origin: 200, destination: 200, pickup: 10, delivery: 10,
  commodity: 1000, weight: 60, im_type: 80, container: 20, cargo_weight: 60, available: 10, chassis: 500,
  direction: 20, port: 200, container_no: 40, steamship: 120, lfd: 10, return_notes: 1000, pieces: 2000,
};

const PIECES = ["piece_qty", "piece_length", "piece_width", "piece_height", "piece_weight"];

/** One piece size as a readable line: "2 pieces, 48 x 40 x 60 in (L x W x H), 500 lbs each". */
function pieceLine(c: Record<string, string>): string {
  const parts: string[] = [];
  if (c.piece_qty) parts.push(`${c.piece_qty} ${c.piece_qty === "1" ? "piece" : "pieces"}`);
  if (c.piece_length || c.piece_width || c.piece_height) {
    parts.push(`${c.piece_length || "?"} x ${c.piece_width || "?"} x ${c.piece_height || "?"} in (L x W x H)`);
  }
  if (c.piece_weight) parts.push(`${c.piece_weight} lbs each`);
  return parts.join(", ");
}

export const POST: APIRoute = async (ctx) => {
  const form = (await getEntry("pages", "quote"))?.data.sections.find((s) => s.id === "form");
  const items = form?.items ?? [];
  const labels: Record<string, string> = Object.fromEntries(
    items.filter((it) => it.label && it.title && !it.label.startsWith("_")).map((it) => [it.label as string, it.title as string]),
  );
  labels.pieces = form?.groups.find((g) => g.id === "pieces")?.eyebrow ?? "Pieces and dimensions";
  const options = (key: string) => items.find((it) => it.label === key)?.options ?? [];
  const intermodal = options("service").find((o) => /intermodal/i.test(o)) ?? "Intermodal & Drayage";

  return handle(ctx, {
    subject: "Quote request",
    fields: FIELDS,
    required: ["company", "name", "email", "service", "equipment", "origin", "destination", "pickup", "commodity"],
    labels,
    max: MAX,
    // Total weight, except for a container, whose cargo weight is asked in its own block.
    valid: (v) => (v.service === intermodal ? Boolean(v.cargo_weight || v.weight) : Boolean(v.weight)),
    subjectFor: (v) => `Quote request: ${v.company}, ${v.origin} to ${v.destination}`,
    rows: { key: "pieces", fields: PIECES, max: 20, line: pieceLine },
    // 4MB and 5 files, under Vercel's 4.5MB request limit; the page says so.
    files: { field: "files", maxFiles: 5, maxBytes: 4 * 1024 * 1024, types: ["pdf", "jpg", "jpeg", "png", "heic", "doc", "docx", "xls", "xlsx", "csv"] },
    dedupe: true,
    ack: { subject: "We received your quote request | 1st Choice Logistics", summary: ["origin", "destination", "pickup", "service"] },
  });
};
export const ALL: APIRoute = () => methodNotAllowed();
