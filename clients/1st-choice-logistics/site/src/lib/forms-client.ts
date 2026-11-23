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
 */
type Win = Window & { __nudgeSource?: Record<string, string>; nudgeTrack?: (name: string, data?: Record<string, unknown>) => void };

document.querySelectorAll<HTMLFormElement>("form[data-status]").forEach((form) => {
  if (form.dataset.bound) return;
  form.dataset.bound = "true";
  form.addEventListener("submit", async (e) => {
    if (!form.checkValidity()) return;
    e.preventDefault();
    const id = form.dataset.status;
    const sent = document.getElementById(`${id}-sent`);
    const failed = document.getElementById(`${id}-failed`);
    const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
    if (button) button.disabled = true;
    const w = window as Win;
    const body = new FormData(form);
    if (w.__nudgeSource) body.set("nudge_src", JSON.stringify(w.__nudgeSource));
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
    if (button) button.disabled = false;
  });
});
