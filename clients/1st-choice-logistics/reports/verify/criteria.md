# Website check criteria: 1st-choice-logistics
#
# From clients/1st-choice-logistics/reports/check/before.html
# 1stchoicelogistics.us, grade D, 41/100, checked November 12, 2026
#
# Mark every line. A tick needs "evidence: <what proves it>".
# Anything unmet needs "deferred: <reason>". Both are gated.
# Answered at verify, 2026-11-23, against the local build; re-checked the same day after the Review edits of 09:00. Paths are under clients/1st-choice-logistics/.

## Fix: what they were told the new site would do

### Website Design (worth 13 of 100)

- [x] Real photographs of loads you have moved, or the page removed until there are some. evidence: no gallery route among the 18 served (reports/verify/summary.md); brief.md "Dropped: Photo Gallery (F-06, until real photographs exist)". The redirect from its old address is open, see reports/verify/review.md High 1
      was: Your Photo Gallery page says "Insert photos here.."
- [x] A first phone screen with one sentence on what you do, the quote button and the phone number, and the search box gone. evidence: reports/verify/crops/home-m-top.png (headline, one sentence, Get a Free Quote in header and hero, Call 702-946-3700 in the bottom bar, no search box)
      was: On a phone, the first screen is a logo, an email address, a phone number and a search box

### Speed & Performance (worth 11 of 100)

- [x] Removed, so every page loads only what it uses. evidence: grep "addthis" over site/.vercel/output/static, 0 matches
      was: Every page loads a sharing script from AddThis, which has shut down, and it fails

### Website Copy (worth 7 of 100)

- [x] A line about freight: tell us what you need moved and we will come back with a price. evidence: home "What we arrange" lede "Tell us what you need moved and we will come back with a price." (reports/verify/home/screenshots/desktop-1440.png); quote page lede the same (reports/verify/quote/screenshots/desktop-1440.png)
      was: The homepage form asks "Got inquiries about our menu and services?"
