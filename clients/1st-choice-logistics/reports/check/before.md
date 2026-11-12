# Website check: 1stchoicelogistics.us (before)

Source: clients/1st-choice-logistics/reports/check/before.html
Checked November 12, 2026, captured 2026-11-12T08:54:30.578Z.
Grade D, 41 of 100.

> Two pages on your own domain, one of them in your main menu, are showing a Turkish betting site instead of your business.

## Scorecard

| # | Category | Weight | Score | Costing | Working |
|---|---|---|---|---|---|
| 01 | Website Design | 13% | 35 | 2 | 1 |
| 02 | Speed & Performance | 11% | 70 | 1 | 1 |
| 03 | Website Copy | 7% | 30 | 3 | 1 |
| 04 | Booking & User Experience | 25% | 45 | 3 | 2 |
| 05 | SEO, Local & AI Search | 15% | 35 | 5 | 1 |
| 06 | Reviews, Ratings & Trust | 11% | 40 | 2 | 2 |
| 07 | Accessibility | 4% | 40 | 2 | 1 |
| 08 | Repeat Customers & Follow-up | 5% | 20 | 1 | 1 |
| 09 | Tracking & Analytics | 9% | 40 | 1 | 1 |

## Acceptance criteria

Every "fixed, this looks like" line in the report. These are what the new
site is checked against at verify, one by one, with evidence.

### Website Design

- [ ] Real photographs of loads you have moved, or the page removed until there are some.
      _was:_ Your Photo Gallery page says "Insert photos here.."
- [ ] A first phone screen with one sentence on what you do, the quote button and the phone number, and the search box gone.
      _was:_ On a phone, the first screen is a logo, an email address, a phone number and a search box

### Speed & Performance

- [ ] Removed, so every page loads only what it uses.
      _was:_ Every page loads a sharing script from AddThis, which has shut down, and it fails

### Website Copy

- [ ] A line about freight: tell us what you need moved and we will come back with a price.
      _was:_ The homepage form asks "Got inquiries about our menu and services?"
- [ ] Every service page read through once and corrected.
      _was:_ Several service sentences have a word too many: "deliver manage your shipments", "ship arrange your oversized shipments"
- [ ] One plain sentence near the top saying how you move freight, and the Divisions page rewritten to match.
      _was:_ The site says both that you have your own drivers and that you arrange loads through partners

### Booking & User Experience

- [ ] One number, 702-946-3700, on every page, and every mention of it tappable.
      _was:_ Five service pages tell visitors to call 415-590-0211, not the 702 number in your header
- [ ] A slim bar along the bottom edge that leaves the headline and the quote button in view.
      _was:_ A cookie panel covers the lower third of the first phone screen until it is dismissed
- [ ] One quote form, the same on every page, asking for origin, destination, ready date, freight type and a phone number.
      _was:_ The homepage message form asks for a name, an email and a message, and none of the details a quote needs

### SEO, Local & AI Search

- [ ] A page about millwork and project deliveries: what you protect, how you schedule to the job site, and the regions you run.
      _was:_ Millwork and high-end project deliveries are not mentioned on any page
- [ ] One heading that says what you do and where: freight brokerage for expedited, truckload and flatbed loads, from Henderson, Nevada.
      _was:_ Your homepage has two main heading tags and both are empty
- [ ] Titles that name the service and the place, such as "Hot Shot and Expedited Freight, Henderson NV | 1st Choice Logistics".
      _was:_ The homepage title Google shows is "Logistics | 1st Choice Logistics"
- [ ] One location everywhere, Henderson, with the old addresses redirected so nothing that links to them breaks.
      _was:_ Your About page address and your Photo Gallery title still say South San Francisco
- [ ] Either a short piece every month on the freight you actually move, or the dates and the homepage box taken off until there is.
      _was:_ The blog has 20 posts and the newest is from August 2022

### Reviews, Ratings & Trust

- [ ] Both pages back to your own content, the hosting cleaned and its passwords changed, and Google told the site is clean.
      _was:_ Your Industries page and your Privacy Notice show a Turkish betting site under your address
