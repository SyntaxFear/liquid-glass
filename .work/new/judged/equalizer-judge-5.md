# Equalizer, judge-5: 100. Passed.
Judged afresh at `91b77193` (`new100/w3-pads`). A: none. B: none. The first time, at `3e2bc01e`: 99, below.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## What was open, tried again
1. Without WebGL2 the wash lies between the curve and 0, over and under it; with one band, off, and from 0 to 100 without a curve it is right too.

## What else changed, looked at
- Nothing else changed.
- The builder's own: scenes and edges ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. All of my own of the first time were run again.

## Not seen
Safari, Firefox, a real phone, a screen reader.

---

# The first time: 99
Judged at `3e2bc01e` (`new100/w3-pads`). A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 19 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **B** (without WebGL2). `src/components/liquid-glass/glass-equalizer.tsx`, `Face`: the plain picture has the curve but not the wash of colour between the curve and 0, though the header says "the same in plain CSS". A second `path` before the curve, closed along the line of 0 (`V{middle}H0Z`), with `fill="currentColor"` and `fillOpacity={WASH}`.

## Run
- The builder's own: scenes, edges, shoot (three demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: beside XY Pad and Slider, held, off, 0 to 100 without the curve and in orange, one band, none; light, dark, without WebGL2, forced colours; on panels in dark, white, green and red places; the ring of the focus.
- `flex-1`, 120 px, 31 bands, long names, `h-60`, `aspect-square`, `h-24` without values, right to left.
- 30 quick moves across the others: one commit, and only the band that was taken; Tab and an arrow in the middle of a drag; double press; Escape; all keys, Ctrl; Tab comes back to the band one left.
- 99, -99, NaN, Infinity, too few; a scale of 5 to 20, of nothing, upside down; steps of 0; bands that come and go; percent. The wheel scrolls the page; a finger in a Sheet at 390 x 667 moves the band and not the Sheet.

## Not seen
Safari, Firefox, a real phone, a screen reader.
