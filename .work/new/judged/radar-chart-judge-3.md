# Radar Chart, judge-3: 97. Passed.
Judged at `374790be` (`new100/w2-charts`). A: none. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 12 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **B.** The lens lies over the first letters of the name of the spoke that is read, as soon as its value is near the rim: "eds" for "Beds" at 9.2 of 10 (light, dark, on a panel, in a dialog). The pane says the name whole. `glass-radar-chart.tsx:313`: let the name fade while its spoke is read: add `transition-opacity duration-150 ${reading.active === i ? 'opacity-0' : ''}`, only where the lens reaches it (`radius` of the point + `LENS.round / 2` > `layout.radius + NAMES.gap`).
2. **B.** At 320 px with money on two decimals the names in the pane have 21 px: "L…" and "P…" for Lisbon and Porto (Line Chart in the same place: "Lis…" and "Porto"). `glass-radar-chart.tsx:320`, `least`: from `roomy.value + (series.length > 1 ? SAMPLE : 0)` to the same plus `Math.min(48, the width of the longest series name)`.
3. **B, shared, Chart's own.** The same names on a right-to-left page are cut at their beginning ("..n"). `glass-chart.tsx:775`: add `dir="auto"` to the span of `name`.

## Seen, and not this component's
In a Dialog the lens is flat grey with no line in it. Line Chart does the same in the same dialog.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run again.
- Of my own, with pictures: beside Line and Donut Chart, light and dark; three shapes on a GlassPanel, light and dark; the lens on its way from the top to the lower right (it goes round, it does not cut across); a new `max` in the middle of reading, then a smaller box; two shapes that all but coincide; 390 px by finger; 320 px both ways with the keys; in a Dialog (the first Escape puts the lens away, the second shuts the dialog); forced colours.
- One of my runs with two pages at once ended in a screenshot that timed out; the same steps one after the other went through. I hold it for the machine, not the component.

## Not seen
Safari, Firefox, a real phone, a screen reader. I read the change to `glass-chart.tsx` but did not measure Chart's four demos again.