- [x] Every service page read through once and corrected. evidence: grep "deliver manage|ship arrange" over the build, 0 matches; six service pages rewritten from site/src/content/pages/*.yaml, read in reports/verify/<service>/screenshots/desktop-1440.png
      was: Several service sentences have a word too many: "deliver manage your shipments", "ship arrange your oversized shipments"
- [x] One plain sentence near the top saying how you move freight, and the Divisions page rewritten to match. evidence: home second section "We are a freight broker, and one person stays on your load." (reports/verify/home/screenshots/desktop-1440.png); services "We do not run trucks of our own. We plan the move, choose the carrier..." (reports/verify/services/screenshots/desktop-1440.png), which carries the Divisions content per brief.md services row
      was: The site says both that you have your own drivers and that you arrange loads through partners

### Booking & User Experience (worth 25 of 100)

- [x] One number, 702-946-3700, on every page, and every mention of it tappable. evidence: grep "415-590" over the build, 0 matches; tel:+17029463700 on the header, hero, close band, footer and bottom bar links (built HTML, every route's desktop-1440.png)
      was: Five service pages tell visitors to call 415-590-0211, not the 702 number in your header
- [x] A slim bar along the bottom edge that leaves the headline and the quote button in view. evidence: no cookie panel in the build (grep, the only "Cookie" string is inside a tracking library); the fixed bottom bar is 52px with Call and Get a Free Quote, and the headline and hero button stay in view above it (reports/verify/crops/home-m-top.png)
      was: A cookie panel covers the lower third of the first phone screen until it is dismissed
- [x] One quote form, the same on every page, asking for origin, destination, ready date, freight type and a phone number. evidence: one form at /quote/ with Picking up from, Delivering to, Ready date, Freight type, Weight, Phone (reports/verify/quote/screenshots/desktop-1440.png); every page's Get a Free Quote leads to it
      was: The homepage message form asks for a name, an email and a message, and none of the details a quote needs

### SEO, Local & AI Search (worth 15 of 100)

- [x] A page about millwork and project deliveries: what you protect, how you schedule to the job site, and the regions you run. evidence: /millwork/ with "What we protect", "Scheduled to the site, not to the truck", "Lanes we have run for projects" (reports/verify/millwork/screenshots/desktop-1440.png). The protection details and a named project await the client (R-04), see review.md Medium 1
      was: Millwork and high-end project deliveries are not mentioned on any page
- [x] One heading that says what you do and where: freight brokerage for expedited, truckload and flatbed loads, from Henderson, Nevada. evidence: one h1 on / (site/.vercel/output/static/index.html, id hero-h) reading "Expedited, truckload and flatbed freight, brokered from Henderson, Nevada." (reports/verify/home/screenshots/desktop-1440.png)
      was: Your homepage has two main heading tags and both are empty
- [x] Titles that name the service and the place, such as "Hot Shot and Expedited Freight, Henderson NV | 1st Choice Logistics". evidence: built titles, e.g. "Freight Broker in Henderson, NV | 1st Choice Logistics" (/), "Freight Services, Henderson NV" (/services/), "Expedited and Hot Shot Freight" (/expedited/), one per route
      was: The homepage title Google shows is "Logistics | 1st Choice Logistics"
- [x] One location everywhere, Henderson, with the old addresses redirected so nothing that links to them breaks. evidence: Henderson is the only address (grep "South San Francisco" over the build, 0 matches; footer on every route); site/vercel.json carries 80 permanent redirects from every old address in source/harvest.json and the 20 old post addresses, each with and without its slash, every destination present in the build (80 of 80, checked 2026-11-23); curled at the staging link per docs/DEPLOYMENT-STANDARD.md (reports/verify/review.md, Fixed 1)
      was: Your About page address and your Photo Gallery title still say South San Francisco
- [ ] Either a short piece every month on the freight you actually move, or the dates and the homepage box taken off until there is. deferred: the client decides. The homepage box is gone (reports/verify/home/screenshots/desktop-1440.png), the dates are kept by the report's own R-05 ("Keep the 20 posts as an archive with their dates. [YOU] Decide whether to publish monthly") and brief.md blog row "Dates shown, no homepage box"; the 18 archived posts now have their own pages (reports/verify/blog/screenshots/mobile-390.png)
      was: The blog has 20 posts and the newest is from August 2022

### Reviews, Ratings & Trust (worth 11 of 100)

- [ ] Both pages back to your own content, the hosting cleaned and its passwords changed, and Google told the site is clean. deferred: needs the client. Both pages are the business's own on the new site (reports/verify/industries/screenshots/desktop-1440.png, reports/verify/privacy/screenshots/desktop-1440.png); the hosting ticket, password changes and Search Console review are R-01 [YOU] steps and Search Console access, listed in the report's "What we need from you" and the "needs you" table (Reviews, Ratings & Trust: "The hosting cleaned")
      was: Your Industries page and your Privacy Notice show a Turkish betting site under your address
- [x] One of the quotes on the homepage, next to the quote button. evidence: Justin Bain's quote beside the hero buttons on / (reports/verify/home/screenshots/desktop-1440.png, crops/home-m-top.png)
      was: The three customer quotes appear only on the About page, under its last heading

### Accessibility (worth 4 of 100)

- [x] A visible label above every field. evidence: every field on /quote/ has a visible label and hint above it (reports/verify/quote/screenshots/desktop-1440.png, mobile-390.png); the homepage no longer carries a form
      was: 4 of the 5 form fields on the homepage have no label a screen reader can announce
- [x] Tap targets at least a fingertip wide and text that passes the contrast minimum. evidence: harness tap-target audit at 360 to 1920 reports 0 high and 0 medium on all 36 routes (reports/verify/summary.md); its only contrast readings, on the lane board of /, /millwork/ and /industries/, score white text against white because the heuristic ignores the card's 4 percent tint, and the real pair is white on about #262321, roughly 15:1 (reports/verify/review.md, "This run")
      was: 38 of 47 things you can tap on the homepage are smaller than a fingertip, and 9 text samples are hard to read

### Repeat Customers & Follow-up (worth 5 of 100)

- [ ] One reason to leave an email, such as the truck size guide you already made, and a short note to those people when there is something worth saying. deferred: needs the client. R-07 "[YOU] Choose a mailing tool" in month 2, and the report's "needs you" table row Repeat Customers & Follow-up: "A mailing tool, and someone to send the occasional note"
      was: A visitor who is not ready to quote today has no way to hear from you again

### Tracking & Analytics (worth 9 of 100)

- [ ] One Analytics property, owned by you, counting every quote request as a result. deferred: needs the client. One property, G-03J1RDMH3H, is wired through site/src/components/Tracking.astro (tracking.json) with a Lead event, off in test mode until production; confirming it is the client's own and counting a test quote needs Analytics access, R-06 and the "needs you" table row Tracking & Analytics
      was: Three Google Analytics tags fire on every visit: two current properties and the retired old version

## Keep: what already worked and must survive the rebuild

### Website Design (worth 13 of 100)

- [x] Still true: On a laptop, the first screen shows a truck, your name and the quote button together. evidence: reports/verify/home/screenshots/desktop-1440.png, truck hero, logo and Get a Free Quote in the first viewport

### Speed & Performance (worth 11 of 100)

- [ ] Still true: The homepage drew its main picture in 1.7 seconds on a phone in our test. deferred: measured at deliver. A load time from 127.0.0.1 is not the number the client gets; the same check is re-run on the deployed site. Scroll holds 16.7ms median frames with 0% long (reports/verify/review.md, Verified)

### Website Copy (worth 7 of 100)

- [x] Still true: The About page says what you really offer: you act as the customer's shipping department. evidence: /about/ "We act as your shipping department." (reports/verify/about/screenshots/desktop-1440.png)

### Booking & User Experience (worth 25 of 100)

- [x] Still true: Get a Free Quote is the first thing under your logo on a phone. evidence: header at 390 holds the logo and Get a Free Quote (reports/verify/crops/home-m-top.png)
- [x] Still true: Your 702 number is tap-to-call in the first phone screen. evidence: hero Call 702-946-3700 and the bottom bar, both tel:+17029463700 (reports/verify/crops/home-m-top.png)

### SEO, Local & AI Search (worth 15 of 100)

- [x] Still true: Every page tells Google your business name, address and phone in structured data. evidence: application/ld+json present on all 18 built routes (grep of site/.vercel/output/static/**/index.html)

