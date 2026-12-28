# Candlestick Chart, judge-3: 98. Passed.
Judged at `faac238a` (`new100/w2-charts`). A: none. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
1. **B.** At 320 px one row (the tenth of 22) shows "Chan…" for "Change": the word has 0.03 px too little, so a browser cuts it by three letters. `glass-candlestick-chart.tsx`, `least` of the ReadingGlass: from `roomy.value + Math.min(roomy.label, NAME)` to the same `+ 6`, for the gap of 4 px between the two is not counted in it.
2. **B.** A single price that never moved (5, 5, 5, 5, the first row of a new thing) stands on a scale from $0 to $6, while the page says that the scale begins where the prices do. `glass-chart.tsx`, `layOut`: `flat` brings zero in also for `bands` with no `mark`. Either half a step under and over it, or the page says so.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS; the scenes of Funnel and Radar Chart at this commit too. `tsc` by itself was not run.
- Of my own, with pictures: over Line and Bar Chart with the same prices (scale, names, lens and pane are one); light, dark, on a GlassPanel, right to left, forced colours, without WebGL2; 390 and 320 px, every row read; a chart of 120 px; prices of 0.00012 by the hour; the second demo from months to weeks.
- The shared repair of the lens: in a Dialog, Line, Donut, Radar, Funnel and Candlestick Chart, light, and the last one dark and in a Sheet at 390 px. The drawing is seen through the lens in each. The pane of a Funnel of three steps stays under its top.

## Not seen
Safari, Firefox, a real phone, a screen reader.
