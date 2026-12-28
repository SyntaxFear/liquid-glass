# Cascader, judge-3: 95. Not yet: one A.
Judged at `8b0fe23e` (`new100/w3-lists`). A: 1. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 17 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 14 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **A.** The search does not find what has an accent. "valparaiso" says "No results" while Americas / Chile / Valparaíso is there; Combobox with the same option finds it. `glass-cascader.tsx`, `findAll`: from `name.toLocaleLowerCase().includes(word)` to `matchRanges(name, word, 'contains').length` (`@ui-sdk/react/text-match`), as Data Table, Transfer List and Command have it; `matched`, which marks the letters, reads by the same rule already. A case for it in the scenes.
2. **B.** Right to left, a way with Latin names is read in a wrong order: "Lisbon / Europe / Portugal". The names before the last are one piece of text and run left to right by themselves. Each step in a `<bdi>` of its own, in the field, and in the rows that the search finds too.
3. **B.** At 390 and 320 px the lists stand at the last two, and nothing shows that there is one more before them: the row "Norway" begins at the pane's edge as a first list would. The side with more to show should fade, as GlassScrollArea's `edges` does it, on the strip (`overflow-x-auto`).

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: beside Combobox and Select (height, corners, cross, chevron are one), open, light, dark, right to left, forced colours; at the foot and the end of a window (it opens upwards, to the inside); 320 px; the search with four words; the form sent with nothing chosen (the focus goes to the field, the message stands under it); in a Dialog and a Sheet at 390 px.

## Not seen
Safari, Firefox, a real phone, a screen reader.
