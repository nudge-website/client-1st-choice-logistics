/**
 * Sends every form marked data-status without leaving the page, and shows its
 * sent or failed line. The fields are kept when it fails, so nothing typed is
 * lost. Imported by each form's script; the bundler runs it once.
 *
 * Without script the form posts normally and the handler sends the visitor
 * back to #<status>-sent or #<status>-failed (src/lib/forms.ts).
 *
 * Two things ride along for the board's Tracking & analytics tab (since
 * 2026-11-17). Where this visit came from (its ad click ids and utm values,
 * kept for the visit by the Tracking component as window.__nudgeSource) goes
 * with the form as `nudge_src`, so the saved lead says which ad it belongs to.
 * And a form that went through reports Lead itself, once, marked as one of
 * ours, so no page has to remember to and the counter does not count it twice.
 *
 * 2026-11-30, the client's revisions to the quote form (her item 13: no
 * duplicate submissions, spam protection, clear error messages). Each is opt
 * in, so the other forms behave as before:
 *
 *   input[name=nudge_once]  filled once per page load with a random token, so
 *                           the handler can tell a resend from a new request
 *   input[name=nudge_t]     marks the form for the time trap: the milliseconds
 *                           from page load to send go with it as nudge_t
 *   data-once               the button stays off after a send that worked
 *   novalidate              the page shows its own messages: an invalid send
 *                           fires `nudge:invalid` on the form instead of the
 *                           browser's bubbles, and nothing is sent
 */
type Win = Window & { __nudgeSource?: Record<string, string>; nudgeTrack?: (name: string, data?: Record<string, unknown>) => void };

const loaded = performance.now();
const token = () => {
  try { return crypto.randomUUID(); } catch { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; }
};

document.querySelectorAll<HTMLFormElement>("form[data-status]").forEach((form) => {
  if (form.dataset.bound) return;
  form.dataset.bound = "true";
  const once = form.querySelector<HTMLInputElement>("input[name=nudge_once]");
  if (once && !once.value) once.value = token();
  const timed = Boolean(form.querySelector("input[name=nudge_t]"));
  let sending = false;
  form.addEventListener("submit", async (e) => {
    if (!form.checkValidity()) {
      // Only reached when the form has novalidate: the page shows the messages.
      e.preventDefault();
      form.dispatchEvent(new CustomEvent("nudge:invalid"));
      return;
    }
    e.preventDefault();
    if (sending) return;
    sending = true;
    const id = form.dataset.status;
    const sent = document.getElementById(`${id}-sent`);
    const failed = document.getElementById(`${id}-failed`);
    const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
    if (button) button.disabled = true;
    const w = window as Win;
    const body = new FormData(form);
    if (w.__nudgeSource) body.set("nudge_src", JSON.stringify(w.__nudgeSource));
    if (timed) body.set("nudge_t", String(Math.round(performance.now() - loaded)));
    let ok = false;
    try {
      const res = await fetch(form.action, { method: "POST", body, headers: { accept: "application/json" } });
      ok = res.ok && Boolean((await res.json().catch(() => ({}))).ok);
    } catch {
      ok = false;
    }
    if (sent) sent.hidden = !ok;
    if (failed) failed.hidden = ok;
    if (ok) {
      form.reset();
      try { w.nudgeTrack?.("Lead", { via: "nudge", form: id || "" }); } catch { /* tracking never breaks a form */ }
    }
    const stay = ok && form.dataset.once !== undefined;
    if (button) button.disabled = stay;
    sending = stay;
    if (form.dataset.once !== undefined) (ok ? sent : failed)?.focus?.();
  });
});