- [ ] One of the quotes on the homepage, next to the quote button.
      _was:_ The three customer quotes appear only on the About page, under its last heading

### Accessibility

- [ ] A visible label above every field.
      _was:_ 4 of the 5 form fields on the homepage have no label a screen reader can announce
- [ ] Tap targets at least a fingertip wide and text that passes the contrast minimum.
      _was:_ 38 of 47 things you can tap on the homepage are smaller than a fingertip, and 9 text samples are hard to read

### Repeat Customers & Follow-up

- [ ] One reason to leave an email, such as the truck size guide you already made, and a short note to those people when there is something worth saying.
      _was:_ A visitor who is not ready to quote today has no way to hear from you again

### Tracking & Analytics

- [ ] One Analytics property, owned by you, counting every quote request as a result.
      _was:_ Three Google Analytics tags fire on every visit: two current properties and the retired old version

## Findings in full

### Website Design (35, worth 13 of 100)

_Does this look like a business worth paying for, on the phone people actually hold?_

**COSTING. Your Photo Gallery page says "Insert photos here.."**

"Take a look at our featured photos below to get an overview of us and how we operate our transportation and logistics services." followed by "Insert photos here..". Unchanged since 19 September 2018 by the sitemap

Observed at https://www.1stchoicelogistics.us/logistics-photo-gallery on 2026-11-12.

It is the designer's note from 2018, still live, and a buyer reads it as a site nobody checks.

Fixed, this looks like: Real photographs of loads you have moved, or the page removed until there are some.

**COSTING. On a phone, the first screen is a logo, an email address, a phone number and a search box**

Text in the first 390 by 844 phone screen: "Menu Get a Free Quote! info@1stchoicelogistics.us 702-946-3700 Search for: A PARTNER YOU". The headline is cut off at the bottom edge

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Most people who look you up after a referral do it on a phone, and the first screen does not tell them what you move or where.

Fixed, this looks like: A first phone screen with one sentence on what you do, the quote button and the phone number, and the search box gone.

**WORKING. On a laptop, the first screen shows a truck, your name and the quote button together**

Desktop first screen: logo, Get a Free Quote bar, phone, the menu and "A PARTNER YOU CAN COUNT ON" over a truck photograph

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Someone at a desk understands what kind of company you are in a second.

### Speed & Performance (70, worth 11 of 100)

_How long does someone wait before they see anything?_

**COSTING. Every page loads a sharing script from AddThis, which has shut down, and it fails**

Console error: "Failed to load resource: net::ERR_NAME_NOT_RESOLVED" for s7.addthis.com/js/300/addthis_widget.js

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Each visit waits on a request that can never succeed.

Fixed, this looks like: Removed, so every page loads only what it uses.

**WORKING. The homepage drew its main picture in 1.7 seconds on a phone in our test**

Largest contentful paint 1,732 ms on a phone and 1,500 ms on a laptop, 58 requests, 2.4 MB. One sample: further samples were refused by the site's firewall. Measured from a server, so a best case

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Speed is the one thing on a site that is expensive to win back later.

### Website Copy (30, worth 7 of 100)

_Does the writing talk about them, or about you?_

**COSTING. The homepage form asks "Got inquiries about our menu and services?"**

"Send Us a Message. Got inquiries about our menu and services? We'd love to hear from you."

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

It is a line left over from a restaurant template, and a shipper reading it wonders who wrote the rest.

Fixed, this looks like: A line about freight: tell us what you need moved and we will come back with a price.

**COSTING. Several service sentences have a word too many: "deliver manage your shipments", "ship arrange your oversized shipments"**

Homepage: "Let our freight specialists deliver manage your shipments safely and on time." Heavy Haul: "Let our logistics personnel ship arrange your oversized shipments now!"

Observed at https://www.1stchoicelogistics.us/logistics-heavy-haul on 2026-11-12.

Small errors on a page about handling freight carefully cost more than they would elsewhere.

Fixed, this looks like: Every service page read through once and corrected.

**COSTING. The site says both that you have your own drivers and that you arrange loads through partners**