### Reviews, Ratings & Trust (worth 11 of 100)

- [ ] Still true: Your WBENC, SmartWay and TIA certifications are on the homepage. deferred: the client decided. "Remove TIA Logo and SmartWay ... Only want woman owned" (brief.md client must avoid, and its proof table "removed at the client's request"); WBENC stays on / (reports/verify/home/screenshots/desktop-1440.png)
- [x] Still true: Three named customers vouch for you on your About page. evidence: Justin Bain, Rob Mccord, Leon Roswess on /about/ (reports/verify/about/screenshots/desktop-1440.png)

### Accessibility (worth 4 of 100)

- [x] Still true: The page tells screen readers it is in English. evidence: `<html lang="en">` on all 18 built routes

### Repeat Customers & Follow-up (worth 5 of 100)

- [x] Still true: Your LinkedIn and Facebook pages are linked from every footer. evidence: site.yaml footer.social printed by SiteFooter.astro on every route (reports/verify/blog-5-strategies-to-recover-time-and-costs-caused-by-global-shipping-disruptions/screenshots/desktop-1440.png and blog/screenshots/mobile-390.png, footer: LinkedIn, Facebook)

### Tracking & Analytics (worth 9 of 100)

- [x] Still true: Google Analytics records visits to the site. evidence: site/src/components/Tracking.astro loads gtag with the GA4 id from tracking.json (G-03J1RDMH3H) on the live host; off on staging and local by design (test mode)

20 to fix, 11 to keep, 31 lines in all.
