# Equalizer, judge-6: 98. Passed. No A.
Commit 7602f403. Parts 20, surface 20, sizes 15, colours 15, hover, press and focus 8 of 10 (B1), motion 15, demos 5.

Run: scenes, edges, shoot (all three demos), check and consistent all pass. My own, light and dark: beside XY Pad and Slider (same field, track, blue and white drop); held, pulled far, held still, let go, then on by the keys (the ring stands round the band, and only for keys); disabled; from 0 to 100 percent with a curve; six bands on 112 px; without values, in a colour of its own; on a Card over night blue in a light page. Read whole: missing, wrong and too many values, steps, late and refusing parents, Escape, a hand called off, a form's reset, a fieldset. No sound anywhere.

## B
1. Where there is no room for every word, only every second or third band has its value (`glass-equalizer.tsx`, `row`, `i % every ? null : …`). Whoever pulls one between them, on a phone with 31 bands most of them, sees no number at all while it moves. Repair: in the row of values the band held or focused last always stands, and those within `every` of it that would touch it are left out. That needs the band in state beside `hand.current.band`. Case: 31 bands at 390 px, hold the second: its value stands over it. No second judging.

## Afterwards, at 3e2bc01e
B1 is repaired: the band touched last always has its value, and those that would touch it are left out. Diff read; scenes (with the case), edges, check, consistent pass. 98 stands.
