# Stopwatch, judge-3: 98. Passed.
Judged at `53d06d7d` (`new100/w2-time`). A: none. B: 2.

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
1. **B.** The list of laps is cut exactly between two rows: with twelve laps five stand there, whole, and nothing says that there are more until one scrolls. `glass-stopwatch.tsx:329`: a `GlassScrollArea`, with its fade, in place of the `ul` with `NO_BARS` and `GlassScrollBar`; or `max-h-[12.5rem]` to `max-h-[13.75rem]`, so that half a row shows.
2. **B.** On a right-to-left page with English words "Lap 3" and "Fastest" touch ("Lap 3Fastest"): the room is on the page's side of the word, not on the text's. `:339` and `:340`: the name and the word in a `flex flex-wrap items-baseline gap-x-2`, without `ps-2`.

## Since then
Both are repaired at `cd2a8d23`: I read the change and ran its scenes again (ALL PASS), without new pictures. It keeps its 98.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Month Picker's scenes at the same commit, after its two small repairs: ALL PASS. It keeps its 97.
- Of my own: the three sizes, idle, off, light, dark, right to left, forced colours, in a Dialog; the pane's height at every frame as the first and the second lap come (164, 190, 213 … 261; at once with reduced motion); the number's left edge over 1.5 s while it runs (it stands still); a lap taken while the list is scrolled (the rows that are read stay); Lap while it is off (no hover, no press); `precision` from 0 to 2 while it runs; turned off while it runs.

## Not seen
Safari, Firefox, a real phone, a screen reader. A machine that really slept.
