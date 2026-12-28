# Masked Input, second time: judge-2, 97 (at 7ae72440). Passed.
First judging: 90 at 08289ef6 (this file's history). All 4 A and 4 B were tried again and are gone; Phone Input's line too.

| | |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 8 of 10 (B1) |
| opening, closing, moving | 15 of 15 |
| demos and page | 4 of 5 (B2) |

No A.

## B (no new judging needed)
1. With only what the mask begins with typed, a `required` field is sent empty: `SN-####`, `sn-` and Enter sends `n=` though `SN-` is seen; the same with `20` in `20##`. The native text is not empty, so `required` is content. `const wrong = held.chars.length > 0 && !isWhole(held)` → `text !== '' && !isWhole(held)`, with a case.
2. The agents' line or the page: whoever types the mask's own beginning is taken at their word, so in `20##` a `20` is the beginning and 2020 is `2020`. One sentence saves a question.

## Ran
The builder's own: `check`, `consistent`, `scenes`, `edges` pass. Mine: 16 masks, each three times, typed whole, typed without the mask's own, and pasted, with 480 random edits (Backspace, Delete, a digit, a letter anywhere): always of the mask's shape, never more than one character lost, what is sent is what is seen. Off and read-only while a text loads; refused in the middle; 80 ms late; eleven `inputClassName`s looked at.
Not seen: Safari, Firefox, a real phone, a screen reader.
