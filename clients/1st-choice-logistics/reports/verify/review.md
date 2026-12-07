# Verify review: 1st-choice-logistics

Run 2026-12-07, on the build staged that morning (after the client's revisions of 2026-11-30 and the Review
edits of 2026-11-30, 2026-12-01 and 2026-12-07). Harness: `node scripts/verify.mjs 1st-choice-logistics`
(multi-page grammar, no `--scroll`), a fresh build, 37 routes at 6 viewports.
Totals from the harness, final run after the two fixes: 0 high, 15 medium, 241 low, 0 console errors
(reports/verify/summary.md). The hero rule and the site standard are advisory for this site (built before
2026-11-23 and 2026-11-27): 9 routes' heroes run past a phone's first screen, and 158 standard findings, all
reported, none blocking.

The first pass found two High items the harness did not count: a measured contrast failure and a website check
promise the build broke. The operator answered "Yes, fix both" and they were fixed from this stage by the
CLAUDE.md "Fixing a defect found late" path (a direct change with a comment, build, lint, this harness again
from step 1), as on 2026-11-23; the pipeline's position was not touched. Files changed under site/:

- `src/components/ui/SiteBar.astro`: the hub link's text is `--hub-ink`, the accent darkened 30%
  (color-mix 70% with black, about #714505), at rest and on hover. Measured on the rebuilt site, twice at 1440
  and twice at 390: rgb(113,69,5) on the 10% tint, 7.25:1; about 6.5:1 on the 18% hover tint.
- `src/content/pages/blog/{marketing-your-logistics-business-online,how-logistics-can-benefit-supply-chains,
  the-best-practices-to-prevent-cargo-damage}.yaml`: "South San Francisco, California" is now "Henderson,
  Nevada", one field each. 0 of the 37 built pages carry "South San Francisco".
- `copy.md` re-rendered from the tree (`content.mjs render`, tree 899d85a374b5) so it is not stale.

After the change: `content.mjs check` OK; `npm run build` complete; `lint.py` 0 errors, 7 warnings
(media-weight on large catalogue copies, under the error line, and the template's unused Video preload).

## Findings

- Fixed (was High 1): contrast. "All Industries We Serve", the bolded hub link in the Who We Serve menu (desktop dropdown
  `.dd__hub`, 15px 700, and the phone menu `.bar__hub`, 16px 700), is #a16207 on a 10 percent tint of the same
  amber over white (about #f6efe6): 4.33:1, under the 4.5:1 minimum for text under 18.66px bold. Measured
  twice, at 1440 and at 390, by a composited contrast walk over /, /about/, /millwork/ and /direct-shippers/;
  it is the only text under the minimum on those pages. Came in with the Review edit of 2026-11-30 (e3dbcba,
  "stands out in bold"). Fix: a darker amber for that link only (for example #854d0e, about 6:1 on the same
  tint), keeping the bold and the tint. Component: the site header nav (`patch-check resolve component:SiteHeader`).
  Fixed as above: 7.25:1.
- Fixed (was High 2): a promise broken. The website check told the client "One location everywhere, Henderson"; three
  archived posts still say the business does "logistics in South San Francisco, California":
  site/src/content/pages/blog/the-best-practices-to-prevent-cargo-damage.yaml:29,
  how-logistics-can-benefit-supply-chains.yaml:23, marketing-your-logistics-business-online.yaml:21 (built HTML of
  the three /blog/<slug>/ routes). The posts were carried over word for word on 2026-11-23, after the grep the
  earlier verify relied on. Fix: three yaml fields, the place changed to Henderson, Nevada or dropped
  (`content.mjs set`), no template opened. Fixed as above: Henderson, Nevada in all three, read in the built HTML.
- Medium: harness contrast readings on / (8 and 7 of 120 nodes), /about/ (20), /millwork/ (4 and 3),
  /direct-shippers/ (22). Re-measured with the alpha of every background composited: nothing on those pages is
  under the minimum except High 1. The rest are the heuristic stopping at the first translucent background
  (the dark core values band on /about/, the tinted cards), as in the run of 2026-11-23. Kept as a reading, not
  a defect.
- Medium: tap targets, 1 or 2 under 44x44 at 360 or 390 on /ltl/, /partners/, /expedited/, /trade-shows/,
  /full-truckload/, /flatbed-heavy-haul/, and in the final run /services/ at 390 (each route's report.md;
  /services/ was not touched by the fixes, so its one target is a reading that varies between runs). Small
  inline text links in service cards.
- Medium: on a laptop and desktop the home hero lede's last line ("throughout the") runs to the van's rear edge
  (reports/verify/crops/home-d-top.png). The text stays readable on the scrim; it touches the subject, which
  rule 13 of the standard would not allow on a newer site.
- Medium (advisory, not blocking): the hero runs past a phone's first screen on 9 routes (summary.md hero table,
  captures in reports/verify/hero/): / +312px at 390x664 (lede and Request a Freight Quote below; the bottom
  bar carries the button), /direct-shippers/ +488px, and 41 to 124px on /ltl/, /millwork/, /expedited/,
  /intermodal/, /trade-shows/, /full-truckload/, /flatbed-heavy-haul/. Every one fits on laptop and desktop.
- Low: the site standard, advisory: ground-repeat, lines and desktop-menu on almost every route; spacing,
  phone-duplicate, row-fill and others by route (summary.md). Reported, not fixed: an edit on this site is not
  told about the standard.
- Low: on full-page captures the home hero's words are missing at 1440 (home/screenshots/desktop-1440.png);
  a capture artifact of the rise-in, the settled first screen shows them (crops/home-d-top.png).
- Low: a small truck icon sits at the left edge above the close band on /about/
  (about/screenshots/desktop-1440.png); it is the timeline's truck at rest.
- Low: focus-visible heuristic samples on every route, reconciled by the keyboard walk (summary.md: 38 to 60
  stops per route, 0 missing rings).

## Verified

- 0 console errors on 37 routes at 6 viewports (summary.md).
- The first screens: at 1440 the logo, the van, "Your Freight. Our Commitment.", the subhead, the lede,
  Request a Freight Quote, Explore Our Services and the motto (crops/home-d-top.png); at 390 the headline, the
  subhead, the lede and Request a Freight Quote, with Call 702-946-3700 and the button in the bottom bar
  (crops/home-m-top.png).
- Nav one line at 1440 with two menus, the phone and the button; one menu button at 390 (same captures).
- One accent (amber), one radius, one type family across home, about and direct shippers
  (home, about, direct-shippers desktop-1440.png); every page closes on Request a Freight Quote and the phone.
- Scroll smoothness, Chromium rAF loop over the whole page in 40px steps, twice each, identical: / at 1440
  median 16.7ms, 0.0 percent over 32ms; / at 390 16.7ms, 0.0 percent; /about/ at 1440 16.7ms, 0.0 percent.
- One h1 per page, JSON-LD and lang="en" on all 37 built routes; no 415-590 number and no AddThis anywhere in
  the build; 80 redirects in site/vercel.json, the old gallery address to /.
- The quote form holds origin, destination, pickup and delivery dates, freight (commodity, equipment), weight,
  pieces with dimensions and phone, as the client listed them on 2026-11-30 (quote/screenshots/desktop-1440.png).

## Not verified

- Real phone video decode, autoplay, Low Power Mode, touch scrolling.
- Real client images: generated placeholders still in use (sample.md), the founder photograph to follow.
- The redirects and headers answering on Vercel (checked at the staging link by deploy).
- Where quote requests arrive and the Analytics quote event in production (integrations and tracking).
- Load times on a real phone network; the after score is measured at deliver on the deployed site.
