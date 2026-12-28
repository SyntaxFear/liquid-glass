# JSON Viewer, judge-3: 96. Not yet: one A.
Judged at `80928b89` (`new100/w3-lists`). A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 7 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **A.** The copy button of a row lies on the words. Where the first line is full, the icon stands on its last letters, and neither can be read: in the page's own demo, point at "note" of event 2 ("... usual to answer, so"), light and dark. It is so under the pointer, and stays so while the row has the focus. `glass-json-viewer.tsx`, `content`: with `copy`, `pe-3` of the row to `pe-9`, always, so that nothing moves as the button comes. A case for it in the scenes: the words end before the button begins.
2. **B.** The title is in `font-mono`, Code Block's is not: "order.json" over the one and over the other are two different letters. `glass-json-viewer.tsx`, the title's `<span>`: without `font-mono`.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: over a Code Block with the same data, light and dark; bare on a GlassPanel; an address without spaces, Arabic, an accent, nothing, empty ones, a Date, a long text, fourteen levels; 480 and 320 px, a finger; right to left; forced colours with the focus on a row; the search with a hit without its accent and with none; in a Dialog and a Sheet at 390 px. All but the first and the last without WebGL2.

## Not seen
Safari, Firefox, a real phone, a screen reader.
