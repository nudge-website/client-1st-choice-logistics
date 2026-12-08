---
slug: "1st-choice-logistics"
delivered: "2026-12-08"
build_output: site/.vercel/output/static   # astro build with the Vercel adapter; the same pages are in site/dist/client
routes:
  - /
  - /services/
  - /expedited/
  - /full-truckload/
  - /flatbed-heavy-haul/
  - /ltl/
  - /intermodal/
  - /trade-shows/
  - /millwork/
  - /industries/
  - /partners/
  - /direct-shippers/
  - /about/
  - /quote/
  - /documents/
  - /blog/
  - /blog/happy-new-year/
  - /blog/wbenc-certified/
  - /blog/cvsa-2022-roadcheck/
  - /blog/new-eldt-regulations/
  - /blog/logistics-partner-networks/
  - /blog/how-to-choose-communication/
  - /blog/4-ways-to-prevent-cargo-damage/
  - /blog/2022-operation-safe-driver-week/
  - /blog/break-safety-week-to-start-august-21st/
  - /blog/how-logistics-can-benefit-supply-chains/
  - /blog/marketing-your-logistics-business-online/
  - /blog/4-factors-affecting-the-price-of-delivery/
  - /blog/the-best-practices-to-prevent-cargo-damage/
  - /blog/3-ways-to-streamline-your-logistic-services/
  - /blog/how-to-choose-a-freight-broker-transparency/
  - /blog/how-to-choose-a-freight-broker-part-ii-customer-service/
  - /blog/logistics-insights-ways-to-streamline-your-delivery-service/
  - /blog/5-strategies-to-recover-time-and-costs-caused-by-global-shipping-disruptions/
  - /terms/
  - /privacy/
  - /do-not-sell/
verified:
  - "0 console errors on 37 routes at 6 viewports (reports/verify/summary.md)"
  - "First screens at 1440 and 390: headline, subhead, lede, Request a Freight Quote; Call 702-946-3700 and the button in the phone bottom bar (reports/verify/crops/home-d-top.png, reports/verify/crops/home-m-top.png)"
  - "Nav one line at 1440 with two menus, the phone and the button; one menu button at 390 (same captures)"
  - "One accent, one radius, one type family across home, about and direct shippers (reports/verify/home, about, direct-shippers screenshots/desktop-1440.png)"
  - "Scroll at 16.7ms median frames, 0.0 percent over 32ms, on / at 1440 and 390 and /about/ at 1440 (reports/verify/review.md, Verified)"
  - "One h1 per page, JSON-LD and lang=en on all 37 built routes; no 415-590 number and no AddThis in the build; 80 redirects in site/vercel.json (reports/verify/review.md, Verified)"
  - "The quote form holds origin, destination, pickup and delivery dates, commodity, equipment, weight, pieces with dimensions and phone (reports/verify/quote/screenshots/desktop-1440.png)"
  - "Live: every route answers on the production deployment and the domain, the security check passes with 0 failing (deploy/ledger.json tasks smoke, security-live, domain-live)"
  - "Live: the homepage draws its largest element in 292 ms on a phone and 268 ms on a laptop, middle of three loads, from a server (reports/check/after-evidence/report.json, finding speed-fast)"
not_verified:
  - "Real phone video decode, autoplay, Low Power Mode, touch scrolling (reports/verify/review.md, Not verified)"
  - "Real client photographs in place of nine generated placeholders, and the founder photograph to follow (sample.md; the Images section below)"
  - "A quote request sent from the live site arriving in the inbox and the Google Sheet, and the Analytics quote event counting in production: not sent, to keep a fake shipment out of their inbox (integrations/google-sheets.json, integrations/resend.json, tracking.json)"
  - "Load times on a real phone network; the after check measured from a server, a best case (reports/check/after.md)"
placeholders:
  - "sprinter-hero-wide, home hero (home-hero), their own Sprinter photograph outpainted wider on the left: a real wide photograph at 2400x1020 or larger"
  - "millwork-load, home millwork split and millwork page: 2400x1340"
  - "jobsite-arrival, millwork page: 1800x1350"
  - "flatbed-desert, flatbed and heavy haul page, home services, industries: 1800x1350"
  - "who-3pl-crossdock, home Who We Serve (3PLs and Freight Forwarders): 1800x1350"
  - "who-shipper-plant, home Who We Serve (Direct Shippers) and direct shippers page: 1800x1350"
  - "drayage-port, intermodal page: 2400x1340"
  - "ltl-dock, LTL page: 2400x1340"
  - "trade-show-load-in, trade shows page: 2400x1340"
