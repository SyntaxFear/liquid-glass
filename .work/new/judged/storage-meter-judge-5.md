# Storage Meter, judge-5: 98. Passed.
Judged at `0df8965d` (`claude/project-thread-0ce1ia`). A: none. B: 2.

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
Both in `src/components/liquid-glass/glass-storage-meter.tsx`.
1. **B** (the line over the bar in a narrow place). At 90 px the name stands one letter to a line, 18 lines high, and "70 GB of 128 GB" runs 18 px out over its neighbour; at 60 px also with a name of one letter. The row is `flex items-start justify-between gap-3` with a figure that is `shrink-0`. Let the figure go under the name where there is no room: `flex-wrap` with `gap-x-3` on the row, a least width of about `min-w-[min(100%,5rem)]` and `flex-1` on the name, and `max-w-full` in place of `shrink-0` on the figure.
2. **B** (a size that is no number). `value: Infinity`, as a division by nothing gives it, makes every piece `NaN` px: the bar is empty and the line says "Infinity of 100". `real` in `partsOf` lets it through: `value > 0 ? value : 0` → `value > 0 && Number.isFinite(value) ? value : 0`, as `max` is already asked.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: three heights, plain, full, too much, twelve, none, no `max`, two of one byte beside 99.9 GB; light, dark, without WebGL2, forced colours; on panels in dark, white, green and red places.
- A row with a button, `w-60`, `w-fit`, 90 and 60 px, words that do not end, right to left.
- Sixteen other sets of data one after the other, 30 quick changes; the colour read from the picture when an item changes its colour, when the page goes dark, when the glass around changes its tone: right each time.

## Not seen
Safari, Firefox, a real phone, a screen reader.
