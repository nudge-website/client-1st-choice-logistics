# Website check criteria: 1st-choice-logistics
#
# From clients/1st-choice-logistics/reports/check/before.html
# 1stchoicelogistics.us, grade D, 41/100, checked November 12, 2026
#
# Mark every line. A tick needs "evidence: <what proves it>".
# Anything unmet needs "deferred: <reason>". Both are gated.
# Answered at verify, 2026-12-07, against the local build staged that morning, after the client's revisions of 2026-11-30 (brief.md, "Revisions of 2026-11-30"). Paths are under clients/1st-choice-logistics/. Re-checked after the two fixes of the same day.

## Fix: what they were told the new site would do

### Website Design (worth 13 of 100)

- [x] Real photographs of loads you have moved, or the page removed until there are some. evidence: no gallery route among the 37 served (reports/verify/summary.md); brief.md "Dropped: Photo Gallery (F-06, until real photographs exist)"; its old address redirects to / (site/vercel.json)
      was: Your Photo Gallery page says "Insert photos here.."
- [x] A first phone screen with one sentence on what you do, the quote button and the phone number, and the search box gone. evidence: reports/verify/crops/home-m-top.png (headline, subhead and lede, Request a Freight Quote in the hero, Call 702-946-3700 and Request a Freight Quote in the bottom bar, no search box)
      was: On a phone, the first screen is a logo, an email address, a phone number and a search box

### Speed & Performance (worth 11 of 100)

- [x] Removed, so every page loads only what it uses. evidence: 0 matches for addthis in the 37 built pages
      was: Every page loads a sharing script from AddThis, which has shut down, and it fails

### Website Copy (worth 7 of 100)

- [x] A line about freight: tell us what you need moved and we will come back with a price. evidence: home close band "Tell us about your shipment and our team will review your requirements and follow up with pricing and availability." (reports/verify/home/screenshots/desktop-1440.png); /quote/ "We come back with pricing" (reports/verify/quote/screenshots/desktop-1440.png)
      was: The homepage form asks "Got inquiries about our menu and services?"
- [x] Every service page read through once and corrected. evidence: 0 matches for "deliver manage" or "ship arrange" in the 37 built pages; the service pages rewritten in the client's words on 2026-11-30, read in reports/verify/<service>/screenshots/desktop-1440.png
      was: Several service sentences have a word too many: "deliver manage your shipments", "ship arrange your oversized shipments"
- [x] One plain sentence near the top saying how you move freight, and the Divisions page rewritten to match. evidence: home second section "A boutique freight brokerage that combines personalized attention with the capabilities of a nationwide carrier network." (reports/verify/home/screenshots/desktop-1440.png); /services/ "the reach of a nationwide carrier network behind every shipment" (reports/verify/services/screenshots/desktop-1440.png), which carries the Divisions content per brief.md
      was: The site says both that you have your own drivers and that you arrange loads through partners

### Booking & User Experience (worth 25 of 100)

- [x] One number, 702-946-3700, on every page, and every mention of it tappable. evidence: 0 matches for 415-590 in the 37 built pages; tel:+17029463700 on the header, hero, close band, footer and bottom bar (5 on /, built HTML; reports/verify/crops/home-m-top.png)
      was: Five service pages tell visitors to call 415-590-0211, not the 702 number in your header
- [x] A slim bar along the bottom edge that leaves the headline and the quote button in view. evidence: no cookie panel in the build; the fixed bottom bar holds Call 702-946-3700 and Request a Freight Quote, and the headline and the hero button stay in view above it at 390x844 (reports/verify/crops/home-m-top.png)
      was: A cookie panel covers the lower third of the first phone screen until it is dismissed
- [x] One quote form, the same on every page, asking for origin, destination, ready date, freight type and a phone number. evidence: one form at /quote/ with origin, destination, pickup (ready) date, commodity and equipment, weight, pieces and phone among the fields the client listed on 2026-11-30 (built HTML field names; reports/verify/quote/screenshots/desktop-1440.png); every Request a Freight Quote leads to it
      was: The homepage message form asks for a name, an email and a message, and none of the details a quote needs

### SEO, Local & AI Search (worth 15 of 100)

