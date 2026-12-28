# App Switcher, judge-8: 99 at 5799bed2, no A
(98 at 486c2ce3, no A; what follows is that first time.) B1 is repaired. B2 stays, and is withdrawn: the rules allow 10 or 15% there. The change is read whole; check, consistent, scenes and edges pass again.

Lines in `glass-app-switcher.tsx`.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 (B2) |
| opening, closing, moving | 15 of 15 |
| demos | 5 of 5 |

## A
None.

## B
1. Two in a row are not equally tall where one name has two lines: the ground of Mail ends 16 px above that of its neighbour. In the cell's `className` (`group/app flex w-full flex-col …`): `w-full` → `size-full`.
2. The one that is open and the one under the pointer have the same ground (`current/10`), and are told apart by the weight of their letters alone. Hover on the others: `hover:bg-current/5`, as in a quiet row.

## Ran
check, consistent, shoot (2 demos), its scenes, edges: all pass. Own scenes: open in light, dark, over strong colours, at 320, right to left, one app, forty in four columns, the button in three sizes and both looks; the pane's room is 11 px on every side and its corner (26) runs with a cell's (16). The arrow keys in four directions with a hole in the last row, Home, End, Tab to the link under the grid, Escape; a choice, the same again, one that is off, a modifier key, a parent that refuses.
Not seen: Safari, Firefox, a phone, a screen reader.
