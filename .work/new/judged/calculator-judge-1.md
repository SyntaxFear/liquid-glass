# Calculator, judge-1, second time: 99, passes
Commit 03c77a06. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the keys do) | 10 | 10 |  |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 5 |  |

## B
1. Of a sum at its 11 px the fade eats the first sign that is left (`÷ 7`): 32 px of fade is much for a line of 11 px. Leave it if the kit has no shorter one.

## Tried again and right
- Copied and pasted in `en`, `de`, `es`, `fr`, `de-CH`, `ar-EG`, `hi-IN`, `pt-BR`: `1234.5`, `0.125`, `1.234`, `1234567`, `1000`, `0.000000123`: the same number each time.
- Pasted: `1.234,56 €`, `$1,234.56`, `-$5`, `1 234,5`, `12,34,567.8`, `1.5` and `1,5`, `1e21`, `3 kg`, Arabic digits: read as meant in all eight. `(5)`, `5%`, `1.2.3`, `12:30`: not taken, nothing changes.
- Ten parts in `md` and `sm`: 11 px, the end in sight at the right edge, faded at the left, and it scrolls. The field demo no longer goes under 0.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.

---
# Calculator, judge-1, first time: 92
Commit 4e19e70a. 2 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 12 | A2 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the keys do) | 10 | 6 | A1 |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 4 | B1 |

## A
1. **A number that is copied and pasted grows ten times** where the point parts the thousands (`de`, `es`; also `pt`, `it`, `nl`, `tr`, `id` by the same line). German: `1.234,5` on the screen, Ctrl+C gives `1234.5` (`glass-calculator.tsx:216`), Ctrl+V reads the point as a thousand: `12.345`. Nothing says so. `0.125` becomes `125`. Repair: in `write.read`, take the group's sign out only where it stands as one, before exactly three digits and after one to three (`^-?\d{1,3}(G\d{3})+(?!\d)`); else, where the language's own decimal sign is not in the text, one lone point is the decimal point. `1.234` stays 1234 in German. What is copied by the calculator itself must come back always: copy it as the language writes it, or without a point that can be read twice (`1234,5`). Cases: in `en`, `de`, `es`, `fr`, `ar-EG`: `1234.5`, `0.125`, `1.234` as a result, copied and pasted, are the same.
2. **A long sum cannot be read.** The line over the number shrinks without end (`fits(over, 15)`, `:232`): `123,456,789 + 987,654,321 × 123,456,789 − 55,555,555 ÷ 7 + 123,456,789 × 3 +` stands at 5.8 px in `md`. Give it a least size (11 px) and past that show its end, with `…` or the kit's fade at its beginning, since the end is what one is typing. The number itself holds: twelve digits in `w-44` are 14 px. Case: ten parts, `md` and `sm`: never under 11 px, the last part in sight, nothing over the edge.

## B
1. `glass-calculator-field`: `3 − 10 =` puts -7 in a price that has `min={0}`. `onResult={(result) => setPrice(Math.max(0, result))}`.

## Tried and right
- `5+3*10%`, `100-20%-10%` 72, `100*2+10%` 220, `10%+5`, `5%%`, `80/20%`, `5+3=+2`, `3-5=*2`, `2*±3`, `5*=`, `5*+3`, `1/3*3` 1, `7/7*7`, `0.1*3` 0.3, deleting back through a sum, `1/0` and going on after it, `=` again and again.
- A value the parent keeps: a third goes on exact; a parent that rounds to cents has its rounded number gone on with.
- Seven languages and their digits, typed. Pasting something that is no number changes nothing.
- Looked at: sm, md, lg, off, Arabic digits, `w-44`, over a strong gradient, light and dark; the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
