# Testimonial, judge-5: 100. Passed.
Judged afresh at `2cc3eb0e` (`claude/project-thread-0ce1ia`). A: none. B: none. The first time, at `d350c302`: 93, below.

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
1. At 180, 200, 224 and 260 px with "12 May 2026" the name stays whole and the date stands under it.
2. The scene `Narrow` is there, from 160 to 340 px.

## What else changed, looked at
- The date is at the start of its own line now, and at the end beside the name where there is room.
- The builder's own: scenes, edges, shoot ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.

## Not seen
Safari, Firefox, a real phone, a screen reader.

---

# The first time: 93
Judged at `d350c302` (`claude/project-thread-0ce1ia`). A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 9 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
1. **A** (the name falls apart). `src/components/liquid-glass/glass-testimonial.tsx`, `figcaption`: with an ordinary date in `trailing` ("12 May 2026") the name is broken inside its words as soon as the card is narrower than about 250 px: "Ana / Berid / ze" at 224 px, one letter a line at 180. The first demo's own columns go down to 192 px, so three in a row with a date show it. Let the foot wrap: `flex-wrap` on the `figcaption`, and `flex-[1_1_7rem] min-w-min` with `wrap-break-word` in place of `flex-1 min-w-0 wrap-anywhere` on the name's span, so that `trailing` goes under it.
2. **B** (no test for it, and the demos do not show it). Neither demo has `trailing` in a narrow card; add 180, 200 and 224 px with a date to its scenes.

Not counted: English words on a page that is read from right to left have their quotation marks on the wrong sides; `dir="auto"` on the paragraph would do it.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: three in a row as tall as each other, the three kinds, both sizes, no picture, no stars, half a star, very long words, on a panel, on dark and yellow places, light, dark, without WebGL2 from right to left, forced colours; in a Marquee; cut and opened; Tab; read out as a figure with its name.
- Stars of NaN and 99, `lines={0}`, no words, a picture that is not there: nothing breaks.

## Not seen
Safari, Firefox, a real phone, a screen reader.
