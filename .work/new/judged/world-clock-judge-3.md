# World Clock, judge-3: 99. Passed.
Judged again at `4bedb55c` (`new100/w2-time`); 95 at `74463a89`. A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## The two of before
1. The three dots stay at the end of the row at 280, 300 and 312 px and in a Dialog at 390 px; rows are 56 px, or 74 where the line of the day takes two. Repaired, in `glass-item.tsx`.
2. The line of the day on a right-to-left page: `dir="auto"` is there. Repaired; I read it and took no new picture of it.

## To change
1. **B.** At 280 px the way there is torn in two: "Friday, +4h / 30m". `glass-world-clock.tsx`, `away`: the spaces in it as `\u00a0`, so that it goes to the next line whole.

## Run
- The builder's own scenes at `4bedb55c`: ALL PASS. Check, consistent, hooks, shoot and edges passed at `74463a89`; of these only hooks was run again.
- What I tried of my own the first time: beside a plain Item list, the three sizes, light, dark, forced colours; long names with seconds at 320 px; the slider of the second demo; the swipe; the seconds for 4 s; a clock put on by a day; a moment beyond all dates; odd zones.
- The change to Item: read, and seen in these rows. Its own demos I did not run.

## Not seen
Safari, Firefox, a real phone, a screen reader, a machine that really slept.
