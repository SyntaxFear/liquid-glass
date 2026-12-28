# Credit Card Input at 8d6b4e51, judge-figures: 97, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 13 / 15 | 15 / 15 | 10 / 10 | 14 / 15 | 5 / 5 |

The four A of the first judging, tried: a month is written anew after Backspace; Mastercard and UnionPay of 19 digits stand whole at 320 px in three sizes; the error's pill has its room, on one line and on two; the focused date says why it is wrong. The B: Diners 3095 in the code.

## B
1. `lg` in one line cuts a UnionPay number of 19 digits: 214 px of figures in 195, "6212 3456 7890 1232…" (page of 520 px, field of 488). The line above `WIDE` promises that room. `@[28rem]` → `@[30rem]` in all of `lg` (not tried; at its own 32rem it must still be one line).

## Ran
Its scenes (83), edges, shoot: ALL PASS, looked at. My own, with a parent 80 ms late, at 500 and at 320 px right to left: number, date and code typed in one go of 23 keys at 15 ms, all of it arrives; back over the stroke; an Amex number pasted with a date and a code behind it (the number alone is taken); Pay with a wrong date (nothing sent, the caret on the date, the words behind it). Every size beside Input, light and dark.

## Not seen
Safari, Firefox, a phone's own keyboard, the browser's filling in, a screen reader.

# Again at 91a37102: 97, no A. Passed from me.
The B is repaired: UnionPay of 19 digits whole at sm, md and lg, at each 4 px from 280 to 640. Scenes ALL PASS.
## B
1. glass-card-input.tsx:100, `lg` falls to two lines at its own 32rem: 474 px inside, one line from 480 on. (30rem was my own word, not tried then.) `@[30rem]` -> `@[29.5rem]` in all of `lg`: tried, one line at its own width, 19 digits whole from 280 to 640 px, its scenes ALL PASS. A case for `lg` at its own width with it.
