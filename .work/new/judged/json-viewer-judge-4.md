# JSON Viewer, judge-4, first time: 96, no A. Passed (commit 80928b89).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B3) |
| greys, colours, contrast | 13 of 15 (B1, B2) |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## B
All in `glass-json-viewer.tsx`.
1. Past the middle of the pane the lines of all deeper levels lie on one another: one dark line in place of light ones, and it goes through the chevrons of those rows (twelve deep at 320 px). Repair, line 508: `w-px` out of the class, `width: \`clamp(0px, 50% - ${i * STEP}px, 1px)\`` into the style. Tried and taken back: the dark line is gone, the others stay.
2. `true`, `false` and `null` are blue here and orange in a Code Block of the same JSON (`glass-code-tokens.ts:185` makes them numbers), though the file says the colours are Code Block's. Repair, line 102: `kind: 'keyword'` → `kind: 'number'`.
3. The title is in code letters; Code Block's, with the same file name, is not (`glass-code-block.tsx:297`). Repair, line 437: `font-mono font-medium` → `font-medium`.

## Tried
check, consistent, its scenes (ALL PASS alone; one line failed while another program ran), both demos in light, dark, phone and no WebGL. Mine:
- Over a Code Block with the same data, light and dark: pane, head, hairlines, button.
- Every key, letters, `*`, Ctrl and C, the button and then an arrow; five levels in and out; a double press marks no words.
- Itself inside itself, a Map with an object for a name, a Set, a Date, a bigint, NaN, a function, a name that is empty or has `/` and `~`: shown, and copied as JSON that can be read.
- The search: the way to it opens, a match past the cut of a long text opens it, nothing found, back to what was open before.
- Data that change under the focus, one text, an empty list.
- 320 px both ways, twelve deep, by finger: nothing sticks out, the button comes with the tap. Bare in a Dialog in the dark: Escape clears the search first, then shuts.
- A hundred thousand objects: End, Home, a search in 1.1 s, about 30 to 140 ms a frame while it scrolls fast here. A row opens in 4.5 s in this build. By the profile nearly all of that is React's own measuring in development (it compares the old and the new rows); our own part is about 0.3 s. No point off, but it would be good to say on the page or to time it once in a production build. I did not.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
