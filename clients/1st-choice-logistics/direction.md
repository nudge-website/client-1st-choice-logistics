---
slug: "1st-choice-logistics"
signed_off_on: "2026-12-08"
name: "The open road, one call away"
read: "Big photographs of the road and the load, big plain type, very few words: a broker who answers, for shipping and project managers who already know freight."
design_read: "Reading this as: a referral check site for seasoned shipping and millwork project managers, with a calm premium language, leaning toward editorial minimalism with full bleed photography."
dials:
  variance: 5
  motion: 5
  density: 3
theme: light
stack: astro
grammar: multi-page
pattern: "Image-first trust and action: hero, why choose us with the response targets, who we serve (two equal panels), services index, millwork pointer, testimonials, credentials, close (client's order, 2026-11-30)"
pattern_source: studio-overlay
typography:
  heading: "Schibsted Grotesk"
  body: "Instrument Sans"
  character: "Neue-Montreal-like refined grotesk"
  font_override: true
  font_override_reason: "The system returned Cormorant and Montserrat, a fashion and luxury pairing. The client's pick (Flexport, 'big fonts') is a large, plain, confident grotesk, and a freight broker reads as trustworthy in a grotesk, not a display serif. Schibsted Grotesk for headings, Instrument Sans for body, both on Google Fonts and self hosted through fontsource."
palette:
  family: "warm stone neutral + near black + gold accent"
  source: ui-ux-pro-max
variation:
  theme_paradigm: "Quiet Premium Neutral"
  background: "Full-bleed cinematic imagery with proper contrast control"
  hero_architecture: "Massive Image-First Hero with restrained text"
  section_system: "Alternating editorial blocks"
  signature_components:
    - "Vertical Rhythm Lines"
    - "Layered Image Crop Frames"
    - "Off-Grid Editorial Layout"
    - "Pristine Gapless Bento Grid"
  motion_languages:
    - "cinematic fade-through energy"
    - "staggered float-up energy"
    - "freight in motion: a truck that drives the timeline rails with the scroll, route drawings on the depth heads, a truck pulling in along the dark close (2026-11-23, operator request)"
fingerprint:
  pattern: "image-first trust and action: full bleed hero, why choose us with the response target card, who we serve pair, services index, millwork split, dark testimonials, four credentials, photographic close band"
  nav: "opaque white bar with a hairline beneath, fixed, logo left, two dropdown menus (Services, Who We Serve) then About Us, Resources and Contact, the phone and Request a Freight Quote right; one menu button below 1080px with the menus as groups; a slim two button bar along the bottom edge on phones (2026-11-30)"
  hero: "their own Sprinter van photograph full bleed, a large grotesk headline bottom left on a scrim anchored to the copy, a subhead, Request a Freight Quote and Explore Our Services, the motto under a gold rule (2026-11-30)"
  sections: "alternating stone, white and near black fields; index rows and timelines on hairlines; one gapless bento per depth page at most; never three cards in a row"
  close: "a full bleed photograph band (or the near black field) with one line, Get a Free Quote and the phone, ahead of a near black footer with the practical block"
  signature: "the lane board (on industries and millwork since 2026-11-30): the project lanes as route cards with a landmark drawing beside each city, each one link that opens the quote form with origin and destination already filled in, the line between the cities drawing across on hover and focus"
---

# Direction: 1st Choice Logistics

## What this direction is

Big photographs of the road and the load, big plain type, very few words: a
broker who answers, for shipping and project managers who already know freight.

It speaks to the person the report walked through: a millwork project manager,
referred by a contractor, checking the site on a phone before calling. They
see in one screen what is moved, from where, and how to get a price, and they
can pick the lane they need and arrive at a form already half filled in. It is
the client's Flexport pick taken for feeling only (the big photograph, the big
type, the short text), never its structure.

## Design read

Reading this as: a referral check site for seasoned shipping and millwork
project managers, with a calm premium language, leaning toward editorial
minimalism with full bleed photography.

The visitor arrives by referral and is already half sold; the site's job is to
confirm in five seconds and hand them the quote or the phone. Premium was the
only character pair they answered, and "the big photo, big fonts, not too much
text" is the clearest instruction in the form.

## Dials and why

