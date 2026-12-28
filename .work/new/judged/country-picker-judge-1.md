# Country Picker, judge-1, second time: 95, one A open
Commit 2938530b (first time 92 at cc5d4381; that report is in this file's history). Both old A and the four B are repaired and hold. One A is left, made by the repair; with it the points are enough.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys find and take) | 10 | 6 | A1, B1 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 4 | B1 |

## A
1. **On the way to "Saint" the list says that there is none.** Typed letter by letter in English: `sa` has São Tomé and others, `sai` and `sain` say "No country found", `saint` has them all. In French, where the names begin with the whole word, `sai` and `sain` lose Saint-Barthélemy, Saint-Martin, Saint-Marin and keep Sainte-Lucie alone. `plainName` turns the name's `saint` into `st`, and a half word finds nothing in that. Repair, in `glass-field-list.tsx`: `plainName` writes it the other way round, `.replace(/\bst\b/g, 'saint')` in place of `.replace(/\bsaint\b/g, 'st')`; then `sai` begins `saint lucia`, and `st lucia`, whole word, does too. (`st` alone, and `st` with nothing after it, becomes `saint` and finds them; `sta` is untouched.) Correct the comment over it. Case: `saint l` typed key by key, in English and in French, and after no key is the list empty. Time Zone Picker shares it.

## B
1. An option's `names` choose it, but Combobox's own finding does not know them: with `names: ['Second']` and no `filter`, `second` shows "No results", and Tab then takes that option. `toItems` should add `names` to the `keywords` it hands on. Country Picker has its own filter and is not touched.

## Tried again and right
Typed, then Tab: `trinidad and tobago`, `cote d'ivoire`, `saint lucia`, `st lucia`, `guinea bissau`, `timor leste`, `u.k.`, `u.s.a.`, `macau`, `viet nam`, `USA`, `FR`, `Holland`, `Turkey`, `the netherlands`; `congo` takes none; half names go back. Filled in: `Turkey`, `USA`, `Cote d'Ivoire`, `Trinidad and Tobago`, `jp`. French, Turkish (`ırak`, `isvec`), Korean, Japanese, Russian. Small letters in `countries`. The server's HTML of several has the names and flags. A held one outside `countries` keeps its name in Multi Select.
Run: `scenes` ALL PASS, `edges` ALL PASS, `typing` ALL 55 PASS, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a phone, a screen reader, Windows.