Divisions: "Our professional drivers and dispatchers are responsible for monitoring and transporting different kinds of goods". LTL: "arrange the pickup and delivery for your LTL shipment with one of our trusted partners". Full Truckload: "tap into a vast network of carriers"

Observed at https://www.1stchoicelogistics.us/logistics-divisions on 2026-11-12.

Whether you are the carrier or the broker is the first thing a shipper or a reseller needs to know, and the site answers it both ways.

Fixed, this looks like: One plain sentence near the top saying how you move freight, and the Divisions page rewritten to match.

**WORKING. The About page says what you really offer: you act as the customer's shipping department**

"At 1st Choice Logistics, we become an extension of your business by acting as your shipping department" and "Best of all, we will be your single point of contact."

Observed at https://www.1stchoicelogistics.us/logistics-in-south-san-francisco-california on 2026-11-12.

It is the promise a small manufacturer without a logistics team is looking for, in plain words.

### Booking & User Experience (45, worth 25 of 100)

_Can someone on a phone book you right now, in under 10 seconds?_

**COSTING. Five service pages tell visitors to call 415-590-0211, not the 702 number in your header**

"please don't hesitate to reach us at +1-415-590-0211" on Heavy Haul; the same number on LTL, Intermodal, Trade Shows and Divisions. The header, footer, About and Services pages give 702-946-3700

Observed at https://www.1stchoicelogistics.us/logistics-heavy-haul on 2026-11-12.

A shipper reading about heavy haul is the one most ready to call, and they are handed the number from your San Francisco years. If it no longer rings through to you, that call is lost.

Fixed, this looks like: One number, 702-946-3700, on every page, and every mention of it tappable.

**COSTING. A cookie panel covers the lower third of the first phone screen until it is dismissed**

"We value your privacy" panel with Accept All, Customize and Reject All covers 38% of the 390 by 844 phone screen, including where the photo and headline begin

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

The first thing a new visitor does is deal with a privacy question, before they have seen what you do.

Fixed, this looks like: A slim bar along the bottom edge that leaves the headline and the quote button in view.

**COSTING. The homepage message form asks for a name, an email and a message, and none of the details a quote needs**

Fields: First Name, Last Name, Email Address, Message. No pickup, delivery, freight type, weight or phone field. The form posts back to the same page

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Every message that arrives this way needs an email back asking where, when and what before you can price it, and a slow first reply is how a shipper ends up with the next broker.

Fixed, this looks like: One quote form, the same on every page, asking for origin, destination, ready date, freight type and a phone number.

**NOT CHECKED. We could not open the quote form itself**

Not checked, because: The quote form sits in a separate frame, and your site's firewall blocked further visits from us partway through the check, so we could not open it to count its fields..

The page holds one frame, /forms/GetQuote.php. Requests after 08:23 UTC on 12 November returned "Access Denied, GoDaddy Website Firewall"

Observed at https://www.1stchoicelogistics.us/logistics-get-a-free-quote on 2026-11-12.

**WORKING. Get a Free Quote is the first thing under your logo on a phone**

"Get a Free Quote!" bar, 178 by 22 px at 119 px from the top of a 390 by 844 phone screen, linking to /logistics-get-a-free-quote

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

A shipper with a load to move can ask for a price without hunting for it.

**WORKING. Your 702 number is tap-to-call in the first phone screen**

702-946-3700 links to tel:7029463700, 203 by 35 px at 341 px from the top

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Expedited freight is often a phone call made in a hurry, and one tap gets them to you.

### SEO, Local & AI Search (35, worth 15 of 100)

_Can Google and ChatGPT tell what you do and where you are?_

**COSTING. Millwork and high-end project deliveries are not mentioned on any page**

"millwork" appears on 0 of the 83 pages fetched, including all 20 blog posts. On our call you named millwork deliveries in Seattle, Colorado and Portland as the higher-margin work you want more of

Fixed, this looks like: A page about millwork and project deliveries: what you protect, how you schedule to the job site, and the regions you run.

**COSTING. Your homepage has two main heading tags and both are empty**

