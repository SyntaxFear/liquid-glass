# Cascader, judge-4, second time: 100, nothing open. Passed (commit 80928b89).

20, 20, 15, 15, 10, 15, 5.

- My three B are repaired, seen: no row stands outside the glass while it opens; it stops at its very end (262 of 262); a bar along the lower edge says that more lies beside.
- New: the side with more to show fades, right in both directions; the search finds "óne" and "VAKE" whatever the accents and capitals; right to left the names stand in their order.
- Again: the whole job with the keys, a value from outside, a way taken out, the search, fetching that fails and comes, Escape in a Dialog.
- check, consistent, its scenes: ALL PASS.

Not run by me: edges, hooks, tsc. Not seen: Safari, Firefox, a real phone, a screen reader.

---

# Cascader, judge-4, first time: 96, no A. Passed (commit 8b0fe23e).

| | points |
| --- | --- |
| the kit's own parts | 19 of 20 (B3) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 13 of 15 (B1) |
| demos | 5 of 5 |

## B
All three were tried together in `glass-cascader.tsx` and taken back; its scenes passed with them.
1. While it swells out of the field, the lists after the first are there before the glass is: a chosen row stands half outside its edge, and the lines between the lists hang out under it (four lists, one picture on the way, light and dark). Their rows are all `placed(0)`. Repair: `placed(level ? 0 : i + (search ? 1 : 0))` → `placed(i + 2 * level + (search ? 1 : 0))`, and on the line between two lists `data-glass-item="" style={placed(2 * level)}`. In the same picture only the first list is there then, and nothing is outside. One that comes later is not late: the pane is open already.
2. Opened with more lists than there is room for, it stops 2 px before the end (450 of 452 at 320 px, 260 of 262 at 700): the chosen row is cut straight at its end. The pane has its last width after it scrolled. Repair: in the `ResizeObserver`, where the width is another and nothing slides (`!el.getAnimations().length`), scroll to the end again. Then 262 of 262.
3. With a mouse nothing says that lists lie outside, to the left: they are cut off at the edge, with no bar (five deep at 700 px). Repair: `<GlassScrollBar axis="x" of={strip} />` after the strip, and `relative` on the Field around it.

## Tried
check, consistent, its scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Beside a Select and an Input, light and dark, open: rows, ground, check and field are the same.
- The whole job with the keys, a letter, the ends, in and out; the focus goes back to the field; opened again it stands on what is chosen.
- A value from outside while it is open; the open way taken out of the options; cleared.
- The search over five steps, two words in any order, Enter.
- Fetching: waits, fails, again, comes; the focus goes in by itself; told once.
- At the lower right corner of the window; 320 px both ways; in a Dialog in the dark, where Escape shuts the lists alone.
- The width goes from 743 to 365 and from 365 to 554 in one move, frame by frame.
- Transfer List at this commit: both of my B are repaired (seen), and right to left the arrows point where they send.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
