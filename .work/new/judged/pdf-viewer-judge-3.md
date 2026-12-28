# PDF Viewer, judge-3: 99. Passed.
Judged a sixth time at `2a2f4e25` (`new100/w4-pdf`). Before: 95 with one A at `e17deab5`, 99 at `e3b83043`, 95 with one A at `f750266c`, 98 at `b24ef97a`, 95 with one A at `cd1e4c36`. A: none. B: 1, with the lead.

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
1. Another document opened with page and zoom set back, Next, Next, Whole page: sheet 3 is still read, with loads of 5, 100, 250 and 600 ms; it went to sheet 1 before. Also with the file changed 0, 30 and 80 ms after a page and a zoom were asked for, with and without reduced motion.
2. The widths, 844 to 390 px and back twice: 16 or 17 px on both sides each time in `Mixed`, `Wide` and `Many`.

## To change
1. **B.** `consistent.cjs main glass-pdf-viewer`: 2 TO DO, `opacity-85`. The strength is right; the lead writes it in `KNOWN.txt`, says the builder; at this commit it is not there yet.

## Run
- At this commit, the builder's own with the branch's tools: CHECK PASS, HOOKS PASS, scenes and edges ALL PASS; consistent 2 TO DO, see above. shoot passed at `cd1e4c36` and was not run again. `tsc` and `pnpm build` were not run.
- Of my own at this commit, right, with and without reduced motion: four times Next while the zoom moves, End while it moves, three zooms one after another, a page and a zoom and then the search's Enter, page 99, a new document with page 5 and Whole page.
- Not tried again by me: dark and WebGL2, for nothing of the look has changed since `f750266c`.

## Not seen
Safari, Firefox, a real phone, a really locked file, a screen reader.
