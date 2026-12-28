# Tree Table, judge-3: 95. Not yet: one A.
Judged at `b9f636e7` (`new100/w3-lists`). A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 6 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
1. **A.** A link or a button of yours in the first column does its own work and the row's too: a press on a link beside "Travel" follows it and opens Travel, a press on a small button there shuts it again; with `selectable` both tick the row "Gifts". The head of the file says "Controls of yours in a cell keep their own". `glass-tree-table.tsx`, the `onClick` of `data-glass-tree-name`: nothing where the press began on a control inside it (`event.target.closest('a,button,input,select,textarea,label,[role=button],[contenteditable]')`, inside `currentTarget`), or where `event.defaultPrevented`. A case for it in the scenes.
2. **B.** Two quick presses on a name open and shut it, and leave the word marked in blue. `noText` stops that only with Shift: `event.shiftKey || event.detail > 1`.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: over a Data Table with the same columns (boxes, rows, lines, greys are one), with three levels, half ticks and an empty folder; light, dark, right to left, forced colours; both demos at 320 px, one row being fetched; in a Dialog at 390 px, dark, `bare`, with the names that stay and the rest scrolled.
- Without: controls in the first column; a double press.

## Not seen
Safari, Firefox, a real phone, a screen reader.
