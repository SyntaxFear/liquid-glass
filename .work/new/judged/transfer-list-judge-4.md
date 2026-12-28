# Transfer List, judge-4, first time: 97, no A. Passed (commit 379e0abc).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 4 of 5 (B1 is seen in the second) |

## B
1. With `filterable` the arrows stand 20 px over the middle of the lists: their `pt-8` makes up for the name over a list, not for the field (32 px and 8 between). Repair in `glass-transfer-list.tsx`, the div of the arrows: `pt-8` → `${filterable ? 'pt-18' : 'pt-8'}`. Tried and taken back: both middles at 224.
2. In a Dialog the two lists stand one above the other (the Dialog is under 480 px wide inside), 516 px high; in a window of 560 px the second one runs out under the pane. Two Listboxes do the same, so it is Dialog's way with what is too high, but this one is made for such a place. With `className="h-96"` it fits (tried). Repair: say so on the page, under Usage: "In a Dialog give it a height, `h-96`: the two lists share it."

## Tried
check, consistent, its scenes and those of the fields (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Beside a Listbox, light and dark: rows, ticks and corners are the same. With groups, icons, lines under the names, one that stays.
- The whole job with the keys; the focus stays on the arrow; it says "2 moved to Chosen"; an arrow with nothing to send tells nobody.
- A double press sends one alone. What the filter hides goes along, and the count says so.
- A value from outside; fewer options: what is no option stays in the value.
- 2,000 at once: 0.9 s here. No points off: a thousand is more than anybody ticks.
- 320 px by taps, long names, right to left narrow and wide. (Corrected: I wrote that the arrows point where things go there. Wide and right to left they pointed the other way; judge-3 found it. Repaired and seen at 8b0fe23e, with both B.)
- A form: `required` stops it and goes to the list, one entry for each, reset.
- The rows slide in one move, no jump, frame by frame.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
