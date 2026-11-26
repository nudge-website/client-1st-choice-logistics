import type { APIRoute } from "astro";
import { handle, methodNotAllowed } from "../../../lib/forms";

// The one quote form (brief capabilities.forms, key quote). The fields are the
// ones the website check's fixed line names: origin, destination, ready date,
// freight type, weight and a phone number, so the first reply can be a price
// rather than a question (finding F-03).
export const prerender = false;
export const POST: APIRoute = (ctx) =>
  handle(ctx, {
    subject: "Quote request",
    fields: ["name", "company", "phone", "email", "origin", "destination", "ready", "freight", "container", "weight", "message"],
    required: ["phone", "origin", "destination", "ready", "freight"],
  });
export const ALL: APIRoute = () => methodNotAllowed();
