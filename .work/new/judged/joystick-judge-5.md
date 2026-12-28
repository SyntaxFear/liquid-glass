# Joystick, judge-5: 100. Passed.
Judged afresh at `4422c684` (`new100/w3-pads`). A: none. B: none.
The first time, at `695d3d5a`: 97, three B, below.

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
1. The ring takes no colour inside the dead zone, and begins at nothing where the value does: right.
2. A label of its own in a `<GlassField disabled>`: words and stick are both off, in the picture and to the hand: right.
3. One axis says one number: right.

## What else changed, looked at
- The marks take the ink of the glass: on cards over green, red, white and black, light and dark, and on panels in dark and white places. All can be read.
- `axis` and `directions` changed while it is held, arrows under a hand: the builder's new cases, and the code read.
- The builder's own at this commit: scenes (77 lines) and edges ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. One run of the scenes, with three browsers at once, ran out of time before the page was there; run again it passed whole.

## Open, and not of this one
A Knob or RangeSlider with a label of its own in a disabled Field dims its words and stays on: for the lead.

---
# The first time: 97
Judged at `695d3d5a` (`new100/w3-pads`). A: none. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 8 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
All in `src/components/liquid-glass/glass-joystick.tsx`.
1. **B** (colour). The ring takes colour inside the dead zone, where it says 0, 0. In the Walk demo (`deadZone={0.4}`) a push of a third of the way shows a blue arc as wide as an eighth of the ring, and nothing walks. The arc should begin where the value does. In `draw`, `const out = Math.min(1, Math.hypot(now.x.x, now.y.x))` → the same less the dead zone, as `leaning` counts it: `Math.max(0, (far - dead) / (1 - dead))`; the same for `out` of the SVG. Hand `Stick` the dead zone, and take the one clamp (`Math.min(0.9, Math.max(0, deadZone || 0))`, written twice already) into a function of its own.
2. **B** (off). With a `label` of its own inside a `<GlassField disabled>` the words dim (`OFF_AROUND`) and the stick does not: it is not off and can be pushed. The page says "a disabled Field does the same". `GlassJoystick` should ask `useFieldControl()` once itself, outside its own Field, and hand `disabled || !!around?.disabled` on to Pad, Field and label. Tried without a label: right. RangeSlider with a label shows the same dim words over a slider that is not dimmed: for the lead, no fault of this one.
3. **B** (what is said). With `axis="x"` it says "100%, 0%", with `axis="y"` "0%, 100%": the other half never changes. Say only the one that can.

## Run
- The builder's own: scenes, edges, shoot ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: the three sizes under Knob's three and over Slider, light, dark, without WebGL2, forced colours, off, held at a slant; on a GlassPanel with a colour of its own, on a dark card in a light page and the other way round; let go with glass.
- `w-full`, `w-60`, `flex-1`; a parent that draws again on every value; `axis` and `size` changed while it is held; a key held and then the mouse; Tab in the middle of a drag; five quick taps of a key; in a Sheet with a finger at 390 × 667 (the Sheet does not move); arrows do not scroll the page.

## Not seen
Safari, Firefox, a real phone, a screen reader. The swing back was sampled only without glass, by the builder's test: with glass this machine draws too few frames.
