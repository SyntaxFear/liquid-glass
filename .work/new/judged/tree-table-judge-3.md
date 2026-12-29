# Tree Table, judge-3: 99. Passed.
Judged again at `379e0abc` (`new100/w3-lists`); 95 with one A at `b9f636e7`. A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 19 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## The two of before, tried again
1. A link and a button in the first column, with and without `selectable`: each does its own work and nothing opens or is ticked. A press on the name beside them still opens. Repaired.
2. A double press on a name marks no word. Repaired.

## To change
1. **B.** Right to left the chevron of a shut row points away from its name (›); Tree View's, beside it, points to the name (‹). `Glyph` turns itself round there (`glass-parts.tsx`, `rtl:-scale-x-100` for every `-left` and `-right`), and `glass-tree-table.tsx` turns it once more. Leave out `rtl:rotate-180` where it is shut; the open one is right as it is. I did not see this the first time.

## Run
- The builder's own at this commit: CHECK PASS, CONSISTENT, HOOKS PASS, scenes ALL PASS. shoot and edges passed at `b9f636e7` and were not run again.
- The change since: read.
- Of my own at `b9f636e7`, with pictures: over a Data Table with the same columns, three levels, half ticks and an empty folder; light, dark, right to left, forced colours; both demos at 320 px, one row being fetched; in a Dialog at 390 px, dark, `bare`, with the names that stay. At this commit: over Tree View, both ways round.

## Not seen
Safari, Firefox, a real phone, a screen reader.

## Since then
At `8b0fe23e` the `rtl:rotate-180` is gone. Read; no new picture.
