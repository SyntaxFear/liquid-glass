# PDF Viewer, judge-3: 95. Not yet: one A.
Judged at `cd1e4c36` (`new100/w4-pdf`). A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 18 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 12 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **A.** On a dark page without WebGL2 the bar cannot be read: white words and icons on white paper. Over a sheet that fills the width the whole bar is gone, at `defaultPage={3}` nothing of it is seen but its outline; with `defaultZoom="page"` what is left is what stands beside the sheet. As paper is always white here, it is so on nearly every document. The search bar is the same part over the same paper; I did not look at it in that state. The same is seen in shoot's own dark picture of `glass-pdf-viewer-actions`, before the glass has come. With WebGL2 at rest both bars are read well (a grey body, white words).
   `glass-pdf-viewer.tsx`, both `GlassToolbar`s: in the dark a ground of their own under them for as long as there is no glass, as Search has it (`glass-search.tsx:710`, `data-glass-fallback`, `dark:bg-neutral-900/70`; over white it wants about 85%, to be measured), or the same in `glass-toolbar.tsx` where the bar has no glass, which would help every bar over something white. A case for it: dark, `nogl`, over a white sheet, the contrast of "of 6". The audit does not find it by itself, for the paper is a canvas.
2. **B.** Every sheet is a landmark: a `<section>` with a name is a `region`. The guide gives a screen reader seven, a document of a thousand sheets a thousand and one. `Sheet`: `role="group"`; its name stays.

## Run
- `pdfjs-dist` 6.5.438 is a devDependency only; installed from the branch's lockfile, in a tree of its own.
- The builder's own, with the branch's tools: CHECK PASS, CONSISTENT, HOOKS PASS; shoot (three demos), scenes, edges ALL PASS. `tsc` and `pnpm build` were not run.
- Of my own, with pictures: page 3 light and dark, with and without WebGL2; a whole sheet at a time, dark; the search with "the", "cafe" (finds café), "harbour" at 320 px right to left, "boat" with forced colours; a wrong password, dark, with a stand-in; in a Dialog and a Sheet at 390 px.
- Of my own, measured: `+`, `+`, `-`, `0` keep page 3; Next pressed twice goes two on; 99 goes to the last sheet, "abc" nowhere; a link goes to its sheet; the search goes round and Escape gives the focus back; the words of a sheet are selected in their order.
- A pinch and Ctrl with the wheel: only by the builder's tests, which I ran.

## Not seen
Safari, Firefox, a real phone, a really locked file, a screen reader.
