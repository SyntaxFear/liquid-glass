# Virtual List, judge-3: 93. Not yet.
Judged at `69f5ca57` (`new100/w3-lists`). A: 1. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 19 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 11 of 15 |
| the demos and the page | 4 of 5 |

## To change
1. **A.** The End key does not go to the end where rows are of different heights. The browser glides to the end as it was when the key was pressed; the rows that find their height on the way make the box longer. A thousand GlassItems with the four texts of your second demo, `h-80 w-80`, estimate left at 48, focus in the list, 1.2 s after the key: 80 px short (119 with reduced motion), 0 at the second press. A million of the same: 424 px short at row 999,944, and the second and third press go some rows on, to 999,949 and 999,955. Home stops short the same way (rows 0 to 4, 56 px down), once. With even rows both are right. `glass-virtual-list.tsx`, head: "End goes to the last of a million". Repair, in `glass-rows.ts`, `bind`, where `keydown` only lets go of the goal: for Home and End with no modifier and not from a field, `preventDefault()` and go to the first or last row as `scrollTo` does, which holds on to it for 500 ms.
2. **B.** GlassItems here have no hairline between them, those of GlassItemGroup do: `HAIRLINE` in `glass-item.tsx` asks for a row that is not a first child, and here each is alone in its `<li>`. Side by side the two lists differ in this only. Either the line for `li + li` here too (not by place in the page, but by `data-index` over 0), or a word in "decided" that it is meant.
3. **B.** The spinner of an empty list stands at its top, while "Nothing here" stands in its middle: `ref={foot}`, `h-12`, with `m-auto` as long as there are no rows.
4. **B.** "A million is fine" on the page: with uneven rows of a million, each newly drawn row lays out all of them again (`measure`, `planOf`). Sixty turns of 350 px: a frame of 23 ms in the middle, 45 at worst; with 100,000 it is 17 and 24. In `planOf`, begin at the first row that changed and add the difference to the rest, without the look into `known`; or say a hundred thousand.

## Run
- The builder's own: CHECK PASS, CONSISTENT (both files), HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: beside GlassItemGroup (place and size of the rows are the same to the px), long, empty, loading; light, dark, right to left, forced colours; in a Dialog and a Sheet at 390 px.
- Without: uneven rows of text, gone to 500, then narrower and wider (the row stays to the px); 12,000 px up with the wheel over rows never drawn (no empty frame); a finger upwards six times; a list that goes to its last row as it is mounted; the arrow and page keys.

## Not seen
Safari, Firefox, a real phone (a flick that goes on by itself), a screen reader.