Two <h1 class=h1_hdng> tags with no text. The heading outline a search engine reads starts with "Stay Connected!"

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

The main heading is one of the strongest hints Google has about what a page is for. Yours tells it nothing, so it falls back on guessing.

Fixed, this looks like: One heading that says what you do and where: freight brokerage for expedited, truckload and flatbed loads, from Henderson, Nevada.

**COSTING. The homepage title Google shows is "Logistics | 1st Choice Logistics"**

<title>Logistics | 1st Choice Logistics</title>. Service pages read "Transportation | Freight Broker", "Trucking Company | LTL" and "Full Truck Load | Heavy Haul"

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

The title is the blue line in a search result. One generic word gives a shipper comparing brokers no reason to click yours.

Fixed, this looks like: Titles that name the service and the place, such as "Hot Shot and Expedited Freight, Henderson NV | 1st Choice Logistics".

**COSTING. Your About page address and your Photo Gallery title still say South San Francisco**

About Us lives at /logistics-in-south-san-francisco-california. Photo Gallery's title is "Trucking Service | Photo Gallery | South San Francisco, California". Every footer gives 2831 St Rose Pkwy, Henderson, NV

Observed at https://www.1stchoicelogistics.us/logistics-in-south-san-francisco-california on 2026-11-12.

Search engines and AI assistants read the address of a page as a claim about where you are, so yours is telling them two different cities.

Fixed, this looks like: One location everywhere, Henderson, with the old addresses redirected so nothing that links to them breaks.

**COSTING. The blog has 20 posts and the newest is from August 2022**

20 posts between 21 July 2020 and 16 August 2022. The homepage's Recent Blog Posts box shows "Break Safety Week to start August 21st, August 16, 2022"

Observed at https://www.1stchoicelogistics.us/logistics-blog on 2026-11-12.

A dated post on the homepage tells a visitor the site has not been looked after for three years, and they wonder what else has not.

Fixed, this looks like: Either a short piece every month on the freight you actually move, or the dates and the homepage box taken off until there is.

**WORKING. Every page tells Google your business name, address and phone in structured data**

LocalBusiness structured data on 80 of the 83 pages fetched, with the Henderson address and 702-946-3700

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

It is how a map listing and an AI answer get your details right without guessing.

### Reviews, Ratings & Trust (40, worth 11 of 100)

_Does anyone else vouch for you where a customer can see it?_

**COSTING. Your Industries page and your Privacy Notice show a Turkish betting site under your address**

Fetched on 12 November 2026: /industries/ has the title "Holiganbet Giriş - Holiganbet Tek Adres - Holiganbet Erişim" and /privacy-notice/ has the title "Kralbet 2026 Güncel Giriş - Kralbet Resmi Adres - Kralbet", both Turkish betting sites. The Industries link in your menu and the Privacy Notice link in your footer both redirect there. A public web archive already had the Industries one on 22 October 2026

Observed at https://www.1stchoicelogistics.us/industries/ on 2026-11-12.

Industries is in your main menu and Privacy Notice is in every footer, so customers, carriers and procurement teams checking you out can land on a gambling site. It usually means someone has access to your hosting, and search engines can flag a site for it.

Fixed, this looks like: Both pages back to your own content, the hosting cleaned and its passwords changed, and Google told the site is clean.

**COSTING. The three customer quotes appear only on the About page, under its last heading**

Homepage text runs Our Services, Recent Blog Posts, Certifications, Send Us a Message, Contact Details. None of the three quotes appears on it

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Your best proof is on a page most visitors never open.

Fixed, this looks like: One of the quotes on the homepage, next to the quote button.

**WORKING. Your WBENC, SmartWay and TIA certifications are on the homepage**

"1st Choice Logistics, is a women-owned logistics company in Henderson, Nevada, that is certified by the following:" with the WBENC, SmartWay Transport Partnership and TIA Member Performance Certified seals

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Supplier diversity programmes and procurement teams look for exactly these, and they are hard to earn.

**WORKING. Three named customers vouch for you on your About page**

