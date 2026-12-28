# Country Picker: judge-2, 92 (at cc5d4381)
Tried in a browser. Lines in `glass-country-picker.tsx` unless named.

| | |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus (and what the fingers do) | 4 of 10 (A1, A2, B1, B2) |
| opening, closing, moving | 15 of 15 |
| demos and page | 3 of 5 (A2's promise, B3) |

## A
1. **Countries are not found by their own names as people type them.** "No country found" for `trinidad and tobago`, `antigua and barbuda`, `sao tome and`, `saint lucia`, `st lucia`, `cote d'ivoire` (the apostrophe that every keyboard has; the list has ’), `guinea bissau`, `u.k.`, `the netherlands`, `the gambia`, `viet nam`, `macau`. The browser writes them "Trinidad & Tobago", "St. Lucia", "Côte d’Ivoire", "Guinea-Bissau". `ALSO` has the "and" for Bosnia alone; at least ten others have the same sign. Repair in `found`, once for all of them and not name by name: read both texts through one function before they are compared: marks off (NFD), `&` → `and`, `saint ` → `st `, `.`, `’`, `'` gone, `-` a space, a leading `the ` gone. Then drop Bosnia from `ALSO` and add `MO: Macau`. (The marks on the letters may stay as they are.) Cases: the twelve above, and `st. lucia`, `bosnia and`, `cote`, `land is` still as now.
2. **What the browser fills in is lost, and so is a name written whole.** The page: "both the code and the name are understood", and "a code or such a name written whole comes first".
   - Filled in on a page in German: `Germany` is not taken, the field stays as it was; a browser in English fills in just that. `USA`, `United States of America`, `Czech Republic`, `Trinidad and Tobago` on an English page: the field stays empty, without a word.
   - Typed `uk` or `USA`, then Tab: empty again, though the row was highlighted, while `spain` and Tab is taken.

   `take` in `glass-field-list.tsx` knows an option's `label` and, filled in, its `value`. Repair ("Shared:", optional): `useFieldOptions` also takes `names?: (option) => string[]`, looked at where no label is the same, one hit only; Country Picker gives `alsoCalled(code)`, compared by the function of A1, and the code, also for Tab. Cases: both lists above, by filling in and by Tab.

## B
1. `countries={['fr', 'de']}` or `suggested` in small letters gives an empty list without a word, while `value="fr"` is understood. `codeOf` on both, where the keys are made (155).
2. `countries` that hold a code that does not exist are dropped quietly, right; say so in the prop's line, or leave.
3. `check.cjs j2 country-picker` on my machine: 8 FAILED, not PASS as the handoff has it: `clearable`, `clearLabel`, `announcement`, `size`, `shake`, `tempo`, `surface`, `inputClassName` stand in the table and not in the file. They do reach Combobox. Name them once in the comment over `GlassCountryPickerProps`, and write the true number under results.

## Ran
The builder's own: `consistent`, `scenes`, `edges` pass, `check` see B3. Mine: 46 searches, English, French, German, Turkish, Arabic, Georgian and Chinese pages, `en_US`, filling in and Tab for ten names, renders while one types, 320 × 320 px by finger, `useCountryOptions` in Multi Select. Beside Combobox and Phone Input in three sizes, light and dark, open and shut: one hand, nothing to say. An invalid `<html lang>` (`en-US-x`) breaks the page, but in every component that names a language: not counted here.
Not seen: Safari, Firefox, Windows' flags, a real browser's own autofill, a screen reader.
