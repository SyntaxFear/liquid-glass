# Scatter Plot, judge-4, first time: 97, no A. Passed (commit d92555af).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 4 of 5 (B2) |

## B
1. At 320 px with eight digits and cents and a long name the pane is 203 px wide, no side has room for it, and it lies over the lens: every point is hidden by its own numbers (24 of 24 read with the keys). With the two demos at 390 px it never happens (0 of 24 each). Beside a tall lens there is no other place, but a round one has room over or under it. Repair: `beside` in `glass-chart.tsx` (`ReadingGlass`), after the side is chosen: where the lens is round (`height <= width`) and the pane still reaches over it, `y` is `y - height / 2 - BESIDE - h` if that is not under 0, else `y + height / 2 + BESIDE` if it ends inside the room, and else as now.
2. `check.cjs` says 3 FAILED: it takes `{ name: 'Mill House'` in the example of the page for a prop that the file does not have. Repair: in the three rows of the page's example (`.work/new/scatter-plot.md`, "Usage") the numbers come first: `{ km: 2.4, price: 140, name: 'Mill House', place: 'In town' }`. It has to pass before it is handed on.

## Tried
consistent; its scenes (ALL PASS); both demos in light, dark, phone and no WebGL. Mine:
- On a Panel over a Line Chart, light and dark: legend, scale, numbers and lines are the same.
- Bubbles: a small one on a large one is seen and is read; nothing leaves the plot.
- Eight groups: six colours and shapes, then grey. One point; under zero on both sides; a half row is left out; none.
- Eight on two spots: "Twin 6, Twin 0, Twin 1 +4", and the keys say each one.
- 320 px by a tap, long words, Arabic names; right to left: the scale is turned round and the arrow to the left goes on.
- The keys, Page Up, the ends and past them, Escape. New data while one is read: the points travel, the same name stays read. Fewer than the one that was read: nothing breaks, it speaks of the first again.
- 3,000 points under a moving pointer: 21 ms a frame without the glass, 80 ms with it drawn without a graphics card.
- Reduced motion: at once.
- The two repairs of the Candlestick at this commit: the scale says $3.75, $3.50, $3.25, $3.00 (seen); the room around a price that never moved (read, not seen).

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
