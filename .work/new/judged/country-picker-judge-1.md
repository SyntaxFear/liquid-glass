# Country Picker, judge-1, first time: 92
Commit cc5d4381. Lines are in `src/components/liquid-glass/glass-country-picker.tsx` unless named. 2 A, so not passed.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | Combobox itself; the flag and the globe shared with Phone Input |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys find and take) | 10 | 4 | A1, A2 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 3 | B1, B2 |

## A
1. **Countries written as people write them are not found**, and the list says "No country found". The browser's names have `&`, `’`, `.` and `-`, and what is typed is compared sign for sign. Measured, all empty: `trinidad and tobago`, `antigua and`, `sao tome and`, `cote d'ivoire` and `cote d'iv` (a straight apostrophe, which is what a keyboard has), `saint lucia`, `st lucia`, `guinea bissau`, `timor leste`, `u.k.`, `u.s.a.`. Also `macau` and `viet nam`, and in Turkish `ırak` and `ısrail`, as they are written there with small letters.
   Repair, in `placeOf` (115) and `found` (120): read both sides through one function, `plain(text)`: `’` and `'` away, `.` away, `-` to a space, `&` to `and`, `ı` to `i`, a word `saint` to `st`, spaces to one, trimmed. Bring `placeOf` down to that text for the score only; the marked letters in a row come from Field List and stay as they are. `BA: ['Bosnia and Herzegovina']` in `ALSO` (64) is then not needed. Add `MO: ['Macau']`, `VN: ['Viet Nam']`. Test all of the above, and that `land` in French still does not find Germany's neighbours by their English names.
2. **A code or another name written whole is thrown away as the field is left.** `USA`, `UK`, `FR`, `Holland`, `Turkey`, then Tab: the list has the right country lit, first, and the field is empty again (or back at the old one). `France` is taken. The page says a code or such a name "written whole comes first", and a form is filled in with Tab. The browser's autofill is the same: `Turkey`, `USA`, `UK`, `Czech Republic`, `United States of America`, `Cote d'Ivoire`, `Trinidad and Tobago` leave what was there; the page says that "both the code and the name are understood".
   Repair: in `take` of `glass-field-list.tsx`, where no label is the word and a `filter` was given, take the one option for which the caller says that the word is its whole name. Smallest: an optional `also` on GlassFieldOption (other whole names, `string[]`), filled in `optionOf` (100) with `[code, ...alsoCalled(code)]`, compared after `named` and before `o.value`, both when the field is left and when it is filled in; with the same `plain` as in A1. Without `also` nothing changes for the others. A name that two have (`Congo`) takes none, as `twin` does now. It is a "Shared:" commit.

## B
1. `useCountryOptions` first draws **codes in place of names**: the server's HTML of the third demo says `GE` and `JP`, with no flags, and they turn into names when the script comes, so the chips change width. It cannot know what is chosen: `useCountries(options, NONE)` (166). Give GlassCountryOptions a `chosen?: readonly string[]` ("The ones that are chosen, so that the server writes their names"), pass it there, and use it in the demo and on the page.
2. `check.cjs` says 8 FAILED at this commit, and the handoff says PASS: `clearable`, `clearLabel`, `announcement`, `size`, `shake`, `tempo`, `surface`, `inputClassName` are on the page and not in the file. They are real, Combobox's. Name them in the head of the file, in one sentence, or ask the lead for the check to follow the type.
3. `countries={['de', 'fr']}` gives an empty list and `suggested={['ge']}` nothing, though `value="ge"` is taken. `codeOf` for each in `useCountries` (134).
4. A form's reset tells `onValueChange` (`["IT","FR"]`). **Not this component's:** Combobox does it by itself (`["b","a"]`); NEW.md says a reset is no change by the user. For the lead.

## Tried and right
All sizes beside Phone Input, light and dark; the list open and filtered, light, dark, Arabic, 320 × 320; German, French, Turkish, Arabic; 250 codes against every region the browser knows (what is missing are old and grouped codes only, none without a name); Kosovo; a held country that is no longer served; countries exchanged while it is open; half a name and Save, a whole name and Save; required on a panel; reset; `useCountryOptions` in Combobox; a tap; page width.
Run: `scenes` country-picker ALL PASS, `edges` ALL PASS, `shoot` ALL PASS, `consistent` CONSISTENT, `check` 8 FAILED (B2).
Not seen: Safari, Firefox, a phone, a screen reader, Windows, where the flags are letters. The autofill was imitated by an input event, as in the builder's test.
