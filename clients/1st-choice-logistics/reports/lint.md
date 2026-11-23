# Lint: 1st-choice-logistics

**0 errors, 6 warnings, 0 info**

- **WARN** `media-weight` site/src/assets/blog/2022-road-check-sized.jpg: image is 589KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/how-to-prevent-cargo-damage-1.jpg: image is 1.0MB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/new-year-2022-border-ln.jpg: image is 513KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/blog/streamline-your-logistics-1.jpg: image is 628KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `media-weight` site/src/assets/sprinter-grass-crop1.jpg: image is 618KB, over 500KB: run node scripts/media.mjs site <slug> (in place, same names), or ship the catalogue's web copy  _(media budget (scripts/media.mjs))_
- **WARN** `video-preload` site/src/components/media/Video.astro:21: preload is auto or missing, so the browser may fetch the whole file on load. Use preload="none" (src/components/media/Video.astro does)  _(media budget (scripts/media.mjs))_
  `<Video src={clip} poster={poster} label={s.video_label} mode="loop" />`
