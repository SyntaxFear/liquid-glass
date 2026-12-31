# Round 51: cases that failed before the repairs

They stand with the hunters (`.work/out/hunt/r51-<n>/`), run from the repo's root (`WAIT=60000` on a slow machine):

- `r51-2/run.sh board` (Masonry Grid), `r51-8/run.sh inv2` and `inv` (Form; `idiomSelect`, `checkThenField` say FAIL where the focus rightly goes to the select or the checkbox, `hiddenField` is left), `r51-8/run.sh gal` (Lightbox from a box that scrolls).
- `ONLY=1 r51-3/run.sh shop s3` (Cascader), `r51-7/run.sh fest foc` (Story Viewer), `r51-1/r.sh team price` (Pricing Table), `r51-1/r.sh terms terms` (Scroll Progress; `Top` fails, as the docs now say).
