# Funnel Chart, judge-3: 98. Passed.
Judged at `a1c9c3c0` (`new100/w2-charts`). A: none. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **B.** With one, two or three steps the pane has no room over or under the row, and stands up to 44 px over the top of the chart: on the heading, and cut where the chart is at the top of a page or of something that scrolls (three steps of 168 px, the middle one, its name and half its number gone). The first example of the page has three steps. `glass-funnel-chart.tsx:125`: the least height by default from `n * ROW.height` to `Math.max(n * ROW.height, n > 1 ? 260 : 0)`, about what the lens, the pane and the gaps need for the middle one of three (reckoned, not tried); or in `ReadingGlass` (shared): where neither side fits, the one with more room in the window.
2. **B.** Under 1,000 the numbers take up to three places by themselves (333.333 beside 1,000 and 200), as in Chart. People are counted whole. Say in the page's row for `format` that `{ maximumFractionDigits: 0 }` does it.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: over Bar Chart lying down with the same numbers (names, bars, corners and colour are one with it); light, dark, on a GlassPanel, without WebGL2, forced colours, right to left; 390 and 320 px; long German and Arabic names with money at 320 px; a step larger than the first, a gap, one under zero, zero, and one in a hundred thousand; ten steps in 160 px; one step.

## Not seen
Safari, Firefox, a real phone, a screen reader.