Justin Bain, Distribution Manager, Butter London: "The communication and responsiveness of 1st Choice Logistics is heads and shoulders above the industry norm." Also Leon Roswess, Service by Air, and Rob Mccord, Keep Rockin'

Observed at https://www.1stchoicelogistics.us/logistics-in-south-san-francisco-california on 2026-11-12.

A named shipping manager saying you communicate better than anyone is the proof a referral is looking for.

### Accessibility (40, worth 4 of 100)

_Can everyone use this site, including on a small screen?_

**COSTING. 4 of the 5 form fields on the homepage have no label a screen reader can announce**

4 unlabelled inputs of 5; the fields rely on placeholder text such as "First Name*" that disappears when typing starts

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Someone using a screen reader cannot tell which box is which, and anyone can lose track once the placeholder vanishes.

Fixed, this looks like: A visible label above every field.

**COSTING. 38 of 47 things you can tap on the homepage are smaller than a fingertip, and 9 text samples are hard to read**

38 of 47 tap targets under 44 px. 9 of 52 text samples below the contrast minimum; the worst is the orange "Menu" label at 2.01 to 1

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Mis-taps on a phone send people to the wrong page, and low contrast is hard to read outdoors, which is where a lot of freight decisions get made.

Fixed, this looks like: Tap targets at least a fingertip wide and text that passes the contrast minimum.

**WORKING. The page tells screen readers it is in English**

<html lang="en-US">

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Screen readers pronounce the page correctly.

### Repeat Customers & Follow-up (20, worth 5 of 100)

_What happens to the people who aren't ready to book today?_

**COSTING. A visitor who is not ready to quote today has no way to hear from you again**

Homepage text holds no sign-up, guide or rate update. The four PDFs on the Documents page (truck guide, credit application, bill of lading, claim form) download with no contact asked

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Freight buyers often look months before a project ships, and the ones who leave without asking are gone.

Fixed, this looks like: One reason to leave an email, such as the truck size guide you already made, and a short note to those people when there is something worth saying.

**WORKING. Your LinkedIn and Facebook pages are linked from every footer**

linkedin.com/company/1st-choice-logistics-llc and facebook.com/1stchoicelogistics in the footer

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

LinkedIn is where your buyers are, and it is the one place a visitor can follow you today.

### Tracking & Analytics (40, worth 9 of 100)

_If you spent $500 on ads tomorrow, could you tell if it worked?_

**COSTING. Three Google Analytics tags fire on every visit: two current properties and the retired old version**

G-03J1RDMH3H and G-GZ43MMG9EL (Google Analytics 4) and UA-108346307-1 (Universal Analytics, which Google stopped processing in 2024)

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

Your visits are split across accounts, so any number you look at is probably part of the picture.

Fixed, this looks like: One Analytics property, owned by you, counting every quote request as a result.

**NOT CHECKED. We could not tell whether a quote request is counted as a result**

Not checked, because: Seeing whether a quote request is counted means sending one, and we never submit a real business's forms..

The quote form sits in a frame at /forms/GetQuote.php; we did not submit it

**WORKING. Google Analytics records visits to the site**

Google Analytics 4 property G-03J1RDMH3H loaded and sent a hit

Observed at https://www.1stchoicelogistics.us/ on 2026-11-12.

There is history to compare against once the new site is live.

## What it is costing

What this is costing you. Let’s work it out together We can measure your website. We can’t see your traffic, your close rate or what a customer is worth to you, so we haven’t guessed. Tell us and the number below works itself out. People landing on your website in a month Their Google Analytics, or their best guess Of those, how many enquire or book Out of every 100 visitors % Of the people who enquire, how many become customers Out of every 100 enquiries % What a customer is worth on their first visit Average spend, before repeat business $ How much of that we'd expect fixing this to recover ours Our estimate rather than a measurement, and the only number here that's ours. Deliberately conservative. Change it if you disagree. % Fill in the four boxes above and this fills itself in. We’d rather leave this blank than put a made-up traffic number on your screen. Every other tool that shows you “you’re losing $34,000 a year” on the first screen invented it.

## How it was worked out

