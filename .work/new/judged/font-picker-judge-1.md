# Font Picker, judge-1, first time: 98, passes
Commit 31444a09. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 9 | B1 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 4 | B2 |

## B
1. `jetbrainsmono` finds nothing, as people write a font's name in code. `glass-font-picker.tsx`, `found`: look once more with the blanks taken out of both.
2. The fetched example asks Google for Inter or Lora only once somebody opens the list, which is right; the page says that Google then hears of the visitors. Say it in the demo's own hint too, for whoever copies the demo alone.

## Tried and right
- With fonts that are really there (FreeSans, IPAGothic, Loma, Caladea, FreeSerif, JetBrains Mono, FreeMono, Noto Color Emoji), light and dark: each name in its own, every row 40 px, the letters that were typed stand out, the field in the chosen font and in the page's while one types.
- `serif` finds the serif ones alone, `sans`, `mono`, `free`, a heading finds nothing; Tab with a whole name.
- A font that is not in the list, a label of one's own with `symbols`, `null` from the parent; what `loadFont` was asked for, each once.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader; Google's fonts (no test goes outside).
