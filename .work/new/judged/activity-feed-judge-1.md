# Activity Feed, judge-1, first time: 98, passes
Commit c25b8d61. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the entries do) | 10 | 9 | B2 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## A
None.

## B
1. Right to left, a sentence that ends in Latin letters (`Harbour plan`) pulls the hour apart: `6:00` stands against the last word with no room, and its `ص` at the other end of the line. The `<time>` in the sentence is not kept to itself. `[unicode-bidi:isolate]` (or `inline-block`) in `ago`, `glass-activity-feed.tsx`. (In Comment Thread it is a flex child, and right.)
2. An entry that is unfolded folds, when Load more brings an older one of the same `group`: its key is its oldest, and that is now another. The scenes have one more on top; one more at the end is not in them. Keep which are unfolded by their entries' ids, or key by the first that was shown.

## Tried and right
- In a box that scrolls: two arrive while one reads further down, nothing moves (0 px), the button is inside the box and brings the newest with the focus.
- 120 people in one entry; a time that is none; an entry with a body, a mark and a dot.
- Looked at: on a panel over a colourful ground with entries waiting and others unfolded, light, dark, 390 px right to left, 320 px, the three sizes; both demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
