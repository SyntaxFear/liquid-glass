# Candlestick Chart, judge-4, first time: 98, no A. Passed (commit faac238a).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## B
1. Where all prices are the same (50, four days long) the scale runs from 0 to 50 and the candles lie on its top line, though the page says that it begins where the prices do. `layOut` in `glass-chart.tsx:937`: `flat` takes `lo === hi` for every kind. Repair: bands with no `mark` do not go to zero there but get room on both sides: before line 937, `if (lo === hi && bands && !mark) { const room = Math.abs(lo) * 0.02 || 1; lo -= room; hi += room }`.
2. Money on the scale: "$3.75, $3.5, $3.25, $3" one under the other, in the first demo. From Chart, and seen in every chart with such prices, but prices are what this one is for. Repair: `tickFormat` in `glass-chart-scale.ts` (or its call at `glass-chart.tsx:947`) gives `minimumFractionDigits` the digits of the tick that needs the most, for `style: 'currency'` and where nothing is shortened to K or M: $3.75, $3.50, $3.25, $3.00.

## Tried
check, its own scenes and the Funnel's (ALL PASS), both demos in light, dark, phone and no WebGL. consistent names one thing, `bg-current/30` at `glass-chart.tsx:1019`: the known one, moved by the new lines. Mine:
- On a Panel over a Line Chart, light and dark: the scale, the names and the lines are the same.
- One day; a gap; no highest and lowest; the two the wrong way round; closed where it opened; 200 days in 420 px.
- 320 px by a tap, with millions and long words: no number is cut; right to left with Arabic months, and the arrow to the left goes on in time.
- In a Dialog, light and dark: the lens shows the candle, and has no grey of its own.
- The keys and past the end; new rows while it is read: candles and lens go together in every frame sampled; fewer rows than the one that was read, the glass goes; none.
- Reduced motion: at once.
- Funnel Chart at this commit: its values stay under the top of the chart (three steps, 320 px).

The first glass of a page stood still for 11 to 15 seconds here when it was sent to the other end at once. It is the same in the Line and Funnel Chart, comes once, and all of it is the browser drawing WebGL without a graphics card. The engine is not touched by this branch, so nothing is taken off for it. It cannot be told here how long that takes on a real one.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