- [x] A page about millwork and project deliveries: what you protect, how you schedule to the job site, and the regions you run. evidence: /millwork/ with "We understand what is riding on a custom-built delivery", "Products we transport", "How we schedule a project delivery" and "A few of the project lanes we have coordinated" (built HTML h2s; reports/verify/millwork/screenshots/desktop-1440.png)
      was: Millwork and high-end project deliveries are not mentioned on any page
- [ ] One heading that says what you do and where: freight brokerage for expedited, truckload and flatbed loads, from Henderson, Nevada. deferred: the client decided. On 2026-11-30 she made the home heading her own line, "Your Freight. Our Commitment." (brief.md "Revisions of 2026-11-30", promise; direction.md hero row). There is one h1 on every page, and the home page says what and where in its title and structured data ("A woman-owned freight brokerage in Henderson, Nevada")
      was: Your homepage has two main heading tags and both are empty
- [x] Titles that name the service and the place, such as "Hot Shot and Expedited Freight, Henderson NV | 1st Choice Logistics". evidence: one title per route naming the service, e.g. "Expedited & Hot Shot Transportation | 1st Choice Logistics", "Freight Solutions for Direct Shippers | 1st Choice Logistics" (built HTML). The place is in the description and structured data rather than every title since the 2026-11-30 rewrite
      was: The homepage title Google shows is "Logistics | 1st Choice Logistics"
- [x] One location everywhere, Henderson, with the old addresses redirected so nothing that links to them breaks. evidence: 0 of the 37 built pages carry "South San Francisco" (built HTML, 2026-12-07, after the three archived posts were corrected to "Henderson, Nevada", reports/verify/review.md Fixed 2); Henderson is the address in the footer and structured data on every route; site/vercel.json carries 80 permanent redirects from the old addresses, each destination built
      was: Your About page address and your Photo Gallery title still say South San Francisco
- [ ] Either a short piece every month on the freight you actually move, or the dates and the homepage box taken off until there is. deferred: the client decides. The homepage box is gone (reports/verify/home/screenshots/desktop-1440.png); the archive keeps its dates under "These articles are kept as an archive and are not updated" (reports/verify/blog/screenshots/mobile-390.png), per the report's R-05 "[YOU] Decide whether to publish monthly" and brief.md blog row
      was: The blog has 20 posts and the newest is from August 2022

### Reviews, Ratings & Trust (worth 11 of 100)

- [ ] Both pages back to your own content, the hosting cleaned and its passwords changed, and Google told the site is clean. deferred: needs the client. Both pages are the business's own on the new site (reports/verify/industries/screenshots/desktop-1440.png, reports/verify/privacy/screenshots/desktop-1440.png); the hosting ticket, password changes and Search Console review are R-01 [YOU] steps and Search Console access, listed in the report's "What we need from you" and the "needs you" table (Reviews, Ratings & Trust: "The hosting cleaned")
      was: Your Industries page and your Privacy Notice show a Turkish betting site under your address
- [ ] One of the quotes on the homepage, next to the quote button. deferred: the client decided. Two Google reviews are on the home page in "What Our Customers Say" (reports/verify/home/screenshots/desktop-1440.png), placed after the services and millwork in the home order she set on 2026-11-30 (brief.md "Revisions of 2026-11-30", home order), not beside the hero button
      was: The three customer quotes appear only on the About page, under its last heading

### Accessibility (worth 4 of 100)

- [x] A visible label above every field. evidence: every field on /quote/ has a visible label and hint above it (reports/verify/quote/screenshots/desktop-1440.png, mobile-390.png); the homepage no longer carries a form
      was: 4 of the 5 form fields on the homepage have no label a screen reader can announce
- [x] Tap targets at least a fingertip wide and text that passes the contrast minimum. evidence: composited contrast walk on /, /about/, /millwork/, /direct-shippers/ finds no text under the minimum; the one menu link that was, All Industries We Serve, measures 7.25:1 after the fix (reports/verify/review.md Fixed 1); harness tap-target audit 0 high on all 37 routes, with 1 or 2 small inline links at 360 or 390 on seven service pages kept as Medium (reports/verify/summary.md)
      was: 38 of 47 things you can tap on the homepage are smaller than a fingertip, and 9 text samples are hard to read

