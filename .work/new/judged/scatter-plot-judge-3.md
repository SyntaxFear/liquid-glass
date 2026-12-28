# Scatter Plot, judge-3: 98. Passed.
Judged at `d92555af` (`new100/w2-charts`). A: none. B: 2, and the first has to be made before it is joined.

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
1. **B, but a check fails.** `check.cjs` on this commit: 3 FAILED, not PASS as the handoff says. It takes `name: 'Mill House'`, `'Pier House'` and `'Summit House'` in the page's first example for props of the component. `.work/new/scatter-plot.md`, "Usage": call the field `house`, not `name`, with `label="house"`.
2. **B.** Right to left, numbers under zero have their minus behind them on both scales: "20-", "40-". On the pane they are right. Chart's own scale does the same (seen on GlassChart with -50), so it is older than this one. `glass-chart.tsx`, `Axis`: the words of a number in `dir="ltr"`, or `[unicode-bidi:isolate]` with it, on the upright scale and, here, on the lower one.

## Run
- The builder's own: CONSISTENT, HOOKS PASS; shoot and edges ALL PASS; its scenes, and those of Candlestick, Radar and Funnel Chart at this commit, ALL PASS. `check.cjs`: see 1. `tsc` by itself was not run.
- Of my own, with pictures: under a Chart with the same numbers (scale, lens and pane are one), light and dark; eight groups on both sides of zero, plain and as bubbles, also on a GlassPanel, right to left, in forced colours; both demos at 320 and 390 px, read with the keys; in a Dialog, light, and a Sheet, dark, read with the mouse.
- The two of the Candlestick Chart: the changes read, and its scenes pass, with the new cases.

## Not seen
Safari, Firefox, a real phone, a screen reader. The finger only by the builder's test.

## Since then
At `9d8649d6` both B are repaired: CHECK PASS, and right to left the minus stands before its number, on the scales and in the pane. Seen.
