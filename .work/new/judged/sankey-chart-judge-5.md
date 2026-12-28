# Sankey Chart, judge-5: 100. Passed.
Judged afresh at `17f341d5` (`claude/project-thread-99y7vn`). A: none. B: none.
The first time, at `273931cf`: 97, two B, below.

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
1. No rest of a name stands beside the pane any more: on Rent, on Budget to Home, on Food on a white card, light and dark, on panels and right to left at 360 px. The name of what is read goes, for a band both.
2. A thing with no known amount has its name alone, and one with zero says 0: right.

## What else changed, looked at
- The pane stands level with its lens (`level` on `ReadingGlass`, off for every other chart), and says "Share".
- The builder's own at this commit: scenes and edges ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS.

---
# The first time: 97
Judged at `273931cf` (`claude/project-thread-99y7vn`). A: none. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 18 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
Both in `src/components/liquid-glass/glass-sankey-chart.tsx`.
1. **B** (the pane over the names). The pane often lies over half a name, and the rest of it stands beside the glass: with `active="Rent"` a lone "0" of "1,300", on Budget to Home the "50" of "Home 1,750", which also shows through the glass behind "Of the source". On a white card the same on Food. While it is read, a name the pane touches should go (`opacity-0`, 150 ms), as the pane says it or it is not what is read. At the least the name of the thing read itself: in `layout.written.map`, when `now?.bar.one === one && !now.band` and the bar stands in one of the last two columns, where the pane comes to lie on its name.
2. **B** (what is not known). `data={[{ from: 'a', to: 'b', value: null }, …]}` writes "b 0" beside the place of a bar that is not there, while the table rightly leaves it empty. In `layout.written`: no amount for a thing whose flows are all without one (all `values[i]` NaN); 0 stays 0.

## Run
- The builder's own: scenes, edges, shoot ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: the lens on a bar in the middle, on a band and on a bar at the end, seven colours; light, dark, without WebGL2, forced colours, right to left at 360 px; on a GlassPanel, on a dark card in a light page and a white one in a dark page.
- `flex-1`, no class in a row, `w-60`, 90 px, two in a grid; made narrower and wider while it is there; the parent drawn ten times with new arrays of the same (nothing is touched); 40 changes of the numbers in 0.6 s; odd `nodes` and heights; keys do not scroll the page; in a Dialog Escape takes the glass first and then the Dialog.
- Coming in: drawn from its start in 0.5 s; the names stand from the first frame, as Chart's do.

## Not seen
Safari, Firefox, a real phone, a screen reader. With 300 flows and the pointer going over them this machine drew 33 frames a second, with one stop of 0.24 s; not measured on a real one.
