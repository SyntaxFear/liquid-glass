# XY Pad, judge-5: 100. Passed.
Judged afresh at `5c63c75e` (`new100/w3-pads`). A: none. B: none. The first time, at `026945c5`: 96, below.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## What was open, tried again
1. The field and its grid on glass: on panels in dark, white and green places, in a light page and in a dark one, the field is there and its lines are quiet; on the page itself nothing has changed. Also without WebGL2.
2. Past the ends: `{ x: 500, y: -20 }` is now written 100 and 0, where the drop and the inputs stand; a range that gets smaller while it is there likewise. An arrow key goes on from the end.
3. `aspect-square w-40`: the field takes all that is left, nothing is empty under it.

## What else changed, looked at
- `useGlassInk` watches the tone of the glass; the forbidden cursor in a fieldset that is off.
- The builder's own: scenes, edges, shoot ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. My own of the first time were all run again: 30 quick moves and one commit, held keys, Tab in a drag, no range, a finger in a Sheet, ten places.

## Not seen
Safari, Firefox, a real phone, a screen reader.

---

# The first time: 96
Judged at `026945c5` (`new100/w3-pads`). A: none. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 13 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
All in `src/components/liquid-glass/glass-xy-pad.tsx`.
1. **B** (greys on glass). The field and its grid take the page's `well` and `track`, whatever glass they lie on. On a dark GlassPanel in a light page the six lines are nearly white (`#c6c5c9` on black), as loud as the two blue ones, and the field itself is gone; on a white one in a dark page they are nearly black, and the drop at rest is white on white. As Joystick's marks now do it: read the ink of the glass around (`MARKS` and the watching of `data-glass-tone` there), and draw the field with it at 0.055 and the lines at about 0.18, in `draw` and in the plain one. On the page itself nothing need change.
2. **B** (figures past the ends). `value={{ x: 500, y: -20 }}`, or a range that gets smaller while it is there (0 to 100, then to 50, with 64 in it): the drop and the inputs stand at the end and say 100, 0 and 50; the words over the field say 500, -20 and 64. `figure(value.x, x, …)`: hand it the value kept between `min` and `max`, as the slider is; what `onValueChange` hears can stay as it is.
3. **B** (a shape of your own). `aspect-square w-40` keeps the field at 3 to 2 and leaves 25 px empty under it, for `ownHeight` knows only `h-` and `size-`. Let the field also take the rest (`min-h-14 flex-1`) where `className` has an `aspect-`; a square is what a pad is often wanted as.

## Run
- The builder's own: scenes, edges, shoot (three demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: beside Slider and the Color Picker's button, at rest, held and off; light, dark, without WebGL2, forced colours; on a panel with a colour of its own, in a dark, a white and a green place.
- `flex-1`, `h-24`, `h-10`, `h-full`, `max-w-32`, `min-h-36`, a place 90 px wide.
- A parent that draws again on every value: 30 quick moves, one commit; two arrows held together, one commit; Tab in the middle of a drag; ranges, steps of 7 and no range at all given while it is there; values between two steps; keys do not scroll the page; with a finger in a Sheet at 390 x 667 the drop moves and the Sheet does not.

## Not seen
Safari, Firefox, a real phone, a screen reader.
