# Font Picker: judge-2, 94 (at fd4a93c9). Goes back for one line.

| | |
| --- | --- |
| the kit's own parts | 15 of 20 (A1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 5 of 5 |

## A
1. **"serif" finds the sans serif ones, and first.** In the first example it gives System, Arial, Helvetica, Trebuchet MS, Verdana, and then Georgia; Enter takes System. In the second: Inter, Lora, Karla, Manrope … The page says that typing a kind finds it. `glass-font-picker.tsx`, `found`: `placeOf(plainName(category), query) > 1` is also true for the second word of "Sans serif". A category that begins with what is typed (3) has to count alone, or at least stand before one that has it as a later word: `=== 3` is enough for every kind there is. Add "serif" to the test, with both kinds in the list.

## B
1. `cssOf` ends in `var(--font-sans, system-ui, sans-serif)`, and the page says "in the page's" font. In a project whose font is a class on `<body>` (next/font) `--font-sans` is still Tailwind's own, and a name that waits for its font is in another than the rows without one. Say in the comment and on the page that it is `--font-sans`, or take the family that the list has (`getComputedStyle`).

## Ran
`check`, `consistent`, `eye`, `scenes` (also Country Picker's, on the same shared code), `edges`: all pass. Mine: a font with rises of 220% and one of 160% width in the three sizes and the list (fields stay 32, 40 and 48 px, rows 40), eight kinds and names typed in both examples, a `loadFont` that is another function at each render (each font once), its server refused.
Shared code: Country Picker's `sai` and `sain` find Saint Lucia now, its own test says so.
Not seen: Safari, Firefox, the fonts of the second example (no test reaches the outside), a screen reader.
