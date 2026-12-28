# Masked Input, judge-1, first time: 91
Commit 08289ef6. Lines are in `src/components/liquid-glass/glass-masked-input.tsx` unless named. 2 A, so not passed.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | the same field as Input and Phone Input, light and dark |
| sizes, spacing, corners, type | 15 | 12 | A2 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 5 | A1 |
| opening, closing, moving | 15 | 15 | nothing moves of its own |
| the demos and the page | 5 | 4 | B1, B2 |

## A
1. **Whoever types the letters or digits that the mask begins with gets a wrong text, and it counts as whole.** Pasted, all of it is right; typed, it is not. Measured with real keys:
   - `+1 (###) ###-####`: `+1 (555) 123-4567`, `+15551234567` and `15551234567` all become `+1 (155) 512-3456`, value `1555123456`, `complete: true`, no error, sent. The last digit is lost without a word.
   - `SN-****`: `SN-12` becomes `SN-SN12`, whole. `SN-@@@@`: `SNABCD` becomes `SN-SNAB`.
   - `20##`: `2026` becomes `2020`.
   The empty field shows `+1 (000) 000-0000`, so people will type the front; the head of the file (17 to 18) promises a text may be written with them.
   Repair, in `write` (the loop at `for (const char of charsOf(written, uppercase))`) and `Held`: (a) keep what has been typed since the field was empty while the caret was always at the end (`raw`, dropped by any other edit). (b) As soon as `raw` begins with all of `fixed[0]`, signs included (`SN-`, `+1`), read `raw` with `readMask(masks, raw, false, uppercase)` and not letter by letter. (c) Where a character finds no place because all are taken, read `raw` with it the same way, and take that where nothing of it is lost: `2020` and then `2` is `20|2_`, so `2026` arrives, and `26` alone still works. After (b) and (c) a short entry without the front is as it was. Cases for the test: the seven above, and `5551234567`, `26`, `SN` in `SN-@@@@` staying as they are now.
2. **With a font of one's own on `inputClassName`, what is left of the shape lies over or away from the text** (`text-current/50` span near the end). `tracking-widest`: 11 px into the last digit; `text-lg`: over it; `font-mono`, the likely one for a serial number: a gap of about 10 px; `text-center`: across the text. The builder's own scene `Own` has `tracking-wide`. Repair: the overlay's outer span also takes `inputClassName` (`… whitespace-pre rtl:hidden ${inputClassName}`) and the unseen copy keeps `font-medium` only where the class has no weight; where the class has `text-center`, `text-right` or `text-end`, no overlay. Extend the test's `lies` to these four.

## B
1. The page does not say that right to left nothing is left standing of the shape while one writes (`rtl:hidden`). Add it to the last point of Accessibility.
2. A `_` can never be written, also where a token of yours takes it (`{ u: /\w/ }`: `a_b` is `ab`). One line at `tokens` on the page.
3. `select-none` on the overlay: select all on the page and copy takes its `__` along. Not measured.

## Tried and right
700 random keys (shape, value and caret agree; no key ever took two characters), cut and paste back, undo of a Backspace, a press above, below and beside the line (the caret lands where it should), dragging from above the line, double click, a parent that cuts to three, fieldset off, a read-only short one in a form, a rule kept quiet until Save and gone when whole, in a panel and in a dialog at 375 px, a real composition through the browser's own input method, two in a row at 288 px, right to left, 320 px. The error pills. Every size beside Input.
Run: `scenes` for the builder's own (ALL PASS at an earlier commit, on the branch), `edges` ALL PASS, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a phone's keyboard, a screen reader. On Android a letter keyboard composes, so the shape is away until a word ends: read in the code, said in the handoff, not tried.
