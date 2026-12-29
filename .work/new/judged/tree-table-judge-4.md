# Tree Table, judge-4, second time: 100, nothing open. Passed (commit 379e0abc).

20, 20, 15, 15, 10, 15, 5.

- A1: three that fail in the same moment all shut, and what is told is [b c], [c], [].
- B1, B2: the ring stands round the box; after a press on a box the arrow goes on to the next row, and the space is still the box's.
- B3: said on the page.
- All of the first time again: the keys, ticks, from box to box with Shift, a button in a cell, the row with the focus taken, a new one before it, two that load at once, 320 px both ways, a tap, a Dialog.
- check, consistent, its scenes (ALL PASS), the first demo in light, dark, phone and no WebGL.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.

---

# Tree Table, judge-4, first time: 93, one A open (commit b9f636e7). Not passed yet.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B3) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 4 of 10 (A1, B1, B2) |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## A
1. **Where several rows fail to load at once, only the last one shuts.** Three rows open at first (`defaultExpanded`), all three answers fail together, as they do without a network: two stay open, with an arrow that points down, nothing under them and "Not loaded" beside them; the next press shuts them, and only the one after tries again. The page says that the row shuts and the next press tries again. Each `toggle` starts from the `expanded` of the last render, so the second undoes the first (told: [b c], [a c], [a b]). Repair in `glass-tree-table.tsx`: before `toggle`, `const now = useRef(expanded); now.current = expanded`, and in it `now.current = to ? [...now.current, id] : now.current.filter((one) => one !== id); setExpanded(now.current)`. Tried and taken back: all three shut (told: [b c], [c], []). Case: two that fail in the same moment.

## B
1. The ring of the keys is 20 px high and 22 px boxes stand in it: the box cuts through its line at the top and the bottom. Repair: on the div with the ring, `-my-1 py-1` beside its `-me-1.5 px-1.5`: 28 px, no row grows. Tried and taken back, light and dark.
2. After a press on a box the arrow keys do nothing: the focus is on the box, which is no stop of Tab's, and `keys` takes only a row for its target. In Tree View they go on. Repair in `keys`: where the target is the row's own box and the key is not the space, the row is taken for it (`target.closest('tr')`). Tried and taken back: down goes on to the next row.
3. 2,460 rows open: 390 to 450 ms here from the press to the next picture, and 130 for a tick. Every open row is in the page. That is fair for a table, but the page should say it: under "avoid", "More than a few hundred rows open at once: let them come with `loadChildren`, or use Data Table's pages".

## Tried
check, consistent, its scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Beside a GlassTable: header, lines, figures and corners are the same. Bare in a Dialog in the dark; Escape shuts the Dialog.
- The keys: in, out, open, shut, the ends, letters; right to left. The first and the last row under a header that stays are not covered.
- Ticks: half and whole, from box to box with Shift, all and none; a button of mine in a cell does its own.
- The row with the focus taken out of the data: the next has it. A new one before it with rows in it.
- Two that load at once: both come.
- 320 px with long words, Arabic, a column that stays, compact; a tap opens.
- Reduced motion: nothing slides.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
