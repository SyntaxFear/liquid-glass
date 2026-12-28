# Flow Diagram, judge-5: 100. Passed.
Judged afresh at `64eb8f42` (`claude/project-thread-99y7vn`). A: none. B: none. The first time, at `45ae97f8`: 93, below.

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
1. The arrow keys: from the first step ↓ goes through all seven in the order of the rows and stops at the last; the page does not scroll.
2. The pane at 120 px: at least as wide as its words need, over the lens.
3. The ring stands round what is seen, whole on all four sides, also in a Dialog where the drawing scrolls.

## What else changed, looked at
- No pane where a step has nothing to say; `useRide`: the lens goes along with a step that is on its way. Seen frame by frame when the data changes.
- Sankey Chart came along (a name in two lines gives way to one that comes towards it): its scenes run again, ALL PASS; its 100 stands.
- The builder's own: scenes, edges, shoot ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. All my own of the first time run again.

## Not seen
Safari, Firefox, a real phone, a screen reader.

---

# The first time: 93
Judged at `45ae97f8` (`claude/project-thread-99y7vn`). A: 1. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 5 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
All in `src/components/liquid-glass/glass-flow-diagram.tsx`.
1. **A** (the arrow keys are upside down). The drawing runs downwards, and ↓ goes to the step before, ↑ to the next. With the glass on "A guest asks" ↓ does nothing at all, however often it is pressed. `useReading(…, stops, false, find, …)`, line 424: `false` → `!across`, as Funnel Chart, the ring of Chart and Radar Chart have it; that also tells a screen reader that it is upright (`aria-orientation`, now `horizontal`). The page says "the arrow keys go from step to step, row by row", which is then true. The test at line 48 of `flow-diagram.cjs` goes ↑ and ↓ only there and back, so it did not see it: let it say that ↓ from the first step reads the second.
2. **B** (the pane where there is hardly any place). In a place 120 px wide the pane for "Send an offer" is 26 px wide and has one letter to a line, far past the foot of the drawing. `ReadingGlass` has `least` for that, which Candlestick Chart uses: give it about 100, so the pane comes over the lens first. At 320, 360 and 390 px it is right (114 px at the least).
3. **B** (the ring of the focus). Where the drawing is wider than its place the ring goes round all of it and scrolls with it, so its right side is missing (320 px, and in a Dialog). Put it round what is seen: the ring on the room outside `GlassScrollArea`, by `has-[:focus-visible]`, in place of `FOCUS_INSIDE` on the slider.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: the glass on a step in the middle and on a question, with and without words on the pane; light, dark, without WebGL2, forced colours, right to left; on panels in dark and white places.
- Four ways that lead back, one to itself and one that skips two rows, both ways round: no way runs through a step.
- `flex-1`, no class in a row, `w-60`, 120 px; every step read by keys at 320, 360 and 390 px; a finger on the one that scrolls; larger words; made narrower while it is there.
- The parent drawn ten times with new arrays of the same: nothing is touched. Other steps given at once: all go there on one spring. In a Dialog Escape takes the glass first and then the Dialog.

## Not seen
Safari, Firefox, a real phone, a screen reader.
