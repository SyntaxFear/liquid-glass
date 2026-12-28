# PDF Viewer, judge-4, third time: 99, no A. Passed (commit 2a2f4e25; begun at e17deab5).

20, 20, 15, 15, 10, 14 (B1), 5.

## B
1. "Next match" pressed while the zoom still moves can leave that match out of sight. In the guide, with "boat" searched and `zoom` set to `'page'`, Enter after 30 to 250 ms: in three of five tries the bar says "2 of 5" and sheet 2 is in view, while the match is on sheet 3. The next press is right again. `reveal` scrolls, and the zoom's own writes stop that way.
   Repair, not tried: `reveal` remembers its mark while `live.current.spring` is there, and `rested` reveals it once more; `letGo` forgets it, but not when `reveal` itself calls it.

## Seen again, and right
- The A of the second time: all eight pairs of zoom and page end with the sheet at 16 px, and the page told last is the one asked for. "Whole page" and then a number at once as well.
- While it zooms on its way to a sheet, a wheel, a finger and an arrow key each keep the place they scrolled to; a plain press does not call it off.
- Another document opened while the zoom moves: it begins at its top, nothing of the old one is gone to, and a whole page asked for after it is whole.
- Sheets of several widths in both directions and at four widths of the reader; a hidden tab; search, selection, Tab, narrow readers.
- The bars in light and dark, with glass and without.
- check PASS, scenes ALL PASS; at e17deab5 the three demos ALL PASS. consistent: only `opacity-85`, which the lead writes in `KNOWN.txt`. tsc: only the known errors.

Not tried: a drag of the scroll bar while it zooms. Not run by me: edges, hooks. Not seen: Safari, Firefox, a real phone, a screen reader.

---

# PDF Viewer, judge-4, second time: 94, one A. Not passed (commit e3b83043).

20, 20, 15, 15, 10, 9 (A1), 5.

The one A and all three B that were the builder's are repaired; `opacity-85` goes to the lead's `KNOWN.txt`.

## A
1. **A sheet that is asked for together with a zoom, or while it is still on its way, is lost.** The reader ends where it was and tells the parent its old page, so the parent's own `page` is overwritten.
   - `setZoom('page'); setPage(6)` in one go, with sheet 2 being read: it ends at 2 and tells 6, then 2. So does `'width'` with 3. `rested` goes back to `measure.current`, the sheet from before.
   - `setZoom(1.5); setPage(4)`: ends at 1. `setZoom(2); setPage(1)` from 2: stays at 2. Here the zoom's own writes stop the way to the sheet; this was so before 7b1aaf6d too, by the code, and I had not tried it the first time.
   - By hand: "Whole page" in the bar, and a page number written while it still moves (80 ms after): it goes back to the sheet from before.

   Repair, in a diff against e3b83043 (in the history of `pdf-viewer-judge-4.diff`; tried and taken back): `goTo` keeps the place in `aim` while the zoom's spring runs, and that sheet is then the one fitted; `rested` goes there; `byHand` forgets it. After it all eight pairs of zoom and page that I tried end with the sheet at 16 px from the top, and the page told last is the one asked for. `pdf-viewer.cjs`: ALL PASS with it.

   Please put into `pdf-viewer.cjs`, without reduced motion: `'page'` with a later sheet, `'width'` with a later one, a number with a later and with an earlier one, each set in one go; and a page number written while the zoom moves.

   Not tried with the repair: a turn of the wheel between the two. Whoever scrolls by hand then should not be taken to `aim` afterwards.

## Seen again, and right
- One sheet of 3000 pt among others: each one gone to stands in the middle, in both directions, and at 380, 560, 320 and 592 px one after the other.
- "Whole page" and "Fit width" on sheets 2, 4, 5 and 2 again: each whole, or 16 px from both sides. The bar says 89 % on a sheet that is not the fitted one. `+`, then `0`.
- Opened in a hidden tab with `zoom="page"` and `defaultPage={4}`: sheet 4, whole, once it is shown.
- Selection, Tab, search and the narrow readers as before.
- check PASS; scenes ALL PASS; consistent: only the two lines of `opacity-85`.

Not run by me: edges, hooks, the three demos at this commit. Not seen: Safari, Firefox, a real phone, a screen reader.

