# Code Editor, judge-1: the two B are repaired (0d62c410)
The difference read, its scenes run at 3de59ba1: ALL PASS. The verdict below stands.

---

# Code Editor, judge-1, first time: 98, passes
Commit 46997f5d. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 8 | B1, B2 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## A
None.

## B
1. One whole line marked (Home, Shift and End), then Tab: the line is gone and two spaces stand there. The page says "Tab moves the marked lines a step in". Ctrl Z brings it back. `indent`, `glass-code-keys.ts`: it asks only whether a line break is marked. Where the mark is all of a line, from its start to its end, move it in; a part of a line is replaced, as now.
2. Escape, then a press in the text, then Tab: the focus leaves, though one has gone on writing. `leaves` is put back by a key and by the focus, not by the pointer. Put it back on `pointerdown` too.

Not counted, for you to choose: `}` typed on a line that has only its indent stays where it is; most editors move it a step out. With `closeBrackets={false}` every block ends so.

## Tried and right
- Clear and coloured letters over each other with breaking lines: 90 widths, sizes and steps, with tabs, many spaces, Japanese, Hebrew and Arabic, flags, an emoji of a family, a word of 200 letters: the same height in each.
- Lines moved, copied, made a comment: all undone and all done again, letter for letter.
- Typed as a person does, with an escaped quote in a string and a template; a quote over all of it.
- `maxLength` reached in the middle of a pair: one bracket, told once, and Tab does nothing.
- 1000 lines: written at the top, then the end brought into sight.
- Looked at: on a colourful ground with problems, brackets marked and the focus, light, dark, 390 px right to left, 320 px; off, empty, the three sizes; the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader, an input method.
