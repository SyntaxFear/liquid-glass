# Cascader, judge-3: 99. Passed.
Judged again at `80928b89` (`new100/w3-lists`); 95 with one A at `8b0fe23e`. A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## The three of before, tried again
1. "valparaiso" finds Valparaíso and "tromso" finds Tromsø. Repaired.
2. Right to left the way reads from the right, Europe / Norway / Tromsø, in the field and in the found rows. Repaired.
3. At 390 and 320 px the side with a list before it fades, right to left on the other side. Repaired.

## To change
1. **B.** New with the `<bdi>`: each name is marked by itself, so a name without a match stays full while the one with it steps back. "par" gives a full "Americas / Chile /" and a pale "Val", "aíso"; what stands out is what was not found. `glass-cascader.tsx`, `Way`: where any name on the way has a match, the names without one and the " / " take `opacity-60` too. As before the change, when the way was one text.

## Run
- The builder's own at this commit: CHECK PASS, CONSISTENT, HOOKS PASS, scenes ALL PASS, edges ALL PASS. shoot passed at `8b0fe23e` and was not run again. `tsc` by itself was not run.
- Of my own, without WebGL2, with pictures: open at 390 and 320 px, light, dark, right to left; five searches. The rest is of `8b0fe23e`: beside Combobox and Select, forced colours, at the edges of a window, in a Dialog and a Sheet, in a form.

## Not seen
Safari, Firefox, a real phone, a screen reader.

## Since then
At `6b1a01f1` the B is repaired: with "par" only those letters stand out. Seen; scenes ALL PASS.
