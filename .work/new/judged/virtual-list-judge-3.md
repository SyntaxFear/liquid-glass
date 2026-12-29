# Virtual List, judge-3: 100. Passed.
Judged again at `b9f636e7` (`new100/w3-lists`); 93 at `69f5ca57`. A: none. B: none.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## The four of before, tried again
1. End and Home, a million GlassItems with the four texts: End, Home, End, each pressed once: row 999,999 with 0 px to go, row 0 at the top, row 999,999 again. Repaired.
2. Beside a GlassItemGroup: the same hairlines, gone on both sides of the chosen row and of the one under the pointer. Repaired.
3. The spinner of an empty list: `m-auto` is there. I read it; it lay outside my picture.
4. A million uneven rows, sixty turns of 350 px: a frame of 17 ms in the middle (23 before), 42 at worst (45). Good enough for what the page says.

## Run
- The builder's own at this commit: CHECK PASS, CONSISTENT (both files), HOOKS PASS, scenes ALL PASS. shoot and edges passed at `69f5ca57` and were not run again.
- `glass-item.tsx` in `consistent.cjs`: 3 lines, all of them older than this change. The change to Item and to `glass-parts.tsx`: read, and a GlassItemGroup looked at. Item's own demos I did not run.
- Of my own at `69f5ca57`, with pictures: beside GlassItemGroup, long, empty, loading; light, dark, right to left, forced colours; in a Dialog and a Sheet at 390 px. Without: uneven rows of text gone to, then narrower and wider; 12,000 px up with the wheel over rows never drawn; a finger upwards six times; a list that goes to its last row as it is mounted; the arrow and page keys.

## Not seen
Safari, Firefox, a real phone (a flick that goes on by itself), a screen reader.

## Since then
At `80928b89`: `rowProps`, no rows in the middle of a list with a height, Home and End left to a tree. The change read; CHECK PASS, CONSISTENT, its scenes ALL PASS; the empty one and the rows seen in JSON Viewer. Still 100, passed.
