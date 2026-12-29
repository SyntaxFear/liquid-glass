# PDF Viewer, judge-3: 95. Not yet: one A.
Judged a third time at `f750266c` (`new100/w4-pdf`); 98 at `b24ef97a`, 95 with one A at `cd1e4c36`. A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 11 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## Those of before, tried again
1. The quiet words of the bars in the dark with WebGL2: "9 of 54" is 5.0:1 at rest over white paper, 3.97 before.
2. A sheet beside a far wider one stands in the middle when it is gone to, left to right and right to left (16 px on both sides at 528 px); the next one after it, and `+ + -`, keep it there.

## To change
1. **A.** With sheets of more than one width, a reader that changes its width leaves the fitted sheet off the middle and cut off, though the bar still says Fit width. Scene `Mixed` (upright 420, every third 595 lying), sheet 4 gone to, the window from 844 to 390 px as when a phone is turned: 84 px of ground on the left and 52 px of the sheet cut off on the right; it stays so. Scene `Wide`, the same: 78 px cut off; turned back to 844, 301 px cut off on the left. With sheets of one width (`Many`) it is right, 16 and 16. The same at `b24ef97a` with `Mixed`: I missed it there.
   `glass-pdf-viewer.tsx`, the `ResizeObserver` (about line 776): it calls `write` with the new width's middle, but by then the browser has already laid the row out anew, so the old middle is lost; and `rested` puts nothing in its place, as `fitting` is null. After the size is written, where `zoom` is no number, `el.scrollLeft = middle(<the sheet that is read>, el)`; also where the scale stays the same, as "Whole page" does when only the width changes. Not tried by me. A line for it: `Mixed`, sheet 4, 844 to 390 and back, left and right alike each time.
2. **B.** `consistent.cjs main glass-pdf-viewer`: 2 TO DO, `opacity-85` at `:993` and `:1020` is not one of the kit's steps. The strength is needed there, so it stays, with its reason in a `// kit-ok:` over each. (My own `opacity-80` would have been stopped just the same.)

## Run
- At this commit, the builder's own with the branch's tools: CHECK PASS, HOOKS PASS, scenes and edges ALL PASS; consistent 2 TO DO, see above. shoot passed at `cd1e4c36` and was not run again. `tsc` and `pnpm build` were not run.
- The hidden tab, the fits on a later sheet and the words on the ink: by the builder's new lines, which I ran and read, not by any of my own.
- Of my own at this commit: `Wide` in both directions (going to a sheet, the wide one itself, keys, the search over sheets), the widths above, the bars in the dark after 30 seconds.
- Of my own before: see the history of this file.

## Not seen
Safari, Firefox, a real phone, a really locked file, a screen reader.