fingerprint_row: "none: the cross client fingerprint ledger was removed on 2026-10-02, nothing appended"
vercel_project: "1st-choice-logistics"
root_directory: "clients/1st-choice-logistics/site"
live_url: "https://www.1stchoicelogistics.us"
domain_status: "theirs: www.1stchoicelogistics.us, verified on Vercel; 1stchoicelogistics.us forwards to it (308); production deployment also at https://1st-choice-logistics.vercel.app"
env_vars_set:
  - RESEND_API_KEY
  - FORMS_FROM
  - LEADS_KEY
  - LEADS_SHEET_URL
check_before: "41/100, grade D, clients/1st-choice-logistics/reports/check/before.html (checked 2026-11-12, in house)"
check_after: "74/100, grade B, clients/1st-choice-logistics/reports/check/after.html (checked 2026-12-08 on https://www.1stchoicelogistics.us, in house; client copy after.pdf)"
---

# Delivery: 1st Choice Logistics

## What was built

A 37 route Astro site for a woman-owned freight brokerage in Henderson, Nevada, read as a referral check site for seasoned shipping and millwork project managers: "the open road, one call away", calm premium language leaning to editorial minimalism with full bleed photography. Dials variance 5, motion 5, density 3, light theme, multi-page grammar. Pattern: image-first trust and action (hero, why choose us with the response targets, who we serve as two equal panels, services index, millwork pointer, testimonials, credentials, close), from the studio overlay in the client's own order of 2026-11-30. Signature move: the lane board on industries and millwork, project lanes as route cards that open the quote form with origin and destination filled in, with a truck that drives the timeline rails on scroll. Schibsted Grotesk headings and Instrument Sans body (a refined grotesk, overriding the generated Cormorant and Montserrat pairing), palette warm stone neutral, near black and a gold accent.

## Evidence

- Lint: 0 errors, 7 warnings (`reports/lint.md`): two copy length notes the client's own wording carries, four catalogue images between 508KB and 794KB, and the template video's preload.
- Verify: 0 high, 15 medium, 241 low, 0 console errors over 37 routes at 6 viewports (`reports/verify/summary.md`, `reports/verify/review.md`).
- Screenshots that best show the result:
  - `/`: `reports/verify/crops/home-d-top.png` and `reports/verify/crops/home-m-top.png`
  - `/quote/`: `reports/verify/quote/screenshots/desktop-1440.png` and `reports/verify/quote/screenshots/mobile-390.png`
  - `/millwork/`: `reports/verify/millwork/screenshots/desktop-1440.png`
  - Every other route: `reports/verify/<route>/screenshots/desktop-1440.png` and `mobile-390.png`
- Live site: `reports/check/after-evidence/shots/mobileFold.png` and `desktopFold.jpg`, captured on www.1stchoicelogistics.us on 2026-12-08.
- Deployment: `deploy/ledger.json`, every task done, security 0 failing on the staging link, production and the domain.

## The website check, before and after

The same grader, run in house both times, on the old site on 2026-11-12 and on the live new site on 2026-12-08. The after was graded before the before report was opened.

| Category | Weight | Before | After | Change |
|---|---|---|---|---|
| Website Design | 13 | 35 | 75 | +40 |
| Speed & Performance | 11 | 70 | 90 | +20 |
| Website Copy | 7 | 30 | 80 | +50 |
| Booking & User Experience | 25 | 45 | 80 | +35 |
| SEO, Local & AI Search | 15 | 35 | 80 | +45 |
| Reviews, Ratings & Trust | 11 | 40 | 70 | +30 |
| Accessibility | 4 | 40 | 80 | +40 |
| Repeat Customers & Follow-up | 5 | 20 | 25 | +5 |
| Tracking & Analytics | 9 | 40 | 50 | +10 |
| **Overall** | 100 | **41 (D)** | **74 (B)** | **+33** |

All 20 findings of the before report are gone, confirmed by reading both reports and not only by the diff: the betting pages, the "Insert photos here.." gallery, the 415 number, the empty headings, the cookie panel, AddThis and the South San Francisco address are absent from the live site. The after report raises 8 new findings, each smaller than any before: the second hero button under the phone bar, a generic headline, a long quote form, the 2022 archive, two reviews with no rating, four small tap targets, no email sign up, and no ad tags.

### What the client was promised, and what proves it

From `reports/verify/criteria.md`, read against the live site.

Met:

