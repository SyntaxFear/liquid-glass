# Share Sheet again at 15bbadeb, judge-7: 98, no A open. Passed.
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 14 · hover, press, focus 10 · motion 15 · demos and page 4.
Ran again: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and my own scenes from the first time (print; busy and failed, light with glass, dark right to left with glass, 320 px with text at 200%), with the diff read.
- A1 is gone: on paper there is the article alone, the sheet still open behind the print.
- The address reads "/walks/harbour" from both sides; the rows stand 15, 15 and 15 px in with 24 px corners in 38; the ring leaves the name free; a failure stands under the name and no longer in its place.
## B, no need to be judged again
1. In the dark the initials can still be guessed through the spinner at 15%. It is nothing one would stop at.
Not seen: Safari, Firefox, a real phone, a real screen reader, a device's own share sheet.

---
The first time:

# Share Sheet at d6b82504, judge-7: 93, one A open
Parts 20 · surface and light 20 · sizes 13 · greys and contrast 14 · hover, press, focus 9 · motion 15 · demos and page 2.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS (scenes once lost a click while three runs shared the machine; alone it passes), and scenes of my own (the open sheet light, dark, phone, beside Sheet's own; busy, failed, off; 320 px, right to left, text at 200%; Tab order; print). Lines in `glass-share-sheet.tsx`.
## A
1. **Print prints the sheet.** The Usage code, the header and the hero have a Print row, `onSelect={() => window.print()}`. `useChoice` runs `onSelect` first and closes after it, and `window.print()` holds the page: at that moment the sheet is open (asked in the stand-in for `print`: it is there), so the paper has the dim and the sheet over the article (seen with `emulateMedia({ media: 'print' })`). Repair: neither pane nor dim is printed, `print:hidden!` on both, since a share sheet is never what one prints. If the dim cannot be reached by `className`, an optional prop or a rule on what GlassSheet marks (shared). The case: open, media `print`, no part of the dialog has a box.
## B
1. Right to left the address is written wrong: "/walks/harbour" is seen as "walks/harbour/". The default line: `<bdi dir="ltr">{…}</bdi>` (about line 262). And a name that is cut has its dots at the wrong end: `dir="auto"` on the two `line-clamp-2` spans of the target (the rule for whatever may be cut).
2. The rows' ground stands 22 px from the sides and 14 from the foot of the pane, with corners of 20 in one of 38. As Dialog, Sheet's buttons and Questionnaire have it, 14 all round and concentric: `-mx-2 rounded-3xl` on `GlassShareSheetActions`.
3. Busy, the spinner lies on the initials, which are still read through it ("D✻M", in the dark hardly a spinner at all): `opacity-40` → `opacity-15` on the face, or its words away.
4. The focus ring touches the name on both sides ("Ana Beridze" is 70 px in 72): a pixel or two of room at each side with a target of 76 px.
5. `GlassShareSheetTarget`, `Action`, `Copy` and `More` drop `id`, `data-*`, `aria-*` and `ref`; Row and Actions pass them on. NEW.md, section 4: they arrive.
6. The page says the description is "the address" by default; without `url` there is none, though what is copied is the page's address. Say "`url`, where you give one". And "With neither, its initials" is true of `Target` alone.
## Good
One thing at a time, the old answer that closes no new sheet, the cross last in the Tab order, a pull down on a row takes the sheet.
## Not seen
Safari, Firefox, a real phone, a real screen reader, a device's own share sheet.
