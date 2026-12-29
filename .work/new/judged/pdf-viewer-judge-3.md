# PDF Viewer, judge-3: 99. Passed.
Judged a fourth time at `e3b83043` (`new100/w4-pdf`); 95 with one A at `f750266c`, 98 at `b24ef97a`, 95 with one A at `cd1e4c36`. A: none. B: 1, with the lead.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## Those of before, tried again
1. The reader that changes its width, 844 to 390 px, back, and to 390 again: the fitted sheet has 16 or 17 px on both sides each time, in `Mixed` (sheets 2 and 4), `Wide` and `Many`; 52 to 301 px of it were cut off before. Also with the width changed in twelve steps, half way down a sheet, and with Whole page (33 and 35 px). Zoomed in by hand and moved aside, it stays where it was.
2. The rest holds: the diff since `f750266c` is those few lines of the `ResizeObserver`.

## To change
1. **B.** `consistent.cjs main glass-pdf-viewer`: 2 TO DO, `opacity-85` at `:998` and `:1025`. The strength is right (5.0:1 at rest over white paper in the dark). The builder says that the lead writes it in `KNOWN.txt`; at this commit it is not there yet.

## Run
- At this commit, the builder's own with the branch's tools: CHECK PASS, HOOKS PASS, scenes and edges ALL PASS; consistent 2 TO DO, see above. shoot passed at `cd1e4c36` and was not run again. `tsc` and `pnpm build` were not run.
- Of my own at this commit: the widths above, without WebGL2 and with reduced motion, left to right. Right to left only by the builder's lines.
- Of my own before: see the history of this file.

## Not seen
Safari, Firefox, a real phone that is turned, a really locked file, a screen reader.
