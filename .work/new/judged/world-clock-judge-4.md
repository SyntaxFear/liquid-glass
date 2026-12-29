# World Clock, judge-4, first time: 98, no A. Passed (commit 74463a89).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## B
1. With `onRemove`, in a list narrower than about 304 px and with a mouse, the three dots go down alone under the name, and every row is 88 px and not 56. Item says of `meta` that with the dots the words may be 3.5rem, "or they would go down alone"; for `actions` it does not. Repair in `glass-item.tsx:561`: from `actions ? 'min-w-[min(100%,7rem)]'` to `actions ? (swipes ? 'min-w-[min(100%,3.5rem)]' : 'min-w-[min(100%,7rem)]')`. Tried and taken back: at 288 px the dots stand at the end again, rows of 56 and 74 px. Item's own tests must be run after it.
2. The day and the distance are joined by a Latin comma in every language: `${day}, ` twice in `rowOf`, so also in Arabic, Japanese and Chinese. Repair: `Intl.ListFormat(locale, { type: 'unit', style: 'short' })`, as `away` has it.

## Tried
check, consistent, its own scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Panel and bare on a Panel, light and dark; three sizes; seconds; beside an Item; none; an unknown zone; two days apart.
- 288 to 384 px; 320 px with a word too long for its line; right to left; Korean, with the half of the day first.
- A place taken off by the keys: it is told once, and the focus is at the next.
- `at`: over noon, forty quick ones as from a slider, no date at all, the hour before and after London's clocks change. The digits roll, the row stands still.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a swipe by a real finger, a screen reader, a machine that slept.
