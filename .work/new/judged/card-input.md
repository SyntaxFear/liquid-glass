# Credit Card Input: judged 90 and 94
Lines in `glass-card-input.tsx` unless named. Judged before 7511251a.

## A
1. **A mistyped month cannot be corrected**: `12`, Backspace gives `01 / `; `12 / 34` with the caret after 12, Backspace, `1` gives `01 / 13`; the month of `12 / 34` chosen and `0` typed gives `03 / 4`. `readCardExpiry` reads `1 /` as January, finished. In `write` before `const text = …`: `if (part === 'expiry' && cardDigits(before).length < 2 && /^(delete|insertText)/.test(inputType) && !inputType.endsWith('Forward')) { after = ''; if (inputType.startsWith('delete')) before = cardDigits(before) }`. `1/34` typed by hand stays January. All three as cases.
2. **The number is cut on a narrow phone**: 5555… in 120 px of 179 at 320 px in the form demo. In two rows the brand goes to the end of the second one; one `aria-live` only. Mastercard and UnionPay at 256, 288, 320 px in three sizes. (7511251a may have cured part of it: try again.)
3. **An error without words gets too little room**: 24 px for 44, the pill lies over what follows. `glass-field.tsx` near 190, `{shown ? children : last.current}` with no children. In a "Shared:" commit of its own: `GlassInputError` hands out the words it reads (`glass-input.tsx:361`) by an optional `onSaid`, `GlassFieldError` keeps them and writes `children ?? said`, 151 the same. The words can change while the pill stands.
4. **A screen reader is not told why the date or the code is wrong**: after a failed Pay the focus is on a date that is `aria-invalid` and has no `aria-describedby`. Point it to an `sr-only` span with that part's own words. Case: the text behind the id of the focused input.

## B
1. `4242` and Tab turns red with no word until the form is sent; show the message with the red, or say so on the page (`card-input.md:102`).
2. Diners 3095: `glass-card-number.ts:17` → `/^3(0[0-5]|095|[689])/`, after looking the range up.
3. The page: the UI SDK note; `dependencies` only `['@ui-sdk/core']` as Phone Input has.
