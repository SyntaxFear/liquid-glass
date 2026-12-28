# Month Picker, judge-4, first time: 92 (commit 763bd010)

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 6 of 10 (A1, B1) |
| opening, closing, motion | 12 of 15 (A1) |
| demos | 4 of 5 (B2) |

Lines in `glass-month-picker.tsx`.

## A
1. **Turned off or read-only while it is open, it still changes its value.** With `disabled` or `readOnly` set while the months are open, they stay open, and a press on a month calls `onValueChange` ("2029-04" while `disabled`, "2029-06" while `readOnly`). Date Picker in the same scene stays open and takes nothing. 249, first line of `change`: `if (off || readOnly) return pane.controller.close()`; better, also an effect on `off || readOnly` that closes it. Cases: both props, a press and Enter. (A native fieldset is right already: its buttons are off.)

## B
1. A letter goes to a month that cannot be chosen, and the clamp then puts the focus on another: `min="2026-03"`, "j" goes to March, not June, and "f" to March too. `glass-calendar.tsx` 432: the names handed to `find` are `''` where `first + i < least || first + i > most`.
2. The basic demo at rest is an empty field. `defaultValue` (the last month, or a fixed one with `today`) shows at once what a value looks like.

## Tried
Its own checks: check, consistent, shoot, scenes pass. Mine: three sizes beside Date Picker and Input, light and dark, on a panel, turned off; error in a Field, light, dark, on a panel; frames of the opening; years; five quick presses on Next; a turn of the page sampled, and reduced (opacity only); value and `min` changed while open (the page stays where it was, as Date Picker's does); eight languages, no name cut; in a row 288 px wide; in a Dialog at 375 × 667 and at 320 × 320; required without a Field.

Not seen: Safari, Firefox, a real phone, a screen reader.
