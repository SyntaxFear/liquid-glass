# Shortcut Recorder, judge-1, second time: 97, passes
Commit 86d4975a. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 12 | B1, B2 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 10 | |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## B
1. Caps that were made smaller while the words have gone to the next line stand about 4 px too high (`w-40`, four keys held): the row is as low as the caps, and starts at the top. Give the row of the caps the whole height (`h-6`, or `h-5` in `sm`, with `items-center`).
2. Three modifiers and PageDown in `w-40`, with the cross beside them: the caps are 5.6 px. Rare, and cut they would be wrong; a word on the page that a field for long shortcuts wants 14 rem (10 px there) would do.

## Tried again and right
- `w-56`, `w-72` and `w-40`: empty, listening, two and four keys held, a long reason: every word is 14 px, what is too long ends in dots, nothing over the edge. The size no longer jumps as keys go down.
- The settings demo on a phone: one line for each name, the three fields under each other.
- The keys once more: eleven recorded and heard again; two fields; a text beside it.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real Mac, a screen reader.

---
# Shortcut Recorder, judge-1, first time: 95
Commit 03c77a06. 1 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 11 | A1 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the keys do) | 10 | 10 |  |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 4 | B1 |

## A
1. **The words in it become too small to read.** All that stands in the field is made smaller together (`el.style.zoom`, `glass-shortcut-recorder.tsx:284`), words as well as caps, and without a least size. In `w-56`, the width of your own settings demo: `Used by Start a new conversation` is 9.5 px, and `Press the keys` jumps from 14 to 11.8 px as Ctrl and Shift go down. In `w-40`: 6.7 px while two keys are held, the reason 5.5 px, a placeholder of four words 9.5 px. The reason why a key was refused is just what has to be read. Repair: only the caps are made smaller. Words keep their size: the placeholder and `Press the keys` end in `…`, and where there is no room beside the caps that are held, the words go and the caps stay. A reason that is too long: leave out the `esc` cap while it is said, then `…`, with the whole of it in the status as it is now. Cases: `w-56` and `w-40`, empty, listening, two and four keys held, a long reason: no word under 13 px, nothing over the edge.

## B
1. `glass-shortcut-recorder-settings` on a phone: `New note` breaks into two lines and its field is narrower than the two others, so their left edges do not stand under each other. `w-56` with `shrink-0`, or `w-48`, and the name `truncate`.

## Tried and right
- Eleven keys bound with `useShortcut` as they were recorded, each is heard again: AltGr Q (`@`), a comma, `<`, the 1 of the number pad, `é` of a French keyboard, `\`, `.`, Ctrl Shift Space, Shift Insert, a media key, the menu key.
- Two fields: a press on the second ends the first, and the keys go to the second alone. After a press into a text, writing there is only writing.
- Looked at: three sizes, off, in an invalid field, listening with Ctrl held, over a strong gradient, light, and dark from right to left; the demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