---

# PDF Viewer, judge-4, first time: 91, one A. Not passed (commit 1375e474; begun at cd1e4c36, gone on at b24ef97a).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 10 of 15 (A1, B2) |
| greys, colours, contrast | 14 of 15 (B4) |
| hover, press, focus | 9 of 10 (B3) |
| opening, closing, motion | 13 of 15 (B1) |
| demos and page | 5 of 5 |

The builder's message about the last commit named the other judge's score before this one was written. The faults here had been found, and their repairs tried, before it came.

The repairs of A1, B1 and B3 went to the builder as a diff against 1375e474 (in this file's history). They were tried together and taken back: its scenes ALL PASS, no type error in the file. B2 and B4 were not tried.

## A
1. **In a document whose sheets are not all as wide, one goes to a sheet and sees an empty reader.** The sheets stand on one middle line, which the widest one moves, and `scrollLeft` stays 0. Seen in a reader of 528 px at "Fit width" with one sheet of 3000 pt: "4" in the page field, and sheet 4 stands from 1539 to 2035 px, out of sight. A sheet that is only a little wider (a turned one) already pushes the others 103 px off the middle. In a page from right to left it is likewise.
   Repair, in `glass-pdf-viewer.tsx`:
   - the box that scrolls: `<div ref={box} role="region"` → `<div ref={box} dir="ltr" role="region"`
   - the layout effect of `[sizes]`: `scrollLeft` moves by half of what the row has grown wider, so what is read stays where it is. If that stopped a smooth way to a sheet, it goes there at once. (Without this line three of your own scenes fail.)
   - `goTo`: `scrollTo({ top, behavior })` → `scrollTo({ top, left, behavior })`, with a sheet that fits in the middle.
   After it: sheet 4 at 16 to 512 of 528, sheet 2 (wider) centred, and right to left the same.
   Not `margin-left` with `100cqw`: with that your pinch scene fails.

## B
1. "Whole page" chosen on a later sheet leaves it cut: sheet 4 from 118 to 498 of 480, its foot under the bar and the sheet before in sight. Repair: once the zoom has come to rest after `page`, `goTo(at.current)`. After it: 16 to 396.
2. "Fit width" goes by sheet 1 (`fit`, line 511), so a later sheet that is turned is cut at both sides: 616 px in 528. Repair, not tried: `sizeOf(1)` → `sizeOf(at.current)`, or say on the page that the first sheet is the measure.
3. With a font that is not in the file (Helvetica and the like) the unseen words lie about 0.13 em under the ink, and so do the marks of a search and of a selection. `styles[…].ascent` is the paper's font, the words are set in the browser's. Repair, line 193: `size * (styles[item.fontName]?.ascent || 0.8)` → `size * foot()`, which takes the place from the browser's own font. After it they lie on each other.
4. `consistent.cjs j4 "pdf"`: 2 TO DO, both new with 1375e474: `opacity-85` at lines 941 and 968 is not one of the kit's steps. The reason for it (5.1:1 over white paper) is a good one. So either a line in `KNOWN.txt` with that reason, which is the lead's to give, or `opacity-85` → no opacity.

Please put into `pdf-viewer.cjs`: a document with one sheet far wider than the others, "go to page" on a narrow one, in both directions; and "Whole page" from a later sheet. Each fails now and passes with the diff.

## Tried, and right
- Repaired since cd1e4c36: the bars can be read in the dark without WebGL2.
- Search: capitals, marks, Enter forward and back, "Not found", Escape gives the focus back to the reader. The wheel with Ctrl is smooth and tells once. Selection gives the words in order. Tab: links by name, then the bar, then on.
- A file that is missing, and back again; a narrower reader fits anew; 320 px in both directions; a Dialog in the dark; beside a Toolbar in light and dark; cropped, turned and slanted sheets have words and links in place.
- check PASS, scenes ALL PASS at 1375e474; the three demos ALL PASS at cd1e4c36.

Seen, no points off: in a reader of only 264 px the search bar stands 5 px past its inset.

tsc: only the known errors of `dialog-lab.tsx`. Not run by me: edges, hooks. Not seen: Safari, Firefox, a real phone, a screen reader.
