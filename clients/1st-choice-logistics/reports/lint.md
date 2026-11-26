# Lint: 1st-choice-logistics

**0 errors, 6 warnings, 0 info**

- **WARN** `meta-description-length` copy.md:377: meta_description over 155 characters  _(seo basics)_
  `meta_description: Domestic intermodal in 53' containers and international drayage for 20', 40' and 45' containers, at every port and intermodal rail ramp nation`
- **WARN** `media-weight` site/src/assets/blog/how-to-prevent-cargo-damage-1.jpg: image is 794KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/new-year-2022-border-ln.jpg: image is 513KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/streamline-your-logistics-1.jpg: image is 508KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/sprinter-grass-crop1.jpg: image is 618KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `video-preload` site/src/components/media/Video.astro:21: preload is auto or missing, so the browser may fetch the whole file on load. Use preload="none" (src/components/media/Video.astro does)  _(media budget (scripts/media.mjs))_
  `<Video src={clip} poster={poster} label={s.video_label} mode="loop" />`
