# Verify review: 1st-choice-logistics

Re-run 2026-11-23 (after the Review edits of 09:00, the zod pin and lint's image compression). Harness:
`node scripts/verify.mjs 1st-choice-logistics` (multi-page grammar, no `--scroll`), a fresh build, then the
same harness twice more with `--no-build` (once on /, /millwork/, /industries/, /services/ to reproduce the new
mediums, once on all routes so summary.md is whole). 36 routes, 6 viewports each.
Totals: 0 high, 6 medium, 149 low, 0 console errors (reports/verify/summary.md). The lows are the heuristic
focus-visible samples, reconciled by the keyboard walk on every route (0 missing rings, 29 to 49 stops per
route) and kept as low, plus the advisory hero-fit lines below.

## This run: the six harness mediums are a measuring error, not a contrast failure

The 6 mediums are all `contrast ~27/N sampled text nodes` on /, /millwork/ and /industries/, the three pages
that carry the lane board, and they reproduce in both runs. They are new since 05:29 because the lane board
was redesigned in Review at 09:00 (commit ba4f8db, city marks and a route line). 27 is exactly 9 lane cards
times 3 text nodes (the link, its from city, its to city). The card's fill is `rgba(255,255,255,0.04)`
(site/src/components/ui/LaneBoard.astro:134). The vendor audit's `bgOf` stops at the first background with
any alpha and then ignores the alpha (vendor/ui-ux-pro-max-skill/stack/scripts/design-audit.mjs:117), so it
scores white text against white. What is actually painted is a 4 percent white tint over #1c1917, about
#262321, and white on that is roughly 15:1. The from and to cities read clearly in
reports/verify/industries/screenshots/desktop-1440.png, home/screenshots/desktop-1440.png and
millwork/screenshots/desktop-1440.png. Kept as Low below, not fixed: nothing on the page is wrong.

## How the three High findings were closed

The first run of this stage found three High findings (below, Fixed). The operator answered "Yes, fix all
three now" twice. The pipeline was not reset to build between the answers, and a reset alone would have kept
the existing build (KEEP_IF_DONE), so the fixes were made from this stage by the CLAUDE.md "Fixing a defect
found late" path: a direct change with a comment naming what was measured, `npm run build`, lint, then this
harness again from step 1. The pipeline's position was not touched. This is outside rule 7 (stage
independence) and is recorded here so build and deliver can see it. Files changed under `site/`:

