# Icon Picker: judge-2, 92 (at b56ad983). Goes back.

| | |
| --- | --- |
| the kit's own parts | 16 of 20 (A1, B1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 12 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 4 of 5 (A1 is in the page's words, B4) |

## A
1. **With `asChild` the button knows nothing of its field.** `glass-icon-picker.tsx`, the `asChild` return: `<PopoverTrigger disabled={off} render={…} />` gets none of `said`. In a GlassField with `required`: a press on the label "Folder icon" does nothing (without `asChild` it opens the picker), the button is read as "Choose" with no word of the label, and after a send without an icon it has no `aria-invalid` and no message tied to it, though the message is there. `id` and `aria-label` given to the picker are dropped as well, and the page promises both ("On the button … a GlassField's label names it too"). Hand the trigger the field's props, the id and the name; your own button's words can stay in the name after the label's. Test: label, `aria-invalid`, `aria-describedby`, `id` and `aria-label`, each with `asChild`.

## B
1. More than nine kinds: the row scrolls sideways with neither fade nor bar. At first exactly nine stand there and nothing says that there are more; further on an icon is cut in two at the pane's edge (seen at 14 kinds, dark, right to left). `useSideFade` is the kit's way for whatever scrolls sideways.
2. Only an `svg` is brought to the size of its place. An `<img>` of 64 px fills its cell from edge to edge and is as wide as the round button. `[&_img]:size-5` beside `[&_svg]:size-5`, on the button too, and the word in the type.
3. A digit after a letter is no word of its own: `Trash2` is not found by "trash 2", nor `Grid3x3Icon` by "3x3". Most sets have such names (`Home01Icon`). Let `spelled` part them as it parts capitals, and keep the joined word that is there.
4. "or turn the pages" in the description: there are no pages; "or go through its kinds".

## Ran
`check`, `consistent` (the board and Emoji Picker too), `scenes`, `edges`, `eye` pass. Mine: 8000 icons of one group open in 0.25 s and answer a letter in 0.08 s; thirteen names of several sets; `suggested` with the chosen one in it; the bin by keyboard; a GlassField with and without `asChild`; dark, right to left, 14 kinds.
Not seen: Safari, Firefox, a real phone, a screen reader.
