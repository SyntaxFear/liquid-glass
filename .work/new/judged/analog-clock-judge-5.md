# Analog Clock, judge-5: 100. Passed.
Judged afresh at `0b2b4283` (`claude/project-thread-0ce1ia`; its repairs are `758fe879`). A: none. B: none.
The first time, at `0e3bd4fa`: 97, three B, below.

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
1. The hands fade in: 0, 0.03, 0.18, 0.46, 0.70 … 1 over the first ten frames, apart from their turning: right.
2. A height of your own holds the name too (`h-24` with a label, in the builder's new case): right.
3. All hands arrive together when `at` changes by five minutes (the new case): right.

## What else changed, looked at
- The second hand has the kit's blue of each theme, and of the glass around it: light and dark seen.
- The builder's own at this commit: scenes and edges ALL PASS; CHECK PASS, HOOKS PASS.

---
# The first time: 97
Judged at `0e3bd4fa` (`claude/project-thread-0ce1ia`). A: none. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 (it has none, and needs none) |
| opening, closing, moving; reduced motion | 13 of 15 |
| the demos and the page | 5 of 5 |

## To change
All in `src/components/liquid-glass/glass-analog-clock.tsx`.
1. **B** (coming in). `Hand` has `starting:opacity-0`, and only `rotate` is in its transition: the hands are at full strength in the very first frame, so they jump in when the page wakes. Line 97: `transition-[rotate]` → a fade that really runs, 150 ms, for the opacity alone (a `<g>` round the hands with `transition-opacity duration-150 starting:opacity-0` keeps it apart from the 250 and 600 ms of the turning), also under reduced motion. Or take the dead class out.
2. **B** (a height of your own). `className="size-20"` with a `label` keeps the whole 80 px high while the face takes all of it: the label hangs out under it and lies on the next line of the page; `h-24` likewise. Line 173: add `min-h-fit` to the whole. Tried: the next line then stands under the label.
3. **B** (moving). When `at` changes by a little, the minute hand takes 250 ms and the hour hand, which turns by less than 6.5°, the 600 ms spring of a tick: the two arrive apart. The spring belongs to the clock's own going on, so tell `Hand` that (`ticks`, true only without `at`) in place of reading it from the size of the step.

## Run
- The builder's own: scenes, edges, shoot ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: the three sizes beside Knob's three; light, dark, forced colours; on a GlassPanel, on a dark and a white card, over colour; own sizes; `w-full max-w-40`, `flex-1`, a place 64 px wide.
- Zones: New York and India (half an hour) right. The tick comes 10 to 16 ms after the full second. A second clock in a Dialog goes on. Reduced motion: no animation at all.

## Not seen
Safari, Firefox, a real phone, a screen reader; a change to summer time as it happens; how smooth the hand is on a real screen.
