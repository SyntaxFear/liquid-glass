# PDF Viewer, judge-3: 95. Not yet: one A.
Judged a fifth time at `e17deab5` (`new100/w4-pdf`); 99 at `e3b83043`, 95 with one A at `f750266c`, 98 at `b24ef97a`, 95 with one A at `cd1e4c36`. A: 1. B: 1, with the lead.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 11 of 15 |
| the demos and the page | 5 of 5 |

## Those of before, tried again
The widths, 844 to 390 px and back twice: 16 or 17 px on both sides each time in `Mixed`, `Wide` and `Many`.

## To change
1. **A.** After another document is opened with its page and zoom set back, a later zoom throws the reader to the first sheet. With a page and a zoom that are held outside: a document at 150% on sheet 6; `src`, `page={1}` and `zoom="width"` set in one go, as an app does that opens the next file; Next, Next, so sheet 3 is read; Whole page chosen in the bar: it goes to sheet 1 and says so. Every time, with a document that takes 5, 100, 250 and 600 ms to come. Not when the zoom was the same before, so that nothing moved, and not once a wheel has scrolled in between. With reduced motion a like case was right.
   `glass-pdf-viewer.tsx`: read in the code, not proved: `aim` is set on the old document (`:717`), its zoom is stopped by the new one, and only `fitting` is emptied there, in the layout effect of the zoom, `if (first)`. So `aim` waits for the next `rested` (`:585`), and till then `see` (`:685`) says nothing either. `letGo()` in place of `fitting.current = null` there. Not tried by me. A line for it: the steps above, page 3 at the end.
2. **B.** `consistent.cjs main glass-pdf-viewer`: 2 TO DO, `opacity-85`. The lead writes it in `KNOWN.txt`, says the builder; at this commit it is not there yet.

## Run
- At this commit, the builder's own with the branch's tools: CHECK PASS, HOOKS PASS, scenes and edges ALL PASS; consistent 2 TO DO, see above. shoot passed at `cd1e4c36` and was not run again. `tsc` and `pnpm build` were not run.
- Of my own at this commit, right, with and without reduced motion: four times Next while the zoom moves, End while it moves, three zooms one after another, a page and a zoom and then the search's Enter, page 99, a new document with page 5 and Whole page. And `Wide` as before: going to sheets, keys, the search.
- Not tried again: dark and WebGL2, for nothing of the look has changed.

## Not seen
Safari, Firefox, a real phone, a really locked file, a screen reader.