- Real photographs or the gallery removed: no gallery route; the old address redirects to / (`site/vercel.json`).
- A first phone screen with what you do, the quote button and the phone: `reports/verify/crops/home-m-top.png`; live `reports/check/after-evidence/shots/mobileFold.png`.
- AddThis removed: 0 matches in the 37 built pages; the live network log carries Google Analytics only.
- A line about freight on the close: the home close band and /quote/ "We come back with pricing".
- Service pages corrected: 0 matches for "deliver manage" or "ship arrange".
- One plain sentence on how you move freight: "A boutique freight brokerage that combines personalized attention with the capabilities of a nationwide carrier network."
- One number, 702-946-3700, tappable everywhere: 0 matches for 415-590; tel links on header, hero, close, footer and bottom bar.
- A slim bar along the bottom edge: the phone bar with Call and Request a Freight Quote; no cookie panel.
- One quote form with origin, destination, ready date, freight type and phone: /quote/, every Request a Freight Quote leads there.
- A millwork and project deliveries page: /millwork/.
- Titles naming the service: one per route, for example "Full Truckload Freight, 53 Foot | 1st Choice Logistics" (fetched live).
- One location, Henderson, with old addresses redirected: 0 pages carry South San Francisco; 80 redirects.
- A visible label above every field: /quote/.
- Tap targets and contrast: no text under the minimum after the hub link fix (7.25:1); 4 of 71 tap targets on the live homepage still small, raised as a new low weight finding.

Still open, and who holds each:

- One heading that says what and where: the client decided her own line, "Your Freight. Our Commitment." (2026-11-30). Theirs. The after check notes it as the one generic line on the page.
- A monthly article, or the dates taken off: the homepage box is gone and the archive is labelled as an archive. Publishing monthly is the client's decision (recommendation R-05, theirs). It holds SEO and Repeat Customers back.
- The hacked pages, hosting cleaned, passwords changed, Google told: both pages are their own on the new site, which replaces the old host. The old hosting account, its passwords and Search Console are the client's (R-01, theirs).
- A quote beside the quote button: two Google reviews are on the homepage where the client placed them in her order of 2026-11-30. Theirs, decided. Showing the overall rating and count needs more reviews, which are theirs to ask for.
- A reason to leave an email and a note to those people: needs a mailing tool and someone to send it (R-07, theirs). This is why Repeat Customers moved only 5 points.
- One Analytics property counting every quote request: one property, G-03J1RDMH3H, loads on the live site (network log) and the site sends a lead event on a quote; confirming it is theirs and watching a test quote count needs their Analytics access (R-06, theirs). No Google Ads or Meta tag is on the site because they have given no ad accounts; that holds Tracking at 50.

Kept from the old site: the truck, the name and the quote button together on a laptop; the 702 number tappable in the first phone screen; business details in structured data on every page; three named customers on About; lang=en; LinkedIn and Facebook in every footer; Google Analytics counting visits. The client chose to rename Get a Free Quote to Request a Freight Quote, to rewrite About in her words, and to keep only the WBENC mark (SmartWay and TIA taken off at her request). The old site's 1.7 second load is now 292 ms, measured from a server.

## Images

`node scripts/brand-assets.mjs usage 1st-choice-logistics`, 2026-12-08.

**Used (34).** 24 harvested from their old site (real), 1 brand (the WBENC Women Owned mark), 9 generated placeholders:

- Harvested, real: 21716112626u23589i (services), 2022-break-safety-week, truck-sunset-resized (about, direct shippers, full truckload, home), sprinter-grass-crop1 (expedited), osd-week-2022-3, 2022-road-check-sized, wbec-blog-1500x, 1-truck-guide-thumbnail-1200x (documents), how-to-choose-communication-smaller, trainer-provider-registry, how-to-choose-transparency, new-year-2022-border-ln, how-to-choose-customer-service, how-to-choose-networking-blog, streamline-your-logistics-1, how-to-prevent-cargo-damage-1, price-of-delivery-wp-1, 5-strategies-to-recover-time-and-costs-caused-by-global-ship, the-best-practices-to-prevent-cargo-damage, how-logistics-can-benefit-supply-chains, marketing-your-logistics-business-online, logistics-insights-ways-to-streamline-your-delivery-service, 1 (three posts and expedited), 3 (safe driver week post). The blog images sit on their own posts.
- Brand, real: wbenc-women-owned (about credentials, home trust, footer).
- Generated placeholders: listed with sizes below.

**Their real images not used (48), and why.**

- Logos and seals (main-logo, logo1 NMSDC, logo3 SmartWay, logo4 TIA, wbe-seal-cmyk, the four cropped and full FCL logo files): the site uses a trimmed copy of their logo; the client asked for SmartWay and TIA to come off and only the woman-owned mark to stay; NMSDC was not on her list.
- Flyers, forms and infographics (fcl-info-sunset, fcl-info-sunset-1, about-us, the damage claim, bill of lading and credit application thumbnails and buttons, truck-guide-thumbnail, truck-ref-guide-1st-choice-logistics, trucking-fact, the three National Logistics Day graphics, new-edlt-regulations, osd-week-2022): graphics with text, which a page photograph slot cannot carry; the documents page links the files themselves.
- Banners and stock thumbnails from the old theme (thumb-1230230251, thumb-2514238, donotsell-500px-1, the five 350px thumbs, the two cropped cargo damage banners, mid-img1 to 3, main-img, btm1-img, 2): too small for a full width slot at 342 to 931 pixels, or stock the old theme shipped; the outpainted Sprinter and their truck at sunset were stronger.
- smartway-partner-wp and smartway-partner-wp-small: a strong road photograph, but it is the SmartWay announcement image and the client dropped SmartWay. It could replace flatbed-desert or another road placeholder if she is happy to use it without the logo context.
- south-san-francisco: the old service area map, the wrong city.
- wbec-blog (the full size original of wbec-blog-1500x, which is used), how-to-pick-a-freight-broker-1 (520x347, too small), about-us-jpg (a stock delivery shot): not needed where the site had a better image.
- founder-portrait (1333x2000): not placed; verify lists the founder photograph as still to follow (`reports/verify/review.md`, Not verified). Placing it on About is one Review room change.