### Repeat Customers & Follow-up (worth 5 of 100)

- [ ] One reason to leave an email, such as the truck size guide you already made, and a short note to those people when there is something worth saying. deferred: needs the client. R-07 "[YOU] Choose a mailing tool" in month 2, and the report's "needs you" table row Repeat Customers & Follow-up: "A mailing tool, and someone to send the occasional note"
      was: A visitor who is not ready to quote today has no way to hear from you again

### Tracking & Analytics (worth 9 of 100)

- [ ] One Analytics property, owned by you, counting every quote request as a result. deferred: needs the client. One property, G-03J1RDMH3H, is wired through site/src/components/Tracking.astro (tracking.json) with a Lead event, off in test mode until production; confirming it is the client's own and counting a test quote needs Analytics access, R-06 and the "needs you" table row Tracking & Analytics
      was: Three Google Analytics tags fire on every visit: two current properties and the retired old version

## Keep: what already worked and must survive the rebuild

### Website Design (worth 13 of 100)

- [x] Still true: On a laptop, the first screen shows a truck, your name and the quote button together. evidence: reports/verify/crops/home-d-top.png, the van, the logo and Request a Freight Quote in the header and hero at 1440x900

### Speed & Performance (worth 11 of 100)

- [ ] Still true: The homepage drew its main picture in 1.7 seconds on a phone in our test. deferred: measured at deliver. A load time from 127.0.0.1 is not the number the client gets; the same check is re-run on the deployed site. Scroll holds 16.7ms median frames with 0 percent long (reports/verify/review.md, Verified)

### Website Copy (worth 7 of 100)

- [ ] Still true: The About page says what you really offer: you act as the customer's shipping department. deferred: the client decided. She rewrote About in her own words on 2026-11-30 (brief.md "Revisions of 2026-11-30"); it now says "We act as an extension of your team, managing the details so you can focus on running your business." (reports/verify/about/screenshots/desktop-1440.png), the same offer in her wording

### Booking & User Experience (worth 25 of 100)

- [ ] Still true: Get a Free Quote is the first thing under your logo on a phone. deferred: the client decided. She renamed it Request a Freight Quote, and the phone header is now the logo and one menu button (direction.md nav, 2026-11-30); the button is in the hero and in the bar along the bottom edge, both on the first phone screen (reports/verify/crops/home-m-top.png)
- [x] Still true: Your 702 number is tap-to-call in the first phone screen. evidence: Call 702-946-3700 in the bottom bar, tel:+17029463700 (reports/verify/crops/home-m-top.png)

### SEO, Local & AI Search (worth 15 of 100)

- [x] Still true: Every page tells Google your business name, address and phone in structured data. evidence: application/ld+json on all 37 built routes (built HTML)

### Reviews, Ratings & Trust (worth 11 of 100)

- [ ] Still true: Your WBENC, SmartWay and TIA certifications are on the homepage. deferred: the client decided. "Remove TIA Logo and SmartWay ... Only want woman owned" (brief.md); WBENC with its certification number and the Women Owned mark stay on / (reports/verify/home/screenshots/desktop-1440.png, Company Credentials)
- [x] Still true: Three named customers vouch for you on your About page. evidence: Justin Bain, Rob Mccord and Leon Roswess on /about/ with two Google reviews (reports/verify/about/screenshots/desktop-1440.png)

### Accessibility (worth 4 of 100)

- [x] Still true: The page tells screen readers it is in English. evidence: lang="en" on all 37 built routes

### Repeat Customers & Follow-up (worth 5 of 100)

- [x] Still true: Your LinkedIn and Facebook pages are linked from every footer. evidence: footer LinkedIn and Facebook on every route (reports/verify/home/screenshots/desktop-1440.png, about/screenshots/desktop-1440.png)

### Tracking & Analytics (worth 9 of 100)

- [x] Still true: Google Analytics records visits to the site. evidence: site/src/components/Tracking.astro loads gtag with the GA4 id from tracking.json (G-03J1RDMH3H) on the live host; off on staging and local by design (test mode)

20 to fix, 11 to keep, 31 lines in all.
