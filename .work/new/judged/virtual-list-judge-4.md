# Virtual List, judge-4, looked at again at 80928b89: still 100, nothing open.

- `rowProps`, the words in the middle of an empty list, Home and End left to a tree: read and seen, in JSON Viewer too.
- Again: sixty jumps by chance, another width and back, fifty above, half gone, `scrollTo` in every way, End and Home in rows of 40 to 300 px. check, consistent: pass.
- Its scene test fails now and then on "a press is on the row under it" (3 of 4 runs here). The test is at fault, not the list: it presses while its last turn of the wheel is still to be drawn, so the finger goes down on one row and up on another, which no list calls a press (events written down in 18 runs, the same in all 5 that failed; 60 other presses after the wheel were all right). Repair, `virtual-list.cjs:21`: `await settle(p, 200)` before `p.mouse.down()`.

---

# Virtual List, judge-4, second time: 100, nothing open. Passed (commit b9f636e7).

20, 20, 15, 15, 10, 15, 5.

- End and Home: 3,000 rows of 40 to 300 px, with and without motion, and 500 Items: the last and the first row at the first press, each time, and again.
- The same rows beside a GlassItemGroup, light and dark: hairlines, corners and the chosen row are the same. The group itself is as it was.
- All of the first time again: sixty jumps by chance, another width and back, fifty above, half gone, `scrollTo` in every way, hidden and back, Tab, a focused row that is taken, 25 ms at most for a frame.
- check, consistent, its scenes (ALL PASS; one line, "a press is on the row under it", failed once while five other programs ran, and passed by itself), the first demo in light, dark, phone and no WebGL.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone's flick, a screen reader.

---

# Virtual List, judge-4, first time: 95, one A open (commit 69f5ca57). Not passed yet.

| | points |
| --- | --- |
| the kit's own parts | 19 of 20 (B1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 6 of 10 (A1) |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## A
1. **End and Home do not come to the end where the heights are not known beforehand.** The file says "End goes to the last of a million". 3,000 rows of 40 to 300 px, the focus on a button in a row: End stands at 2985, a second End at 2996, Home at row 5 to 13; with less motion the same. The browser goes to where the end was before the rows there were measured. (With rows of 48 and 56 px End is right, and Home stands 3 px short.) `scrollTo` does it right, for it goes there again until the heights are known: let the keys go the same way. Repair in `glass-rows.ts`, `bind`: a `keydown` listener on `to.parentElement` (not in the capture phase, so after `free`); for End and Home without a modifier, not `defaultPrevented` and not from an input, textarea, select or contenteditable: `preventDefault()`, then `goal = { index: end ? last : 0, align: end ? 'nearest' : 'start', until: performance.now() + 500 }`, `goTo(placeOf(…))`, `look(view.version + 1)`; and taken away again with the others. Tried and taken back: End stands on 2999 and Home on 0, at the first press, in every case above, and all its scenes pass. Case: uneven rows, a guess that is too low, both keys once.

## B
1. Rows in a GlassItemGroup have a hairline between them, and the same GlassItems in this list on the same pane have none. The line of Item asks for its Group (`glass-item.tsx:559`) and for rows that are siblings. Repair in `glass-virtual-list.tsx`: the `li` draws it, for every row but the first of all (`i > 0`): `LINE`, one px, at its top, from where the words of an Item begin; hidden, as Item's, where this row or the one before it is chosen or under the pointer (`has-[[data-selected],[data-pressable]:hover]`). With a prop to leave it out for rows that are not of this kind (`lines={false}`).

## Tried
check, consistent, its own scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Beside a GlassItemGroup with the same rows, light and dark.
- Sixty jumps by chance, short and over many screens, through rows of unknown height: after each the sight is full, with no gap and no overlap.
- Another width and back: the same row at the same px. Fifty come in above, half of all go: what one looks at stays. Three are left; hidden and shown again: the same place.
- `scrollTo` start, center, end, nearest, the last, the first.
- Tab, a row far away, Tab goes on; the row with the focus is taken.
- Scrolled by 90 px a frame: no frame over 26 ms here.
- Fields as rows, two rows, none; 320 px; right to left.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone's flick, a screen reader.
