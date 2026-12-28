# Drawing Canvas, judge-1, first time: 100, passes
Commit da3320a6. No A, no B.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 15 |  |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the fields do) | 10 | 10 |  |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 5 |  |

## A
None.

## B
None.

Not counted: a drawing opened on a phone narrower than it was drawn on stands at the top, with room under it. That is as decided (never larger, nothing cut).

## Tried and right
- A line, a dot; the focus is on the sheet afterwards, so Ctrl Z works at once, and Ctrl Shift Z. Ctrl Z in the middle of a line takes that line alone.
- The rubber: a press takes a dot, a press on a line cuts it in two, its ring is over the sheet only. With the keys: Space, the arrows along the line, Space cuts it, told once, and one step back brings it whole.
- 130 dots and 140 steps back: 100 are kept.
- Over a photo the drawing is as large as the photo, and the photo takes no press.
- 390 px has all tools, at 320 px two go into More tools; nothing scrolls sideways.
- Looked at: on a colourful ground in light and dark, `sm` in a small box, off, without its tools, the phone's menu; the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real pen or finger, a screen reader.