How we worked this out The quote button is in the right place and the site is quick, which keeps it out of the F band. It is a D and not a C because a hacked page sits in the main menu and the privacy footer, five service pages still send callers to a San Francisco number, the Photo Gallery says "Insert photos here..", and the millwork work you most want more of is not on the site at all. What counts towards the grade Website Design 13% Speed & Performance 11% Website Copy 7% Booking & User Experience 25% SEO, Local & AI Search 15% Reviews, Ratings & Trust 11% Accessibility 4% Repeat Customers & Follow-up 5% Tracking & Analytics 9% Whether someone can book carries the most weight, because that is the only thing on this page that turns into money. Why points alone don’t decide it A handful of things put a ceiling on the grade no matter how well everything else scores: no visible way to book on a phone, no way to book without calling, a dead link in the booking path, or a page that takes over four seconds to appear. Otherwise a site can be technically spotless and score highly while nobody can actually book it. Every ceiling that applied to you is named at the top of this page. Everything we ran, and what happened 13 checks in 13.8 seconds · 100% of the site measured Check Result Took Notes homepage Ran 672ms robots.txt Ran 451ms sitemap.xml Ran 504ms llms.txt Ran 948ms exists=false post-sitemap Ran 460ms page-sitemap Ran 4ms page:/industries Ran 17ms page:/logistics-divisions Ran 983ms page:/1st-choice-logistics-do-not-sell-or-share-my-personal-information Ran 1008ms page:/logistics-expedited Ran 1068ms page:/logistics-contact-us Ran 1084ms cadence Ran 4537ms read datePublished from 20 of 21 posts browser Ran 12951ms 65 requests, 1 errors, LCP 1732ms "use strict";(()=>{var w=.55;function x(e){let{monthlyVisitors:r,enquiryRate:u,closeRate:a,averageValue:o,recoverableShare:t}=e;if(!g(r)||!d(u)||!d(a)||!g(o)||!d(t))return null;let l=t,c=t*w,s=r*u,n=v=>s*v*a,i=n(c),h=n(l),b=y(i*o),f=y(h*o);return{customersLow:p(i),customersHigh:p(h),monthlyLow:b,monthlyHigh:f,yearlyLow:b*12,yearlyHigh:f*12,shareLow:M(c),shareHigh:M(l)}}function y(e){return e===0?0:e 0}function d(e){return typeof e=="number"&&Number.isFinite(e)&&e>0&&e {let t=x(H(e));if(!t){r.innerHTML=u;return}r.innerHTML=[' On your own numbers, that&rsquo;s roughly ',' ',`${m(t.monthlyLow)}&ndash;${m(t.monthlyHigh)}`,' a month ',' ',`${t.customersLow}&ndash;${t.customersHigh} extra customers a month &middot; `,`${m(t.yearlyLow)}&ndash;${m(t.yearlyHigh)} a year `,' ',"A range, not a number &mdash; we&rsquo;re estimating your business from the outside, and a ","precise figure would be pretending otherwise. Change any input above and this moves with it. "].join("")};for(let t of e.values())t.addEventListener("input",a);a()}function A(){let e=[...document.querySelectorAll("[data-nav]")];if(e.length===0)return;let r=[...new Set(e.map(s=>{var n;return(n=s.dataset.nav)!=null?n:""}))].filter(Boolean),u=r.map(s=>document.getElementById(s)).filter(s=>s!==null);if(u.length===0)return;let a=new Map,o=["bg-brand-soft","font-semibold","text-brand"],t=["text-ink-soft"],l=s=>{for(let n of e){let i=n.dataset.nav===s;n.classList.toggle(o[0],i),n.classList.toggle(o[1],i),n.classList.toggle(o[2],i),n.classList.toggle(t[0],!i),i?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")}},c=new IntersectionObserver(s=>{for(let i of s)a.set(i.target.id,i.isIntersecting);let n=r.find(i=>a.get(i));n&&l(n)},{rootMargin:"-140px 0px -70% 0px",threshold:0});for(let s of u)c.observe(s)}function L(){try{S()}catch{}try{A()}catch{}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",L):L();})();