- `vercel.json`: 80 permanent redirects (each old address with and without its trailing slash, plus the old
  blog's category, tag, author and paging addresses). Every destination exists in the build (checked: 80 of 80).
- `src/content/pages/blog/*.yaml`: the 18 archived posts, fetched from www.1stchoicelogistics.us/<slug> on
  2026-11-23, words as published, minus "Women and Minority owned" (now "women-owned", the client's instruction
  in brief.md) and two dashes (rule 2). The pictures are each post's own, the catalogue's web copies, in
  `src/assets/blog/`.
- `src/pages/blog/[slug].astro`, `src/components/sections/post-head.astro`, `post-body.astro`: the plain
  article template direction.md names for the blog.
- `src/components/sections/blog-list.astro`: a row links once its post's data exists; linked titles are
  44px tap targets (the first re-run measured 4 to 7 targets under 44x44 at 360 and 390; the final run has 0).
- `src/content.config.ts`, `src/content/site/site.yaml`, `src/components/ui/SiteFooter.astro`: `footer.social`,
  LinkedIn and Facebook from the harvest, printed in every footer.

After the change: `node scripts/content.mjs check` OK; `python3 scripts/lint.py` 0 errors, 6 warnings (5
media-weight on catalogue web copies over 500KB, the largest 1.0MB, under the 2MB error line; 1 video-preload
in the template's unused Video component).

## Findings

- Fixed (was High 1): no redirects from any old address. Now 80 in site/vercel.json, every destination built.
  Vercel applies vercel.json at deploy (the same path the security headers take), so each is still to be
  curled at the staging link (`curl -sI`, docs/DEPLOYMENT-STANDARD.md) before it counts as live.
- Fixed (was High 2): the blog archive linked to nothing. 18 post pages now build and all 18 rows link
  (reports/verify/blog/screenshots/mobile-390.png; each post under reports/verify/blog-<slug>/, e.g.
  blog-5-strategies-to-recover-time-and-costs-caused-by-global-shipping-disruptions/screenshots/desktop-1440.png,
  blog-how-to-choose-communication/screenshots/mobile-390.png).
- Fixed (was High 3): LinkedIn and Facebook were gone. Both now in every footer (same screenshots, footer).
- Medium: Visible bracketed placeholder copy on six pages, all waiting on the client's facts (R-04 asks) and
  filled at Review: millwork "What we protect" items end "[to be confirmed]" and "A project we moved"
  (millwork/screenshots/desktop-1440.png); about "[Destiny's own account ...]"; expedited, full-truckload and
  flatbed-heavy-haul "Lead time" and the permits line; industries "[Further trades ...]"; ltl and trade-shows
  "[To be confirmed whether this is asked on the form]". The four millwork items are not flagged
  `placeholder: true` in millwork.yaml:25-28 although they carry the bracket.
- Medium: Three of the four documents (credit application, bill of lading, claim form) show a Call button
  where a download should be; only the truck size guide downloads (documents/screenshots/desktop-1440.png).
- Medium (advisory, not blocking): the hero runs past the first screen on five pages. This site was built
  before the hero-fit rule of 2026-11-23, so it is reported, not held. Home on phones: +607px at 360x640,
  +507px at 390x664, with the lede and Get a Free Quote below the fold under the fixed bar; it fits on laptop
  and desktop. Millwork, expedited, full-truckload and flatbed-heavy-haul: the head section runs 111 to 410px
  past the screen at every size, with everything in it on screen (the picture beneath runs on). Summary.md,
  hero table, with first-screen captures under reports/verify/hero/. Worth raising at Review: on a phone the
  home page's quote button is the bottom bar, not the hero.
- Medium: Hero headline runs to 5 lines at 390 and 4 at 1440 (crops/home-m-top.png); the wording is the
  brief's mandated heading.
- Low: Harness contrast medium on the lane board of /, /millwork/ and /industries/ (27 nodes per viewport),
  a false reading: it treats the card's 4 percent white tint as solid white. White on the real fill is about
  15:1 (industries/screenshots/desktop-1440.png). See "This run" above.
- Low: In the 5-strategies post the numbered list shows no visible numbers at 1440
  (blog-5-strategies-.../screenshots/desktop-1440.png); the five items read as indented paragraphs with bold leads.
- Low: 3PL page cards "Credit and paperwork" and "Terms in writing" end in a bare arrow link (aria-labelled).
- Low: On full-page phone captures the fixed bottom bar is drawn mid page; a capture artifact, not an overlap.

## Verified

- Zero console errors and zero high harness findings on 36 routes at 6 viewports, in two runs of the
  harness (summary.md); the six mediums are the lane board reading above.
- Home after the 09:00 Review edits: the three step statement with its route line, and the lane board with city
  marks, sit on the grid with one accent and no overlap (home/screenshots/desktop-1440.png).
- Focus visible on every keyboard stop (harness reconciliation line per route, summary.md).
- Scroll smoothness, measured at 05:29 on the build before the 09:00 Review edits (this server would not run
  a frame probe in this pass, so it was not re-measured; the new route line and lane marks animate
  clip-path and transform only, no filter, and switch off for reduced motion: home-how.astro:128,138,
  LaneBoard.astro:204,216,265), Chromium rAF loop over the full page in 40px steps, two runs each, identical: home 1440
  median 16.7ms, 0.0% over 32ms; home 390 16.7ms, 0.0%; millwork 1440 16.7ms, 0.0%; services 390 16.7ms, 0.0%.
- One h1 per page, a title naming service and place, `lang="en"`, JSON-LD on every route (built HTML).
- The post text carries no dash, no "minority", no SmartWay or TIA, and no carrier wording ("our trucks",
  "our drivers", "our fleet"), per direction.md's bans (grep of src/content/pages/blog/, 0 matches).
- Nav one line at 1440, collapsing to logo, Get a Free Quote and a menu at 390; one accent, one radius,
  one type scale; every page closes on Get a Free Quote and Call 702-946-3700.

## Not verified

- The redirects answering on Vercel: curled at the staging link (vercel.json is applied at deploy).
- Real phone video decode, autoplay, Low Power Mode, touch scrolling.
- Real client images: generated placeholders millwork-load, jobsite-arrival, flatbed-desert (sample.md).
- Where quote requests arrive, and the Analytics quote event in production (deploy and tracking).
- Load times on a real phone network; the after score is measured at deliver on the deployed site.
