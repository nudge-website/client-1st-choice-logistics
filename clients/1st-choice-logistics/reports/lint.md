# Lint: 1st-choice-logistics

**0 errors, 5 warnings, 0 info**

- **WARN** `media-weight` site/src/assets/blog/how-to-prevent-cargo-damage-1.jpg: image is 794KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/new-year-2022-border-ln.jpg: image is 513KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/streamline-your-logistics-1.jpg: image is 508KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/sprinter-grass-crop1.jpg: image is 618KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `video-preload` site/src/components/media/Video.astro:21: preload is auto or missing, so the browser may fetch the whole file on load. Use preload="none" (src/components/media/Video.astro does)  _(media budget (scripts/media.mjs))_
  `<Video src={clip} poster={poster} label={s.video_label} mode="loop" />`

---

## Run summary

- Errors: 0 before, 0 after. Warnings: 6 before, 5 after.

## Fixes applied

- media-weight | site/ | 3.8MB -> 3.2MB (`node scripts/media.mjs site 1st-choice-logistics`: 4 files at SSIM >= 0.99; 2022-road-check-sized.jpg 589KB -> 460KB now under budget). Site rebuilt clean (`npm run build`).

## Warnings accepted

- media-weight (how-to-prevent-cargo-damage-1.jpg 794KB, new-year-2022-border-ln.jpg 513KB, streamline-your-logistics-1.jpg 508KB, sprinter-grass-crop1.jpg 618KB): already compressed to the SSIM 0.99 floor, which is not lowered. They are `src/assets/` sources that astro:assets turns into WebP variants; no built page references the full-size JPEG (grep of dist/ and .vercel/output/static HTML: 0 hits), and the largest variant a visitor gets is 330KB (sprinter-grass-crop1 at its widest).
- video-preload (src/components/media/Video.astro:21): false positive. Line 21 is the usage example inside the file's doc comment; both real `<video>` elements in the component carry `preload="none"`.

## Pre-flight (taste §14, with evidence)

- [x] Design read, dials, design system match direction.md: Schibsted Grotesk / Instrument Sans, light theme, warm stone + near black + gold tokens in src/styles/tokens.css; motion limited to load settle and reveal (motion 4).
- [x] Theme lock: one light theme; dark fields (hero panel, lane board, trust quote band, close) are the planned alternating near black field from direction `sections`, not an inverted mode.
- [x] Colour lock: one accent (`--color-accent`, `--color-accent-on-dark` on dark fields). Shape lock: `--radius: 4px`, `--radius-lg: 8px` (tokens.css:43-44), plus 999px for round controls only.
- [x] Hero: headline, lede, note, quote (4 text elements) plus two actions (home-hero.astro:35-52); headline max-width 22ch; top padding `--space-3xl` = 6rem (tokens.css:39).
- [x] Layout families on home: full-bleed hero, route timeline (how), index rows + image column (services), image-crop split (millwork), route cards on dark field (lanes), three-fact row + quote band (trust), photographic close band. Seven families, no two adjacent alike, one split only.
- [x] Split-header ban: no big left headline with a floating right paragraph; how.astro aligns statement and lede on one left edge (2026-11-23 rework).
- [x] Bento: none on the home page.
- [x] Long lists use components: services index rows (home-services.astro), lane board (LaneBoard.astro), not bare hairline `<ul>`s.
- [x] Logo wall: none.
- [x] Motion claimed equals shown: hero settle/rise (load once), data-reveal rise (Base.astro:72-87), how route line draw and lane line draw by clip-path; each has its reason in the component comment; all gated by prefers-reduced-motion.
- [x] Form states: required fields, `.qf__submit:disabled` sending state (quote-form.astro:151), `#form-sent` role=status and `#form-failed` role=alert (quote-form.astro:82-83).
- [x] One design system: Astro components only, Phosphor icons via astro-icon, no component library mixed in.
- [x] Copy self-audit: lint copy rules clean (0 errors, no dashes, no generic names); visible strings read in the home and quote yaml, no broken phrases.
- [x] No `filter` anywhere in styles (grep: only comments saying "never filter").
- [x] Fixed bar cleared: `main { padding-top: var(--rail-h) }` (Base.astro:94) and `scroll-padding-top` (tokens.css:83).
- [x] No decorative image behind a text block: the hero copy sits on its own scrim anchored to the copy over the photograph (home-hero.astro:111-118), which is the hero, not decoration.
- [x] Reveal cues hold: `io.unobserve` after `is-in` is added (Base.astro:78-79); nothing removes the class.
- [x] Row tracks: quote form fields are paired on subgrid so label, helper and input share tracks (quote-form.astro header comment, `.qf__grid`).

## Notes (not blocking)

- Hero fit, advisory: `hero-fit.mjs site --routes /` fits at 1280x720, 1440x790 and 1920x960; on phones the hero runs 607px (360x640) and 507px (390x664) past the first screen. The site was built before the 2026-11-23 rule, so it is reported, not blocked (screens in reports/hero-fit/).
- home.trust is three equal bordered cards (home-trust.astro, reworked 2026-11-23 at the operator's request), while direction.md's fingerprint `sections` still says "never three cards in a row". The operator's decision stands; direction.md should be updated by the next Review edit so the contract matches the page.

## Back to build

None.
