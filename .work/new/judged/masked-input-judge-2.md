# Masked Input: judge-2, 90 (at 08289ef6)
Every A was reproduced in a browser. Lines in `glass-masked-input.tsx` unless named.

| | |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 12 of 15 (A4) |
| greys, colours, contrast | 14 of 15 (B2) |
| hover, press, focus | 6 of 10 (A1, A2, A3, B1) |
| opening, closing, moving | 15 of 15 |
| demos and page | 3 of 5 (B3, B4) |

## A
1. **A field that was off while its text came can never be sent.** Parent: `value="AB"`, then `disabled` (or `readOnly`) while it loads, `value="AB123"` in that time, then on again. The field is whole, turns red and holds the form back with "This is not complete." for good. `el.validationMessage` is always empty on a field that is off, so the early return in the `[wrong]` effect skips `setCustomValidity('')`. Repair: `if (!el || el.validationMessage === wrong) return` → `if (!el) return`; the effect only runs when `wrong` changes and `was !== !!wrong` still guards the event. The same line and the same fault are in `glass-phone-input.tsx` (reproduced: `+1201`, off, `+12015550123`, on): the lead's file, ask for it under `## shared`. Look at every `validationMessage ===` of the kit.
2. **An underscore in a pasted text counts as an open place.** `AB_123_CD` pasted into `@@-###-@@` gives `AB-_12-_C`: the 3 and the D are lost; `12_34` into its own mask `##_##` gives `12__3`. The page says "with them, without them or with others". `glass-mask.ts`, `readInto`, `char === HOLE`: only a value that comes back from the parent may have holes. Give `readMask` a flag (true for `value` and `defaultValue`, false for a paste and the browser's filling in); even there, one that stands where the mask has its own `_` is the mask's. A hole that is copied out of the field and pasted back may be lost.
3. **Letters and digits of the mask's own, written by hand, go into the places.** `+1 (###) ###`, typed `+1 (555) 123` → `+1 (155) 512`, whole and wrong, and the form sends `155512`. `20##`, typed `2031` → `2020`. `ID-@@@`, typed `ID-ABC` → `ID-IDA`. Pasted, all three are right. Page and header say that they may be written. Repair: while a text is written only at its end from empty, keep the keys as they came and read them whole, as a paste is (`readMask(masks, keys, false)`): `20` is then the mask's own and nothing yet, `203` is `203_`, `26` stays `2026`. Any other edit forgets the keys. All three as cases, and `2020`.
4. **`inputClassName` pulls the text and what is left of the shape apart.** `font-mono` leaves a gap, `tracking-widest` and `text-lg` write over the first open place, `text-center` and `text-end` leave the rest standing at the start. The unseen copy has none of these classes. Repair: the overlay's spans get `INPUT_TEXT`'s font and `inputClassName` too (the unseen one all of it, the rest without its weight); where the text does not stand at the start, show no rest, as in right to left. Case: the right edge of the text (a Range on a copy, or canvas with letter-spacing) against the left edge of the rest, for the five classes.

## B
1. A character that the parent refuses in the middle throws the caret to the end: `12-34-56`, caret 1, `7` refused → caret 8. The layout effect that writes `input.value = text`: when the field has the focus, put the caret back where it was before the key.
2. Open places next to each other are one line, `____`: nobody sees how many are left. A little `tracking` on the rest alone (try 0.12em), and look at 1x and 2x.
3. On an Android keyboard that composes, letters get no dash, no capital and no limit until the word ends, and `onValueChange` hears nothing: tried with the browser's own composition, `ab123xyzw` stands there as written, then becomes `AB-123-XY`. The handoff says so, the page does not. One sentence under Accessibility or the first paragraph.
4. A `tokens` pattern with small letters only (`/[0-9a-f]/`) together with `uppercase` takes no letter at all: try the character as written too, or say on the page that the pattern sees the capital.

## Ran
The builder's own: `check`, `consistent`, `scenes`, `edges` all pass. Mine: 25 cases (paste, typed prefixes, off and on again, refused, composition by CDP, undo, five classes, three sizes beside Input, on panels, light and dark, 128 px wide), pictures looked at. Undo works. Beside Input and Phone Input nothing tells it apart.
Not seen: Safari, Firefox, a real phone, a screen reader.