| Dial | Value | Reason from brief |
|------|-------|-------------------|
| variance | 5 | professional-services preset 4 to 6; premium-minimal would take it to 4, held at 5 because the lane board and the off-grid statement need some asymmetry to stop the page reading as a template |
| motion | 4 | preset 3 to 4, premium-minimal minus 1 gives 3; plus 1 for the photograph settling on load, which is what makes a big photo feel premium. Scroll reveals once, no pinning. Raised to 5 on 2026-11-23 at the operator's request ("the other pages look quite plain, no illustrations or cool transitions; a small truck going on the timeline"): every timeline rail carries a truck that follows the scroll (transform only, `ui/RailTruck.astro`), each depth head without a photograph closes on a route drawing with a truck driving it on load, the dark close band has a truck pulling in, and the strip, index rows and bento carry accent bars that draw in and on hover. All of it parks still under reduced motion |
| density | 3 | the client asked for "not too much text"; preset 4 to 5 less 1 for premium-minimal less 1 for the explicit instruction |

## Design system

`design-system/1st-choice-logistics/MASTER.md` (ui-ux-pro-max, Luxury/Premium
category, dials 5/4/3).

- **Accepted:** the 16 colour roles unchanged (primary `#1C1917`, accent
  `#A16207` contrast adjusted from `#CA8A04`, background `#FAFAF9`, card
  `#FFFFFF`, muted foreground `#475569`, border `#D6D3D1`, and the rest), the
  spacing scale at density 3, the AVOID list (cheap visuals, fast animations,
  emoji icons, layout shifting hovers, low contrast, invisible focus).
  The brief supplies no brand palette, so `palette.source: ui-ux-pro-max`. The
  gold accent sits naturally beside the amber of their compass star logo.
- **Added:** one derived tint, `--color-accent-on-dark: #E0A63A`, the accent
  lifted to pass 4.5:1 on the near black field (8.4:1), for text and rules
  over dark photography only.
- **Overridden:** the typography (below); the "Liquid Glass" style and the
  "Scroll-Triggered Storytelling" page pattern, which are Apple platform chrome
  and a scroll story, neither of which fits a document site at motion 4; the
  GSAP stagger with `back.out` overshoot, replaced by a plain eased float-up in
  CSS and IntersectionObserver (no library); the 8px button radius, taken to
  4px for a sharper, more industrial edge; the card shadows, replaced by
  hairlines.

## Typography decision

Schibsted Grotesk (headings, 550 to 650, tight tracking) over Instrument Sans
(body). Character: Neue-Montreal-like refined grotesk. `font_override: true`:
the system's Cormorant is a fashion serif and reads wrong for freight, and the
`--domain typography` search returned Playfair, Newsreader, Space Grotesk and
Calistoga, each with Inter or Roboto as the body, all ruled out by the family
rule. Neither family is Inter, Roboto, Arial, Helvetica or Open Sans. No serif,
so the serif discipline check does not arise. Both self hosted via
`@fontsource-variable/*`, never a Google Fonts link.

## Variation commitments

- Theme paradigm: Quiet Premium Neutral (stone, white, near black).
- Background character: Full-bleed cinematic imagery with proper contrast control.
- Typography character: Neue-Montreal-like refined grotesk.
- Hero architecture: Massive Image-First Hero with restrained text.
- Section system: Alternating editorial blocks.
- Signature components: Vertical Rhythm Lines (services index, lane board,
  equipment strip, timeline); Layered Image Crop Frames (the millwork split);
  Off-Grid Editorial Layout (the how-we-move-freight statement); Pristine
  Gapless Bento Grid (what we protect, at most one per page).
- Motion languages: cinematic fade-through energy (the hero photograph settles
  once on load); staggered float-up energy (sections arrive once as they enter).

## Signature move

**The lane board.** The project lanes the client listed (form, question 2) are
set as route cards (changed 2026-11-23 at the operator's request, from rows on
hairlines): each city with a single stroke line drawing of one of its
landmarks above its name (Space Needle, Empire State Building, the Aspen peaks,
palms on the LA hills, the Golden Gate, Old Faithful, the Texas Capitol, a palm
on the water at Palm Beach; a map pin for any other place), origin left,
destination right, a dashed route with a truck between them, and on hover the
route draws in the accent and the truck drives it (transform only). Three
columns on desktop, two on a tablet, one on a phone. Each
lane is one link to `/quote/?origin=<city>&destination=<city>`, and the quote
form's script fills Picking up from and Delivering to from those parameters, so
a project manager who sees their lane is one tap from a request with half the
fields done. On hover and keyboard focus the line between the cities draws
across in the accent (clip-path inset from 100% to 0, 450ms, no transition
under reduced motion). Built in `src/components/ui/LaneBoard.astro`; used on
home and millwork, and available to any page that lists lanes.

