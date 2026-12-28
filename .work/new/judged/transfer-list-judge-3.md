# Transfer List, judge-3: 94. Not yet: one A.
Judged at `379e0abc` (`new100/w3-lists`). A: 1. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 16 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **A.** Right to left both arrows point the wrong way. Side by side, with the first list on the right, the arrow that sends to the left points right. One above the other, the arrow down points up, and the other down. `Glyph` turns every `-left` and `-right` round by itself (`glass-parts.tsx`, `rtl:-scale-x-100`), and `glass-transfer-list.tsx`, `arrow`, turns it once more. From `rtl:rotate-180 @max-[480px]/transfer:rotate-90!` to `@max-[480px]/transfer:rotate-90 rtl:@max-[480px]/transfer:-rotate-90`. The case "right to left: the arrow points at the second list" asks only for `rotate: 180deg` and so passes on the fault: it has to count `scale` too.
2. **B.** Right to left "1 of 6" beside a list's name is read "of 6 1". The same as World Clock's line: `dir="auto"` on the span of `countLabel`.
3. **B.** A screen reader hears only the first of two that are sent one after the other: "1 moved to Chosen" twice is the same text, and the page does not change (one change seen for two double presses). `setSaid`: end every second one with a `\u00a0`, or empty it first.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: over a Listbox with the same options (rows, marks, pane are one); with ticks, light, dark, right to left, forced colours; off and only to be read; the form sent with nobody; in a Dialog at 720 px and a Sheet at 320 px, dark; right to left also narrow and without WebGL2.

## Not seen
Safari, Firefox, a real phone, a screen reader.
