# Lint: 1st-choice-logistics

**0 errors, 2 warnings, 0 info**

- **WARN** `media-weight` site/src/assets/sprinter-grass-crop1.jpg: image is 618KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `video-preload` site/src/components/media/Video.astro:21: preload is auto or missing, so the browser may fetch the whole file on load. Use preload="none" (src/components/media/Video.astro does)  _(media budget (scripts/media.mjs))_
  `<Video src={clip} poster={poster} label={s.video_label} mode="loop" />`

Errors before: 0. Errors after: 0. Fixes applied: 1. Warnings accepted: 2.

## Fixes applied

- media-weight | site/ | 1.4MB -> 1.1MB (`node scripts/media.mjs site`, 3 files, every one at SSIM >= 0.99: sprinter-grass-crop1.jpg 746KB -> 618KB, jobsite-arrival.jpg 330KB -> 278KB, truck-sunset-resized.jpg 338KB -> 175KB). Rebuilt (`npm run build`, complete) and re-linted: 0 errors.

## Warnings accepted

- media-weight: sprinter-grass-crop1.jpg is 618KB at the SSIM 0.99 floor and the floor is not lowered; it is only an astro:assets source (home.yaml:30, expedited.yaml:15), so visitors receive resized webp derivatives (`_astro/sprinter-grass-crop1.*.webp`), never this jpeg.
- video-preload: the flagged line is Video.astro:21, a usage example inside the doc comment; the component sets preload="none" in both modes, is identical to templates/site, and no page uses it.

## Pre-flight (taste §14)

- [x] Design read, dials, design system match direction.md: tokens.css carries --radius 4px (direction: buttons 4px) and the accent and accent-on-dark as stated; motion is CSS settle/rise plus one IntersectionObserver (Base.astro:69-79), as dials 5/4/3 say.
- [x] Theme lock: light theme; the near black fields (hero, lane board, close band) are the direction's declared "alternating stone, white and near black" section system, not a flip.
- [x] Colour lock: one accent (#A16207, its on-dark tint only over dark fields, home-hero.astro hero__note and quote rule). Shape lock: --radius 4px and --radius-lg 8px only (tokens.css:43-44); a round shape only on the video toggle.
- [x] Hero: headline, lede, WBENC note, one quote (4 text elements plus the two actions), home-hero.astro:36-50; headline is 74 characters at max-width 22ch, up to 4.5rem, two lines at desktop; top padding var(--space-3xl) = 6rem (tokens.css:39), at the limit.
- [x] Section family repetition: home is full bleed hero, off-grid statement, index rows + image, layered crop split, dark lane board, fact strip + quote, photographic close (index.astro:17-23): seven families, none adjacent repeated, one split.
- [x] Split-header ban: home-how is a single off-grid statement; page heads stack heading over lede.
- [x] Bento: one per depth page at most ("needs" or "protect"), cells generated from the yaml list so count equals items.
- [x] Long lists: services and blog are index rows; lanes use LaneBoard.astro.
- [x] Logo wall: none.
- [x] Motion claimed equals shown: hero photo settle, hero copy rise, float-up once on [data-reveal], lane line clip-path on hover/focus; each with a reason in comments (home-hero.astro:140, Base.astro:69); all under prefers-reduced-motion: no-preference.
- [x] Form states: quote-form.astro:82-83 sent (role=status) and failed (role=alert), :151 disabled submit while sending (cursor progress), native required validation.
- [x] One design system: own components only (ui/, sections/), no component library.
- [x] Copy self-audit: home.yaml headlines and ledes read clean; lint copy rules pass with no dash or broken phrase.
- [x] No filter: no `filter` in components, layouts or styles (grep).
- [x] Fixed bar cleared: main padding-top var(--rail-h) (Base.astro:94), scroll-padding-top calc(var(--rail-h) + 1rem) (tokens.css:83).
- [x] No decorative image behind text: hero and close scrims sit over the section's own content photograph, anchored to the copy.
- [x] Reveals hold: the observer unobserves after first entry (Base.astro:79); nothing fades out.
- [x] Row tracks: quote form fields on subgrid (quote-form.astro:159-161), label, helper and input share rows across each pair.
