# Masked Input, judge-1, third time: 98, passes
Commit 59c19b44 (91 at 08289ef6, 93 at 7ae72440; both reports are in this file's history). Both A and both B are repaired. Nothing open.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 8 | B1 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## B
1. Two masks with different fronts: whoever forgets `literals` still gets a value that does not say which was meant. The page says so now. Nothing to do.

## Tried again and right
- `required` with the front alone (`+1`), and `20` in `20##`: held back, nothing sent. Emptied: held back as missing where it is required, sent as `""` where not. Whole: sent.
- `+1 …` and `+44 …` with `literals`: `+44 7911 123456`, `447911123456`, `+15551234567`, `5551234567`, each with a Backspace at the end and one in the middle: the front stays, what is told is what is seen.
- ZIP goes from long to short again. `bg-yellow-200` on the input: the text is seen.
Run: `scenes`, `edges` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a phone's keyboard, a screen reader.
