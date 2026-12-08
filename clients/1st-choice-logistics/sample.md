---
client: "1st Choice Logistics"
slug: "1st-choice-logistics"
prepared: "2026-11-23"
pages: [home, millwork, quote]
name: "The open road, one call away"
read: "Big photographs of the road and the load, big plain type, very few words: a broker who answers, for shipping and project managers who already know freight."
built: "2026-11-23"
design_system: "design-system/1st-choice-logistics"
signed_off: "2026-12-08"
signed_off_by: "kushal"
promoted: "2026-12-08"
copy_source: "brief.md (positioning, promise, actions, proof), the form answers of 2026-11-23, and their old site's service and About pages (source/content.md), rewritten as a broker"
library_consulted: "none: the site library has no freight, logistics or brokerage category (brief.category is empty), so every section order was written from each page's purpose in the brief and the report's page plan (4.2)"
---

# The sample: 1st Choice Logistics

## What the client is looking at

A working front end of three pages: the home page, the millwork and project
deliveries page (the work they most want more of) and the Get a Free Quote
page (where the one action lands). Real words from their brief and their old
site, their own sunset truck and van photographs where they exist, and three
generated pictures standing in where they do not. The rest of the site is
built in it without a stop, and they judge the finished site at its staging
link.

## The direction: The open road, one call away

Big photographs, big type, very little text, which is what they asked for when
they picked Flexport. The first screen says what they move and from where, in
one heading, beside the quote button, the phone number and a customer's own
words. What a default freight site would not do: the lanes they have run are
not a list but a board, and tapping one opens the quote form with the two
cities already filled in, so a project manager whose lane is on it is one tap
from a priced request.

Five ways the home page could have worked, scored against the promise (one
call or text to a person, the load handled to the job site):

1. **Chosen. Image-first with a lane board.** The photograph and the one
   heading confirm a referral in five seconds; the lane board turns "have they
   done my route" into a filled-in request. Serves both halves of the promise.
2. A quote form in the hero. Fast for a returning customer, but it asks before
   it reassures, and a referred buyer who has not decided yet bounces.
3. A person-first page led by Destiny's portrait and story. Right in spirit,
   but there is no portrait yet and a stock face would be a lie.
4. A segmented chooser (shipper, 3PL, millwork). Clear, but it adds a decision
   before the answer and puts resellers on the front page, which the client
   asked us to keep quiet.
5. A map of lanes as the hero. Striking, but a map of nine lines is thin, and it
   pushes the heading and the button below the first phone screen.

The six dimensions: the pattern is image-first trust and action (hero,
statement, services index, millwork, lane board, why customers stay, close);
the bar is opaque white with a hairline, with a two button bar along the bottom
on phones; the hero is their sunset truck full bleed with a large plain heading
bottom left; sections alternate stone, white and near black on hairlines; the
close is a photographic band with both actions; the signature is the lane
board. The design system returned a warm stone and near black palette with a
gold accent, which was kept, and a fashion serif, which was replaced with a
plain grotesk (Schibsted Grotesk and Instrument Sans).

## What the sign off fixes

The layout of every page, the palette (stone, white, near black, the gold
accent), the typeface, the density (few words, lots of room), and the way the
site moves (the photograph settles once, sections arrive gently, the lane line
draws across). The shape of every page in the brief is fixed in the direction
file, including the ones not built yet.

## What it does not fix

The remaining fifteen pages (services, the six service pages, partners,
industries, about, documents, blog, terms, privacy, do not sell), which are
built next in this design. The final wording, which is settled next. Their real
photography, which replaces the stand ins as it arrives. And everything behind
the site: where quote requests are sent, Google Analytics, the redirects from
the old addresses and the domain.

## What is still placeholder

Generated pictures (each marked `data-placeholder="true" data-generated="gemini"`,
no text and no logos, to be replaced with real photographs of their loads):

- `millwork-load`: blanket wrapped cabinetry strapped in a trailer (home millwork section, millwork page heading)
- `jobsite-arrival`: a box truck at a mountain home under construction (millwork scheduling)
- `flatbed-desert`: a flatbed with a tarped load on a Nevada highway (home close)

Harvested pictures in use that are probably stock rather than their own, to
confirm: `truck-sunset-resized` (home hero), `sprinter-grass-crop1` (services).

Bracketed facts and claims waiting on the client:

- What they protect on finished millwork: four claims (finished faces, corners
  and edges, dry and enclosed, one handling), each marked "[to be confirmed]"
- A named millwork project, its lane and what it carried: an empty slot on the
  millwork page
- The superintendent and delivery window wording in the scheduling section,
  drafted from the call, to confirm

Waiting on permission:

- The three customer quotes (Justin Bain, Butter London; Rob Mccord, Keep
  Rockin'; Leon Roswess, Service by Air), from their old About page; Leon's is
  the cleanly readable last sentence of his
- A current WBENC certificate, behind the WBENC line

Not shown until confirmed: the 98.5% on time figure and the 50 years of
experience (no source), and text messaging beside the phone (whether the 702
number takes texts).

The logo is their harvested JPG on the white bar; a vector is asked for.

How to look at it: `python3 scripts/sample.py serve 1st-choice-logistics`
locally. The client sees the finished site later, at its staging link.
