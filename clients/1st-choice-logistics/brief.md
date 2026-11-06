---
client: "1st Choice Logistics"
slug: "1st-choice-logistics"
site_type: ""            # local-service | professional-services | saas | portfolio | hospitality | product-brand | nonprofit | other
category: ""             # the site library key, e.g. hotel, dental-clinic, law-firm. `python3 scripts/library.py list`
industry: ""
mode: new                # new | redesign-preserve | redesign-overhaul
delegation: none         # none | partial | full   (full = "use your judgment", brief is self-authored)
positioning: ""          # what it does + who it is for (Ogilvy #1)
promise: ""              # the ONE benefit the visitor receives (Ogilvy #2)
audience: ""             # psychological, not demographic
# A site may have more than one action. What it may not have is two names for
# one action. Each entry gets ONE label, used identically everywhere, and no two
# entries share an intent. Exactly one carries primary: true; that is the one the
# home page is built around and the one the sample must show.
actions:
  - { key: "", label: "", target: "", intent: "", primary: true }
# cta_label/cta_target remain valid shorthand for a single action site, and the
# gates read either shape. Use one or the other, not both.
cta_label: ""            # the single action's label, used identically everywhere
cta_target: ""           # route or external URL that action goes to
pages: []                # e.g. [home, services, about, contact]
proof: []                # real quotes, real numbers with source, credentials, logos
vibe: []                 # 3-5 words
references: []           # non-website references from the client
client_reference:         # the site the client picked at intake (question 6b)
  url: ""                 #   "" if they had no preference
  name: ""
  likes: ""               #   what they said they liked about it, in their words
  seeded: false           #   true if the operator added it with library.py seed
  takes: []               #   palette | type_character | image_treatment | density | hero_architecture | section_rhythm | device
source_site:              # their existing site, harvested at intake (question 7)
  url: ""
  harvested: ""           #   date, or "" if there is no existing site
  pages: 0
  assets: 0
  stale: []               #   anything the client said is now wrong on it
assets:
  manifest: assets/manifest.json   # every image the client sent, harvested or generated, tagged. node scripts/brand-assets.mjs list <slug>
  images: 0                        # image entries in the manifest, all origins
  logo: ""
  palette: ""
  fonts: ""
  photos: ""                       # one line on what the photography covers and what it does not
  footage: ""
  brand_doc: ""
  existing_url: ""
  ai_generation: ""                # yes | no | their words, from the intake form's section 9. A no bans generated imagery for this client
must_not_change: []
constraints: []
experience_level: 3      # 1 document ... 10 scroll-driven experience
range: premium-minimal   # premium-minimal | editorial | playful | brutalist | maximalist | retro | dense
launch_date: ""
approved: false          # set true only when the operator has reviewed this brief

# Carried over from the scope the audit and recommendations report already showed
# the client. There is no statement of work: the report is where they read what
# we are and are not doing, and this is where the build stages read it back.
in_scope: []             # what this engagement delivers
out_of_scope: []         # what it explicitly does not, so nobody assumes it. studio-deliver repeats it
dependencies: []         # what we need FROM the client before we can build, from the report's 3.1
assumptions: []          # what we have taken as true and still need confirmed
risks: []                # anything that could change cost or timeline
# What the built site has to do, beyond being pages. The deploy stage reads this
# to work out what it can set up on its own and what it has to ask for, so an
# empty list here is a real answer ("none") rather than a gap. Every entry is one
# line: pipeline.py's parser drops the continuation lines of an indented list of
# maps, so the { } form is the only form that survives.
capabilities:
  domain: ""             # the production origin. A <project>.vercel.app origin is a valid answer
  domain_final: ""       # the client's real domain. Once set, the site is built for it (canonical, sitemap) and goes live on it; vercel.app is staging only
  # dns: cloudflare     # only to move the domain's DNS into Nudge's Cloudflare account. Left out, the records go in wherever its DNS is managed today
  admin: true            # the content admin, so content can be changed without a developer
  editable: []           # what the admin lets you change, e.g. [rooms, hours, offers]
  filters: []            # filtering or search the visitor does in the page, one entry per surface
  forms: []              # - { key: enquiry, route: /api/enquiry/, to: "", spam: honeypot }  (references/integrations/resend.md)
  feeds: []              # - { key: listings, source: "", refresh: build|webhook|300 }
  embeds: []             # - { name: "", purpose: "", load: defer|interaction }
  video: none            # none | decorative | content
check:                   # the graded report the client read before anything else
  url: ""                #   the link they were sent
  score: ""              #   their current site, out of 100, on the date checked
  checked: ""            #   the date on the report
  we_fix: []             #   categories the rebuild moves on its own
  needs_client: []       #   categories that need something only they can supply
  not_ours: []           #   categories outside this engagement, each with why
---

# Brief: 1st Choice Logistics

## Positioning
(what it does, who it is for; psychological segment named)

## The promise
(one benefit, deliverable, competitive)

## The visitor
(what they believe, fear, want; where they arrive from)

## The action
(one action, one label, where it goes)

## Proof inventory
(every item, with source; mark anything unverified)

## Pages and purpose
| Page | Purpose | Must contain |
|------|---------|--------------|

## Assets received
(paste the table from `node scripts/brand-assets.mjs list <slug>`, then name the
gaps by section: "no people imagery, so the team grid carries generated
placeholders until photos arrive". Quality notes go here too: low resolution,
watermarks, stock that is not theirs)

## Constraints and non-negotiables

## Scope, as the client was shown it
(what we are doing and what we are not, copied from the scope callout on page 2
of the recommendations report. If it has changed since, say what changed and
why, because that report is the only place they were told.)

## Evidence vs assumption
(anything above that was inferred rather than stated, listed plainly)
