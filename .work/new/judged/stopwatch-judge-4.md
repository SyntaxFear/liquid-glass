# Stopwatch, judge-4, first time: 97, no A. Passed (commit 5af037fc).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 4 of 5 (B3) |

## B
1. The scroll bar of the laps lies on the last figure of every time (six laps or more). Repair in `glass-stopwatch.tsx`, the box of the list and the `ul`: room at its sides for the bar, as Booking Slots has it: `-mx-3` on the scroller and `px-3` within (its lines then stay as wide as the buttons).
2. Right to left, a lap whose name is in Latin letters has no gap before its word: "back, 3Fastest". The `ps-2` lies on the other side, for the name and the word are one run. Repair: `inline-block` on the two spans with `fastestLabel` and `slowestLabel`.
3. `glass-stopwatch-plain.tsx:18`: "84 minutes so far" over a clock that shows 1:23:45. From `Math.round` to `Math.floor`.

## Tried
check, consistent, its own scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Glass beside plain on a Panel, light and dark, while it runs. The red "Stop" pales for a moment where the card lights up under a press in the dark: that is the card's own light, and it goes.
- Start, laps and Stop by the keys: the focus stays on each button; what is said at a lap and at Stop; it stands, goes on from there and is nothing after Reset.
- The first lap and Reset: the card and what is under it slide in step. A lap while the list is scrolled: the same rows stay in view.
- Over the hour: the number gets smaller once, the card keeps its size, the figures do not shake.
- `running` of a parent: run from outside, a Stop that is refused goes on, one that is granted 600 ms late counts from the press; `precision` changed while it runs.
- 320 px with twelve hours and long lap names; right to left; three laps alike (none is named); digits that roll over the hour; reduced motion.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader, a machine that slept.
