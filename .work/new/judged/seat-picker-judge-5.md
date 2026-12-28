# Seat Picker, judge-5: 97. Passed.
Judged at `a94b8da6` (`new100/w3-pads`). A: none. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 9 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
All in `src/components/liquid-glass/glass-seat-picker.tsx`.
1. **B** (where Tab goes first). `useRoving(plan, '[data-seat]')` takes the first seat there is, also when somebody else has it: with A1 and A2 taken, Tab lands on "A 1, Taken", which the arrow keys themselves pass over. Let it be the first picked one, or else the first that is free; only where all are taken the first.
2. **B** (a longer word on a seat). `label: 'Wheelchair'`, or an id such as "Table 12" that has no row before it, runs out of its seat over the next one and over the row's letter. Put the text in a `span` with `max-w-full truncate px-0.5` in `Seat` (its whole name is said anyway).
3. **B** (tiers that are told apart by a pale colour alone). On a green or a red panel the washes of orange, green and red lie so close to each other that Stalls, Circle and Box can hardly be told apart, and for who sees red and green alike not at all; in forced colours they are the same. The price hangs on it. The least: the full colour of the tone in the ring of such a seat and of its sample (`ring-1 ring-black/8` → the tone's own), and a `title` with the tier and its price.

## Run
- The builder's own: scenes, edges, shoot (three demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: three sizes, five tiers, off, read only, no stage and no legend, a long stage; light, dark, forced colours; on panels in dark, white, green and red places; 150 px, in a card of 240 px, right to left.
- All arrows, Home and End with and without Ctrl, back to the seat one left; one too many; from three to `max={1}`; the seat with the focus taken: the focus stays and goes on from there; other rows; all of them taken; the form.

## Not seen
Safari, Firefox, a real phone, a screen reader.
