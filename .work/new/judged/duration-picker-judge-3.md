# Duration Picker, judge-3: 98. Passed.
Judged at `4bedb55c` (`new100/w2-time`). A: none. B: 2. Wheel Picker, which it lies on, was not judged here.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **B.** One of a unit is said in the plural: "1 days", in the band and to a screen reader. `glass-duration-picker.tsx`, `words.unit`: `formatToParts(5)` is the plural whatever stands there. For the word in the band: `formatToParts(parts?.[i] ?? 0)`, if the wheel may change its word; the width would then have to be that of the longer one. The names of the wheels stay plural.
2. **B.** Four wheels lose all their words under 280 px (German: 290), and then "1 2 1 5" stands there with nothing to say what is what: a GlassPanel on a phone of 320 px. Three wheels: under 200 px (German: 220). That a word gives way whole is Wheel Picker's rule; here the word is all there is. With four units: `unitDisplay: 'narrow'`.

## Run
- The builder's own: CHECK PASS, HOOKS PASS; shoot, edges, scenes ALL PASS. CONSISTENT but for two lines of the tool that take the name of this component for a class. `tsc` by itself was not run.
- Of my own: beside Date Reel (rows, band, greys are one), with no time, off, with ends, light, dark, right to left, forced colours; the form that asks for a time; both wheels flicked with the mouse, the hours past none, the minutes round; a finger (the page does not scroll with it); ends, units and a step that change while it stands; a value set from outside while a wheel is held; 30.5 seconds too many; 200 hours; a number typed.

## Not seen
Safari, Firefox, a real phone, a screen reader.