## Fingerprint gate

| Dimension | This direction |
|---|---|
| pattern | image-first trust and action: hero, statement, services index, millwork split, lane board, three facts, close band |
| nav | opaque white bar, hairline beneath, fixed; logo, two page links, phone, Get a Free Quote; a two button bar along the bottom edge on phones |
| hero | split since 2026-11-30: large grotesk headline, lede and both actions on the dark field left, their own photograph right with a fade along its left edge only, no tint over the picture |
| sections | alternating stone, white and near black fields, index rows and timelines on hairlines; equal card grids where the operator asked (home services, why choose us) |
| close | photograph band (even tint) or near black field, centred in 72% of the width, a one line heading, a lede of two lines at most and both actions, short; then the near black footer |
| signature | the lane board, each lane a link that fills the quote form |

The cross client registry was removed on 2026-10-02, so there is nothing to
compare against; the six are filled so the contract says what the design is.

## Page specs

Every page in `brief.pages`. The sample builds home, millwork and quote; the
rest are built from these specs in the same layout, tokens and components.
Imagery: an asset id from the manifest, a query, `generated: <subject>`, or
`none`. Ship the web copy (`assets/web/<id>.jpg`) into `src/assets/` keeping its
basename. Motion at the dials: the hero image settles on load where there is
one; every other block floats up once on entering; nothing pins or scrubs.

Shared pieces: `ui/Action` (the two actions, one label each), `ui/LaneBoard`,
`ui/CloseBand`, `ui/SiteBar`, `ui/SiteFooter`, `ui/PhoneBar`. Service pages
share one shape so they read as a set.

### home (built)
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
Reordered and rewritten 2026-11-30 at the client's request (brief.md,
"Revisions of 2026-11-30"). The lane board left the home page and lives on
industries and millwork; it stays the site's signature there.

| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | hero | split image-first: words on the dark field left, photograph right with a left edge fade only (2026-11-30) | Your Freight. Our Commitment., subhead, lede, Request a Freight Quote, Explore Our Services, the motto | sprinter-grass-crop1 | photo settles, copy rises |
| 2 | how | three equal reason cards + full width response target band with symbols (stone) | Why Choose 1st Choice Logistics, three reasons, Your Time Matters to Us (5 min, 15 min) | none | float-up, symbols pop, card bar draws |
| 3 | serve | two equal horizontal cards, one under the other, image left (white) | 3PLs & Freight Forwarders, Direct Shippers, a button each | generated: who-3pl-crossdock, who-shipper-plant | float-up, image eases on hover |
| 4 | services | grid of equal cards, four across, the eighth the quote action; no photograph (stone) | the seven services | none (operator, 2026-11-30) | staggered float-up |
| 5 | millwork | layered crop frame split (white) | Specialized Millwork & Project Deliveries | generated: millwork-load | float-up |
| 6 | reviews | two sideways quote cards, shorter band (near black) | the two Google reviews, linked to the listing | none | float-up |

Amended 2026-11-30, the operator's review round: section headings (display
and statement) are 75% of their old size, hero headings unchanged
(`--text-display-hero` keeps the old display size for the quote and narrow
page heads); section headings carry no ch cap, so the column sets their
measure. Every page's close band is centred in 72% of the width, the heading
on one line from a laptop up, and shorter. Every image-first page head
(home, millwork and the six service pages) is now the split form: the words on
the dark field left, the photograph from the column's middle out to the right
edge, untinted except a fade along its left edge; on a phone the photograph
sits above the words.
| 7 | trust | four fact blocks (stone) | established 2012, WBENC and its number, qualified motor carriers, coverage | none | staggered float-up |
| 8 | close | photographic band | Request a Freight Quote | generated: flatbed-desert | float-up |