**Generated placeholders (9), each to be replaced with a real photograph at least this size.** The client cannot launch these as their own work: every one is illustrative.

| Placeholder | Where it sits | Real photograph |
|---|---|---|
| sprinter-hero-wide | home hero | their own Sprinter photograph, outpainted on the left; a real wide shot at 2400x1020 or larger replaces it |
| millwork-load | home millwork split, /millwork/ | 2400x1340, a millwork or casework load they moved |
| jobsite-arrival | /millwork/ | 1800x1350, a delivery arriving at a job site |
| flatbed-desert | /flatbed-heavy-haul/, home services, /industries/ | 1800x1350, a flatbed or step deck load |
| who-3pl-crossdock | home Who We Serve, 3PLs | 1800x1350, a crossdock or warehouse handoff |
| who-shipper-plant | home Who We Serve, Direct Shippers; /direct-shippers/ | 1800x1350, a shipper's dock or plant |
| drayage-port | /intermodal/ | 2400x1340, a container on a chassis at a port or ramp |
| ltl-dock | /ltl/ | 2400x1340, palletised freight at a dock |
| trade-show-load-in | /trade-shows/ | 2400x1340, an exhibit load in |

Each placeholder carries `data-placeholder="true" data-generated="gemini"` in the markup (the section components under `site/src/components/ui/` and `site/src/components/sections/` that print images).

## Known limits

- A real iPhone and Android must confirm video decode, autoplay, Low Power Mode and touch scrolling.
- Nine heroes run past a phone's first screen (/ by 312px at 390x664; the bottom bar carries the button throughout). The site was built before the hero rule of 2026-11-23, so this is reported, not blocked. On the live homepage at 390x844 the Explore Our Services button sits under the bottom bar until the visitor scrolls.
- The site standard of 2026-11-27 is reported, not blocking, for this site (158 findings, all low, `reports/verify/summary.md`).
- Four catalogue images between 508KB and 794KB ship under the 2MB error line; `node scripts/media.mjs site 1st-choice-logistics` brings them down in place if wanted.
- On a laptop the last line of the hero lede runs onto the van (`reports/verify/crops/home-d-top.png`); readable on the scrim.
- A test quote from the live site has not been sent; the deploy and integration tasks checked the pipe, and sending one is the operator's, with the client warned.
- Speed was measured from a server on a fast link: a best case.

## Handoff

- **Run locally:** `cd clients/1st-choice-logistics/site && npm install && npm run dev`.
- **Hosted:** Vercel project `1st-choice-logistics`, root directory `clients/1st-choice-logistics/site`, built from `nudge-website/client-1st-choice-logistics`. Live at https://www.1stchoicelogistics.us, their own domain, verified on Vercel; the bare 1stchoicelogistics.us forwards to it. Production deployment `dpl_SmCYxjhJZS8gBkGmtoKhWxWGcgwG` (also https://1st-choice-logistics.vercel.app). The staging link, https://1st-choice-logistics-staging.vercel.app, stays and is not indexed. Variables set on the project (names only): RESEND_API_KEY, FORMS_FROM, LEADS_KEY, LEADS_SHEET_URL. Quote requests are saved to the project's lead store before they are emailed and copied to their Google Sheet.
- **Email:** untouched by us. The DNS change at their provider was records for the website only (www CNAME and the apex A records), so their mail records stay exactly as they were.
- **Deploy instruction:** changes go through the board's Review room; staging updates the staging link, the client approves, then production. By hand: `node scripts/deploy.mjs run 1st-choice-logistics` after a commit.
- **Where the words live:** `site/src/content/` as yaml (`site/site.yaml` for the phone, address and actions; `pages/<page>.yaml` per page). Change one field with `node scripts/content.mjs set 1st-choice-logistics <path> <value>`, then `content.mjs render` to refresh `copy.md`, and rebuild.
- **Asking for a change:** wording is `copy`; a section's look is `build` (a patch through `patch-check.mjs`); a page or the action label is `start`; something that contradicts `direction.md` is `sample`. Small changes are made in the Review room as patches; the client's bigger instructions go in as a Big change.
