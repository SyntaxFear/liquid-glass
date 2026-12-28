# Radar Chart, judge-3: 99. Passed.
Judged afresh at `a1c9c3c0` (`new100/w2-charts`); 97 at `374790be`. A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## The three of before
1. The name under the lens: it fades while its spoke is read, and only where the lens reaches it ("Kitchen", "Neighbourhood"; "Bed" at 70 of 100 stays). Repaired.
2. The names in the pane at 320 px: from "L…" to 92 px of 97. Repaired.
3. `dir="auto"` on the names, in the pane and over the chart. Repaired.

## To change
1. **B.** At 320 px with two shapes and one long name the drawing is 62 px high in a box of 280: the names at the sides may take 64 px each, or 30% of the width. Nothing is wrong or cut in it, and Chart has no better way; only if you touch it again: `NAMES.share` 0.3 to 0.24 under 360 px, since a name may take two lines.

## Run
- The builder's own, at `a1c9c3c0`: CHECK PASS, CONSISTENT, HOOKS PASS, scenes ALL PASS (with the finger that has rested and goes round downwards, and the quick swipe that scrolls). Edges and shoot were not run again for it. `tsc` by itself was not run.
- Of my own, with pictures: two shapes at 600 and 320 px by the keys; Donut Chart by the keys. The whole diff read, `glass-chart.tsx` too.

## Not seen
Safari, Firefox, a real phone, a screen reader. I did not measure Chart's four demos again after the change to the finger.
