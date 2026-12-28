# Virtual Keyboard, judge-1, second time: 98, passes
Commit 37a1ed2d, looked at in 4e19e70a. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the keys do) | 10 | 9 | B2 |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 5 |  |

## B
1. In `w-80`, `sm`, with three `extra` keys, the word `return` fills its key from edge to edge (about 1 px left on each side). Two columns' worth less for the longest extra, or a smaller type for that word there.
2. The case "light: a key goes down under the pointer and comes up" (`virtual-keyboard.cjs:53`) failed here three times of four, and only in light: it asks 200 ms after the key is let go, and with glass on a busy machine one frame can take longer. The component is right: held it is 0.97, let go it is `none` with no `data-held`. Let the case wait for it as it does on the way down.

## Tried again and right
- Combobox and Multi Select: `a`, `p`, `r`, return, by mouse and by touch: Apricot is chosen each time. A press beside the pad still shuts the list.
- `Hélène`, `ß`, `ẞ` written on `azerty` and `qwertz`.
- A native number: `12`, then `x`: stays `12`; `.` and `5`: `12.5`; `-` changes nothing; Delete goes back.
- A `contenteditable` with the focus on a key: `x`, `y`, return, `z`, and the focus stays on the key.
- Number Keypad, on the same parts: `scenes` ALL PASS, it still passes.
Run: `scenes` (but for B2), `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.

---
# Virtual Keyboard, judge-1, first time: 90
Commit 918c103b. 2 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 3 | A1, A2, B2, B3 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 3 | A2, B4 |

## A
1. **Nothing can be written in a Combobox or a Multi Select.** Field, then `a`, `p`, `r`, return, by mouse: the field shows `a`, then `p`, then `r`, each alone, then nothing; no option is chosen. By touch: `a` gone, `p`, gone. A press on a key is a press outside the open list, so the list shuts and puts the old text back before the key writes. All that stand on the same list have it (Country, Time Zone, Font Picker), and the page says "in any field". Repair: a press on a pad is no press outside. Mark the pad (`data-glass-keys` on the grid in `glass-virtual-keyboard.tsx`) and in `glass-field-list.tsx`, where `isLeft` reads the reason, let an `outside-press` whose event began in `[data-glass-keys]` not shut the list. Number Keypad beside such a field has the same. Cases: Combobox and Multi Select, `a`, `p`, `r`, return, by mouse and by touch: the option is chosen; a press beside the pad still shuts the list.
2. **`azerty` and `qwertz` cannot write French and German.** There is no é, è, à, ç and no ß on any page of the keyboard: `Hélène`, `Straße` cannot be written, and there are no letters under a long press. `LAYOUTS`: a fourth row for `azerty` (`éèêëàâçîôû`, rows may be more than three), and ß in `qwertz` (at the end of the last row, whose capital is ẞ: `'ß'.toLocaleUpperCase()` is `SS`, so give it in `shifted`). The Greek of the demo has no `ά έ ή ί ό ύ ώ` either: a first row there. Cases: `Hélène`, `Straße`, `GROẞ`.

## B
1. In `w-80` with three `extra` keys the space bar is 27 px and its word (32 px) runs out over its neighbour; the page says that two or three have room. Leave the word out below 40 px or so (the name stays in `aria-label`), or count the width of the extras from the pages' keys.
2. With the focus on a key (Tab, arrows), a `contenteditable` takes the focus at the first Enter, and the second Enter ends a line there. In a field it stays on the key as the page says. `strike`: give the focus back to the key after `execCommand` where `aside`.
3. The same way of writing empties `<input type="number">`: `123`, then `x`: nothing left. `writeAside`, where `selectionStart` is null: if the field's value is empty after it was set, put the old one back.
4. `#+=` is read by a screen reader as its signs. A word for it in `labels`, as Shift has one.

## Tried and right
- Number Input, OTP Input, Phone Input, a password, a native number, Masked Input; a field in a Dialog with the keyboard in it. The caret, one undo for one edit.
- Looked at: sm, md, lg, German, four rows of Russian with digits, `w-80`, over a strong gradient, Shift down, light and dark; the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real touch screen, a screen reader.
