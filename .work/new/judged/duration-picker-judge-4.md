# Duration Picker, judge-4, first time: 97, no A. Passed (commit 4bedb55c).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 (B3) |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## B
1. Four wheels in 272 px (a phone of 320 px) lose every unit: "1 2 3 4" under one band, and nobody knows which is which. From 312 px on all are there. Repair in `glass-duration-picker.tsx`, `words.unit(unit, 'short')` at the wheel: with four wheels `'narrow'` ("1d 2h 3m 4s"); the type of `unitDisplay` takes it too.
2. One day reads "1 days" (`words.unit` always asks for the form of 5; Arabic has the same). Repair: ask for the form of the number that stands there, `formatToParts(parts?.[i] ?? 5)`, with days, where it differs in English. (The narrow form of B1 never differs in English.)
3. A `step` that does not go into the unit above: `step={7}` with `max` of two hours. `grain` counts from nothing on, so the end is 1 h 59 and not 2 h 0, "2" is faint and cannot be reached, though it stands on both wheels; `min` can come to a place that is no entry either (`step={45}`, `min` of an hour: 1 h 30). Repair where `low` and `high` are made: count the steps within the unit of the wheel before, as the entries do: with `whole` its length, `base = Math.floor(ms / whole) * whole`, then `base` plus the steps in the rest, and `low` no further than `base + whole`.

## Tried
check, consistent, its own scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- Beside a Date Reel on a Panel, light and dark: the band, its corners, the type and the ring are the same.
- The two ends: End and Home on the hours turn the minutes back; the minutes go round and leave out what is off.
- No time, then a typed 30 and the hours: one length comes out. `null` from outside keeps the wheels where they stood, and Enter takes them. A value from outside; one that is refused turns back.
- A drag tells once, when it stands; a notch of the mouse's wheel.
- Two, three and four wheels at 320, 360, 390 and 430 px, in English, German and Arabic, right to left; off.
- Also at this commit: World Clock's dots in 292 px and Stopwatch's scroll bar beside the figures, both repaired.

Wheel Picker, which it lies on, has its own judges and was not judged here. Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a finger's flick, a screen reader.
