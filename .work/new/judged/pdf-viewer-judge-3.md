# PDF Viewer, judge-3: 98. Passed.
Judged a second time at `b24ef97a` (`new100/w4-pdf`); 95 with one A at `cd1e4c36`. A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 13 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## Those of before, tried again
1. The bar on a dark page without WebGL2: both bars now have a ground of their own there. "9 of 54" is 6.6:1 on it over white paper, measured in the picture. Page 3 at the full width with the search open, and a whole sheet at a time, looked at.
2. The sheets are `group`s: one landmark, six named sheets.

## To change
1. **B.** On a dark page **with** WebGL2 the quiet words of both bars are under 4.5:1 over the white paper: "9 of 54" is 3.97:1, `rgb(207 207 207)` on `rgb(97 97 98)`, the same after 15 and after 30 seconds at rest. "of 6" has the same 70% on nearly the same ground (`rgb(92 92 95)`). They can be read, so it is a B; but as paper is always white it is how the bars stand in the dark. The white words are 6.7:1. I missed this at `cd1e4c36`, where I wrote that both bars are read well with WebGL2: I had looked and not measured.
   `glass-pdf-viewer.tsx:941` and `:968`: `opacity-70` to `opacity-80`, which comes to about 4.65:1 on that ground (reckoned, not tried). A line for it in `pdf-viewer.cjs`: dark, with WebGL2, at rest over a white sheet.

## Run
- At this commit, the builder's own with the branch's tools: CHECK PASS, CONSISTENT, HOOKS PASS; scenes and edges ALL PASS. shoot passed at `cd1e4c36` and was not run again. `tsc` and `pnpm build` were not run.
- Of the viewer only the ground of the bars and the element of a sheet have changed since; the parts it imports by name have not.
- Of my own at this commit, with pictures at 480 px: dark with and without WebGL2 with the search open, light with and without.
- Of my own at `cd1e4c36`: the search with "the", "cafe" (finds café), "harbour" at 320 px right to left, "boat" with forced colours; a wrong password with a stand-in; in a Dialog and a Sheet at 390 px; the keys, the page field, a link, the search going round, Escape, the words of a sheet selected in their order.
- A pinch and Ctrl with the wheel: only by the builder's tests, which I ran.

## Not seen
Safari, Firefox, a real phone, a really locked file, a screen reader.