### millwork (built)
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, black tint, words white on dark (operator, 2026-11-26) | the page heading, who it is for, both actions | generated: millwork-load | image settles |
| 2 | protect | gapless bento 2x2 | what they protect on finished work (bracketed until confirmed) | none | staggered float-up |
| 3 | schedule | timeline + image | job site scheduling: site date first, agreed window, changes on one call or text, tracking by email | generated: jobsite-arrival | staggered float-up |
| 4 | lanes | lane board (dark) | the nine lanes | none | as home |
| 5 | equipment | five across strip | dry van 48 or 53 foot, flatbed, step deck, Conestoga, oversize | none | staggered float-up |
| 6 | project | bracketed slot + quote | a project that can be named (to come), a customer quote | none, then the client's project photograph: `--tag millwork --origin brand` | float-up |
| 7 | close | dark band | tell us the job site and the day, both actions | none | float-up |

### services
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading split (as millwork head, no image) | can you move this, the how-we-move-freight sentence, both actions | none | float-up |
| 2 | list | index rows, each linking to its page | the six services with equipment and a line each; the old Divisions content rewritten as broker | none | staggered float-up |
| 3 | millwork | layered crop frame split | the millwork pointer | generated: millwork-load | float-up |
| 4 | close | photographic band | both actions | 21716112626u23589i (white truck, rural road) | float-up |

### expedited
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, as millwork (operator, 2026-11-30) | Expedited and hot shot, Henderson; both actions | sprinter-grass-crop1 | image settles |
| 2 | detail | timeline | how a hot load is handled, typical lead time [to be confirmed], whereabouts kept current | none | staggered float-up |
| 3 | equipment | five across strip (fewer cells allowed, every row fills) | equipment arranged | none | float-up |
| 4 | needs | gapless bento | what the quote needs: origin, destination, ready date, freight, weight, phone | none | float-up |
| 5 | close | dark band | both actions, the 702 number | none | float-up |

### full-truckload
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, as millwork (operator, 2026-11-30) | Full truckload; both actions | truck-sunset-resized (crop to the trailer) or `--tag "semi truck" --origin harvest` | image settles |
| 2 | detail | timeline | carrier matched from the network, 48 or 53 foot, typical lead time [to be confirmed] | none | staggered float-up |
| 3 | equipment | strip | dry van 48 or 53 foot | none | float-up |
| 4 | needs | gapless bento | what the quote needs | none | float-up |
| 5 | close | dark band | both actions | none | float-up |

### flatbed-heavy-haul
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, as millwork (operator, 2026-11-30) | Flatbed and heavy haul; both actions | generated: flatbed-desert | image settles |
| 2 | detail | timeline | oversize planning, permits arranged by the carrier [to be confirmed], lead time [to be confirmed] | none | staggered float-up |
| 3 | equipment | five across strip | flatbed, step deck, oversize, partial flatbed, Conestoga | none | float-up |
| 4 | needs | gapless bento | what the quote needs, plus dimensions | none | float-up |
| 5 | close | dark band | both actions | none | float-up |

### ltl
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, as millwork (operator, 2026-11-30) | LTL and partials; both actions | generated: ltl-dock | image settles |
| 2 | detail | timeline | bill of lading issued, pickup and delivery arranged with a partner carrier | none | staggered float-up |
| 3 | needs | gapless bento | what the quote needs, plus pallet count [to be confirmed] | none | float-up |
| 4 | close | photographic band | both actions | cropped-the-best-practices-to-prevent-cargo-damage | float-up |

### intermodal
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, as millwork (operator, 2026-11-30) | Intermodal, rail for the long leg when cost matters more than time; both actions | generated: drayage-port | image settles |
| 2 | detail | timeline | how a rail leg is arranged, door to door | none | staggered float-up |
| 3 | needs | gapless bento | what the quote needs | none | float-up |
| 4 | close | dark band | both actions | none | float-up |

### trade-shows
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | full bleed photo hero, as millwork (operator, 2026-11-30) | Trade shows; both actions | generated: trade-show-load-in | image settles |
| 2 | detail | timeline | the venue's time slot, carriers who know how a venue runs, return freight | none | staggered float-up |
| 3 | quote | large quote | Leon Roswess (trade shows) once permitted | none | float-up |
| 4 | needs | gapless bento | what the quote needs, plus show and booth [to be confirmed] | none | float-up |
| 5 | close | dark band | both actions | none | float-up |

