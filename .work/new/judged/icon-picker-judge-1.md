# Icon Picker, judge-1, after its small repairs: still passes, 98
Commit b0b78466, looked at in b76fdf95. The diff read. A picture is 20 px in the button; `volume 2` finds `volume2`; your own button in a GlassField is "Mark pick me", said once, and a press on the label opens it; alone it keeps its own name. `scenes`, `check`, `consistent`, `hooks` pass.

---
# Icon Picker, judge-1, first time: 97, passes
Commit b56ad983. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 8 | B2, B3 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## B
1. An icon that is a picture (`<img>`) is not brought to size: 64 px of it fill the whole cell (36 of 36 px) and the button (38 of 40), and hide the mark of the one that is chosen. `glass-icon-picker.tsx`: beside each `[&_svg]:size-…` (`draw`, `BUTTON`) the same for `img`, and in the row of kinds.
2. `asChild` in a GlassField: the label is not tied to your button (`for` is empty, the button has no `aria-labelledby`), while the page says that the Field's label names it. Give the `PopoverTrigger` of that branch what `field.props` says, as the other has.
3. `volume 2` does not find `volume2`: `spelled` could part a digit from the letters before it (`h1` is found by its joined words anyway).

## Tried and right
- Names of real sets (`H1Icon`, `AArrowDown`, `square-arrow-up-right`), a label in Georgian beside its name, a sign in place of an `svg`.
- In a form: the label of the panel leads to its search; nothing chosen: the first that is missing has the focus, then the second, also with a button of your own.
- Looked at: the demo open at the chosen one, searched, the panel; light and dark. Emoji Picker's three demos, which now stand on the same board: `shoot` ALL PASS.
- Time Zone Picker and Font Picker with their small repairs (67e4454d, 7bc0236b): `scenes` ALL PASS, both still pass.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT (with the board and Emoji Picker), `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader.
