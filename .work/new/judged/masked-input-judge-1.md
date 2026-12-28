# Masked Input, judge-1, second time: 93
Commit 7ae72440 (first time 91 at 08289ef6; that report is in this file's history). The old A and B are repaired and hold. Trying them out further found 2 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 5 | A1, A2 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 4 | B2 |

## A
1. **A required field with only the mask's front in it is sent, and sent empty.** `required mask="+1 (###) ###-####"`, type `+1`, Save: the field shows `+1 (`, the form goes out with `u=""` and nothing is said. The browser's `required` sees the text and is content; the field's own message looks at `held.chars.length > 0` alone. The same with `SN-` typed in full, and `20` in `20##`, where somebody meant 2020. Repair, `glass-masked-input.tsx`, at `const wrong =`: `held.chars.length > 0` → `(held.chars.length > 0 || held.ahead)`. Then the field is held back with `incompleteLabel`, required or not, until it is empty or whole. Cases: `+1` and Save, required and not; `+1`, all taken out, Save (`valueMissing`).
2. **With masks that begin differently a Backspace changes the front.** `mask={['+1 (###) ###-####', '+44 #### ######']} literals`: `+44 7911 123456`, Backspace: `+1 (791) 112-345`, told and sent like that. A digit out of the middle: `+1 (711) 123-456`. Typed without its plus, `447911123456` ends as `+1 (791) 112-3456`, **whole**; pasted it is right. `maskFor` in `glass-mask.ts` takes the first mask that the characters fit in, also one with another front. Repair: `takeOut` and `putIn` look only among the masks whose `fixed[0]` is that of the current one, as soon as one character stands in it or the front was typed (`maskFor(masks.filter((one) => one.fixed[0] === mask.fixed[0]), …)`); a field that has been emptied has all of them again. ZIP's short and long form have the same front and go on changing. Without `literals` the value cannot say which front was meant (`7911123456` given back by a parent): say on the page, at `mask`, that masks with different fronts want `literals`.

## B
1. `inputClassName` with a ground (`bg-yellow-200`) now hides the text: the overlay has the class too and lies over the input. Add `bg-transparent!` to the overlay.
2. The page: the sentence of A2 on `literals`.

## Tried again and right
All seven typed fronts of the first report and 25 more, key by key: `+1 (555) 123-4567`, `15551234567`, `SN-12`, `sn1234`, `SNABCD`, `SNOW` (stays), `2026`, `26`, `2020`, an IBAN with its letters, a mask with digits of its own in the middle, with Backspace in between. 500 random keys in the phone mask: shape, value and caret agree. A parent 80 ms late, `literals` with a parent. Fonts of one's own: mono, wide, large, bold, with room before it; nothing left standing where the text is centred. Open places apart from each other in all sizes.
Run: `scenes` ALL PASS, `edges` ALL PASS, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a phone's keyboard, a screen reader.