### partners (rewritten 2026-11-30, the client's item 9)
head (Your Customers. Our Commitment.), points (the eleven selling points as
equal cards), primary (a primary partner, not just a backup; dark), commit
(the response targets and the availability note), services (the seven, linked),
close.

### direct-shippers (new 2026-11-30, the client's item 10)
head (Your Freight. Our Responsibility., generated who-shipper-plant),
capabilities (eight equal cards), guidance (shipping managers and businesses
without a shipping department, two panels, dark), industries (eight tiles),
commitments, partners (the sibling 3PL page), close.

### industries (rewritten 2026-11-30 as the Who We Serve hub)
head, audiences (3PLs and direct shippers, two equal panels), manufacturing,
construction, retail, millwork, trade-shows (each an anchored block, the
targets of the Who We Serve menu; an industry page replaces its anchor),
coverage, lanes (the lane board, framed as examples), close.

### about
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading split | Destiny, a women-owned company | portrait from the client when sent (`--faces --origin brand`); none until then, never a stock face | float-up |
| 2 | story | off-grid statement | her story, acting as the customer's shipping department | none | float-up |
| 3 | wbenc | three fact strip | WBENC only (no SmartWay, TIA or minority owned) | none | staggered float-up |
| 4 | quotes | quote column, three stacked white cards, each with a large accent quotation mark and the words in quotation marks (stacked, not a three card row; operator 2026-11-23) | the three customer quotes once permitted | none | staggered float-up |
| 5 | close | dark band | both actions | none | float-up |

### documents
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading, no image | the four documents customers already use | none | float-up |
| 2 | files | 2x2 grid of document thumbnails with a download link each | truck size guide, credit application, bill of lading, claim form (PDFs kept at their names) | 1-truck-guide-thumbnail-1200x, 2-credit-app-thumbnail-1200x, 3-bill-of-lading-thumbnail-1200x, 4-damage-claim-thumbnail-1200x | staggered float-up |
| 3 | close | dark band | both actions | none | float-up |

### quote (built)
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading | a price from a person; tell us what you need moved | none | none |
| 2 | form | the one form on subgrid pairs | origin, destination, ready date, freight type, weight, phone, then optional name, company, email, notes; Get a Free Quote; prefilled from the lane board | none | none |
| 3 | next | heading beside three steps on hairlines | what happens next | none | staggered float-up |
| 4 | reach | dark contact field | Call 702-946-3700 set large, email, the Henderson address, a customer quote | none | float-up |

### blog
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading, no image | the archive, dated | none | none |
| 2 | list | index rows, date left, title right | the 20 posts minus the TIA and SmartWay posts, each with its date; each post a plain article template | each post's own harvested header image, inside the post only | none |

### terms
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading | Terms and conditions | none | none |
| 2 | body | single reading column, 68ch | their current text | none | none |

### privacy
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading | Privacy notice | none | none |
| 2 | body | single reading column | their privacy text, restored from the archive | none | none |

### do-not-sell
| # | Section | Layout family | Content it carries | Imagery | Motion |
|---|---------|---------------|--------------------|---------|--------|
| 1 | head | heading | Do not sell my personal information | none | none |
| 2 | body | single reading column | their current text | none | none |

When build adds the remaining pages, the nav grows to Services, Millwork and
projects, For 3PLs, About, Documents (one line at desktop; a menu below 900px),
and the home services rows take their links.

## Anti-patterns for this build

From MASTER.md AVOID: cheap visuals, fast animations, emoji as icons, missing
pointer cursors, layout shifting hovers, low contrast text, instant state
changes, invisible focus.

Taste bans that bite hardest at premium-minimal: three identical feature cards
in a row; gradient text; glow shadows; eyebrows on more than one section in
three (this build uses none); section numbers or counters; scroll cues;
decorative dots; pills over photographs; `filter` in any per frame change;
stock people pretending to be the team; any number not in `brief.proof` (the
98.5% and the 50 years stay off); any word that makes them a carrier ("our
trucks", "our drivers", "our fleet"); SmartWay, TIA or minority owned anywhere;
logos or lettering on equipment in any image.

## Open decision (at most one)
