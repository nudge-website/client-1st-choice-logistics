# Verify review: 1st-choice-logistics

Run 2026-11-23. Harness: `node scripts/verify.mjs 1st-choice-logistics` (multi-page grammar, no `--scroll`).
18 routes, 6 viewports each. Totals: 0 high, 0 medium, 72 low, 0 console errors (reports/verify/summary.md).
The 72 lows are the heuristic focus-visible samples, reconciled by the keyboard walk on every route
(0 missing rings on 27 to 47 stops per route) and kept as low.

Every route was read at mobile-390 and desktop-1440 (screenshots under reports/verify/<route>/screenshots/),
plus crops at reports/verify/crops/home-m-top.png and home-m-bottom.png.

## Decision

2026-11-23: the operator answered "Yes, fix all three now" to the three High findings below. They are
for build to fix (stage independence: verify does not patch site/). On resume the pipeline was still at
verify with site/ unchanged (no redirects in vercel.json, no blog post routes, no social links), so this
stage ends BLOCKED again for the reset to build. After the fix, verify re-runs from step 1.

## Findings

- High: No redirects from any old address. `site/vercel.json` carries headers only and `site/astro.config.mjs`
  declares no redirects (its own comment says a client's redirect goes in vercel.json). The brief (Pages and
  purpose, "Dropped: Photo Gallery, the South San Francisco page, Set an Appointment and Divisions, each
  redirected"; blog row "TIA and SmartWay posts dropped and redirected"), R-05 ("[NUDGE] Headings, titles,
  structured data and redirects on every page") and check criterion F-09 ("the old addresses redirected so
  nothing that links to them breaks") all commit to them, and the old privacy address `/privacy-notice/`
  (named in R-01) now lives at `/privacy/`. At launch every old link and every Google result for the old
  pages lands on a 404. Reproduced twice: grep of vercel.json and astro.config for `redirects`, both empty.
  Fix at build: a `redirects` array in site/vercel.json from the crawl's old URLs (source/) to their new pages,
  checked with curl.
- High: The blog archive links to nothing. `site/src/content/pages/blog.yaml` gives each of the 18 posts an
  `href` under `/blog/<old slug>/`, and the file's header says the bodies are archived "by build from the
  crawl", and direction.md (blog, row 2) asks for "each post a plain article template". No post page was built
  (site/src/pages has `blog.astro` only; 18 routes served, none under /blog/<slug>/), and the built
  `/blog/index.html` contains 0 `href="/blog/..."` links, so the list renders as plain titles
  (reports/verify/blog/screenshots/desktop-1440.png). The client was promised "the 20 posts kept as an archive
  with their dates" (R-05). Reproduced twice: route list from the harness, grep of the built page.
- High: LinkedIn and Facebook links are gone. Check "keep" criterion: "Your LinkedIn and Facebook pages are
  linked from every footer". The built site contains no linkedin.com or facebook.com link on any page (grep of
  .vercel/output/static, 0 matches, run twice) and site.yaml has no social entry; nothing in the brief or the
  client's answers drops them, and the brief names LinkedIn as their one other channel. The addresses are in the
  harvest: https://www.linkedin.com/company/1st-choice-logistics-llc and https://www.facebook.com/1stchoicelogistics/.
  Fix at build: two fields in site.yaml and the footer prints them (reports/verify/home/screenshots/desktop-1440.png, footer).
- Medium: Visible bracketed placeholder copy on five pages, all flagged `placeholder: true` in the content and
  waiting on the client: millwork "What we protect" four items end "[to be confirmed]" and "A project we moved"
  (reports/verify/millwork/screenshots/desktop-1440.png); about "[Destiny's own account ...]"
  (about/screenshots/desktop-1440.png); expedited, full-truckload and flatbed-heavy-haul "Lead time" and the
  permits line (flatbed-heavy-haul/screenshots/desktop-1440.png); industries "[Further trades ...]"; ltl and
  trade-shows "[To be confirmed whether this is asked on the form]". Not a build defect: these need the client's
  facts (R-04 asks) and are filled at Review. Note the four millwork items are not flagged placeholder in
  millwork.yaml:25-28 although they carry the bracket.
- Medium: Three of the four documents (credit application, bill of lading, claim form) show a Call button where
  a download should be; only the truck size guide downloads (documents/screenshots/desktop-1440.png). The brief's
  documents row asks for all four PDFs "customers already download"; documents.yaml says file names wait on
  the files being collected. Collectable from the old site at build or Review.
- Medium: Hero headline runs to 5 lines at 390 and 4 at 1440 (crops/home-m-top.png, home/screenshots/desktop-1440.png).
  It fits the first viewport with the quote button and phone visible, and the wording is the brief's mandated
  heading, so it stays; noted against the two-line guide.
- Low: 3PL page cards "Credit and paperwork" and "Terms in writing" end in a bare arrow link. They carry
  aria-labels ("Credit and paperwork", "Terms in writing") so they are accessible, but read visually as an
  orphan glyph (partners/screenshots/desktop-1440.png).
- Low: On a full-page phone capture the fixed bottom bar (Call / Get a Free Quote) is drawn at the first
  viewport's bottom edge, over mid page content. That is how a full-page screenshot paints a fixed element, not
  an overlap; the page ends with padding that clears the bar (crops/home-m-bottom.png).

## Verified

- Zero console errors and zero high or medium harness findings on 18 routes at 6 viewports (reports/verify/summary.md).
- Focus visible on every keyboard stop, 27 to 47 stops per route (harness reconciliation line per route, summary.md).
- Scroll smoothness, Chromium rAF loop scrolling the full page in 40px steps, two runs each, identical:
  home 1440 median 16.7ms, 0.0% over 32ms (142 frames); home 390 16.7ms, 0.0% (187); millwork 1440 16.7ms, 0.0% (129);
  services 390 16.7ms, 0.0% (99).
- One h1 per page, one `<title>` naming service and place, `lang="en"`, JSON-LD on all 18 routes (grep of built HTML).
- Nav is one line at 1440 and collapses to logo, Get a Free Quote and a menu button at 390 (home/screenshots/mobile-390.png).
- One accent (amber), one radius, one type scale across all routes; every page closes on a dark decision band with
  Get a Free Quote and Call 702-946-3700 (each route's desktop-1440.png).
- The quote form has a visible label and hint above every field, with origin, destination, ready date, freight
  type, weight and phone (quote/screenshots/desktop-1440.png).
- No AddThis, no 415-590-0211, no "South San Francisco", no SmartWay or TIA in the build (grep, 0 matches).

## Not verified

- Real phone video decode, autoplay, Low Power Mode, touch scrolling.
- Real client images: generated placeholders millwork-load, jobsite-arrival, flatbed-desert (sample.md).
- Where quote requests arrive and the Analytics quote event firing in production (deploy and tracking).
- Load times on a real phone network; the after score is measured at deliver on the deployed site.
