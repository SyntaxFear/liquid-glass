# Leaderboard, judge-1, first time: 99, passes
Commit fad3d27f. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what it does) | 10 | 10 | |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## A
None.

## B
1. On a 320 px page, on the steps, a name breaks inside a word: `Kwame Mensa` / `h`. The steps have 24 px at each side of them and 4 px in each. `px-6` on the `ol`, `glass-leaderboard.tsx`: less where it is narrow (`px-3`), or the smaller letters of the line under it.

Not counted: sums of parts (`0.1 + 0.2` and `0.3`) are written alike and have two places. The score is yours to round; a word of it on the page would help.

## Tried and right
- An endless score, four with the same one, two who are you, `max` 2 with steps; dots only where somebody stands between.
- 120 rows put in 20 orders one after the other, faster than they can travel: at rest all are in order and no animation is left.
- Looked at: steps, a card and the three sizes over a colourful ground, light, dark, 390 px right to left, 320 px, the focus on a step, and halfway through a change of places; both demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
