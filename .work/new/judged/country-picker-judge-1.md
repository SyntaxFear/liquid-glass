# Country Picker, judge-1, third time: 98, passes
Commit c109bb18 (92 at cc5d4381, 95 with one A at 2938530b; both reports are in this file's history). The A and the B are repaired. Nothing open.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 9 | B1 |
| opening, closing, moving | 15 | 14 | B1 |
| the demos and the page | 5 | 5 | |

## B
1. The first opening of a long list is slow on a weak machine (some 0.4 s here, glass drawn by the processor). It is Combobox's and not this one's; nothing to do here.

## Tried again and right
- `saint lucia`, `st lucia`, `st. lucia`, `saint barth` and, in French, `saint-martin`, key by key: never an empty list. Both ways of writing are looked at (`placeOf`), so `st` still finds what begins with St; read in the diff.
- `names` are among a plain Combobox's words too (`toItems`).
Run: `scenes` ALL PASS at c109bb18; `edges` ALL PASS and the fields' `typing` ALL PASS at f4835f13; `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
