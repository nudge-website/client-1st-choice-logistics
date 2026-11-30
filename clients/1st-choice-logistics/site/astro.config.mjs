// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import icon from "astro-icon";

// The shared base for every client site. Copied in by
// `python3 scripts/sample.py scaffold <slug>`, then the sample adds
// its own icon glyphs below. docs/DEPLOYMENT-STANDARD.md is the binding version
// of everything in here and says what was measured to arrive at it.
//
// Deliberately absent, each for a reason:
//
//   site:       set by the deploy stage from brief capabilities.domain. Astro
//               rejects an empty string, and a placeholder would be byte copied
//               into site/ by `sample.py promote` and ship a wrong canonical
//               URL silently.
//   redirects:  two upstream defects are open against generated redirect routes
//               combined with trailingSlash "always". A redirect a client needs
//               goes in vercel.json, and is checked with curl before it counts.
//
// The adapter major is pinned to the Astro major and they are not independently
// versionable: astro 5 takes @astrojs/vercel ^9, astro 6 takes ^10, astro 7
// takes ^11. Installing the adapter unpinned resolves to ^11 and the install
// fails on the peer dependency.
export default defineConfig({
  // Astro 7 strips whitespace between elements by default ('jsx'), which runs
  // inline words together on the page. true keeps the HTML-aware compression
  // every site was built and approved under; measured on all five clients
  // when the studio moved to Astro 7 (docs/DEPLOYMENT-STANDARD.md).
  compressHTML: true,
  site: "https://www.1stchoicelogistics.us",
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  adapter: vercel(),
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap(),
    // Phosphor, one family, only the glyphs this site uses.
    icon({ include: { ph: ["arrow-right", "arrow-up-right", "envelope-simple", "map-pin", "phone", "list", "x", "file-arrow-down", "truck-fill", "map-pin-plus", "quotes-fill", "truck-trailer", "phone-call", "map-pin-line", "seal-check", "package", "user-circle-check", "lightning", "crane", "train", "presentation-chart", "door",
      // 2026-11-30, the client's revisions: the menus, who we serve, the
      // commitments, credentials, the reworked quote form and the new pages.
      "caret-down", "users-three", "factory", "buildings", "storefront", "hard-hat", "shipping-container", "clock", "chat-circle-dots", "shield-check", "handshake", "map-trifold", "path", "van", "warehouse", "boat", "certificate", "calendar-check", "paperclip", "plus", "trash", "star-fill", "google-logo", "linkedin-logo", "facebook-logo", "anchor", "globe-hemisphere-west", "target", "eye", "heart", "check", "check-circle", "user", "envelope", "headset", "compass", "medal", "scales", "lock", "clock-countdown", "timer", "truck", "cube", "stack", "wrench", "briefcase", "chats", "list-checks", "arrows-clockwise", "flag", "star", "quotes", "identification-badge", "calendar", "ruler", "upload-simple", "file", "x-circle", "warning-circle", "info", "arrow-down", "hammer"] } }),
  ],
});
