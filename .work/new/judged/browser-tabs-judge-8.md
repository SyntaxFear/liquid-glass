# Browser Tabs, judge-8: 94 at 088158a4, two A
Lines in `glass-browser-tabs.tsx`.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 7 of 10 (A2, B3) |
| opening, closing, moving | 13 of 15 (A1) |
| demos | 5 of 5 |

## A
1. **Where the row keeps the value itself, it can end with nothing seen while tabs are there.** `items` yours, no `value`: (a) the items come late (`[]`, then two): no tab is chosen, no panel; the page says "Default: the first one". (b) the chosen one is taken away from outside: none is chosen. (c) all are closed, then `onAdd` puts one in: it is not seen, and without `value` you have no way to choose it. 226 `useHeld(chosen, …items[0]…)` reads the first one once. When `chosen === undefined`, `defaultValue !== null` and no item has the value, what is seen is the one that took its place (the place it last had), else the first; told by `onValueChange` only where you want it, but the same in what is seen and what `seen.current` holds.
2. **With a plain mouse the hidden tabs cannot be reached.** 344 has `NO_BARS` and no bar of the kit, and the wheel over the row does nothing (fourteen tabs at 700 px, `wheel(0, 300)`: `scrollLeft` stays 0). Shift and the wheel is not something people know. Every browser turns the wheel along its tabs. A `wheel` listener on the list (not passive): only where the row is wider than its box, `deltaX` is 0, no ctrl, and it is not at the end it is turned to; then `scrollLeft` goes by `deltaY` (turned round in right to left) and the event is taken. A `GlassScrollBar` would be the rule's other way, but it has no room in a bar of 32 px.

## B
1. The dot of a pinned tab at `lg` stands 10 px away from its icon, in the corner of the tab, and reads as belonging to nothing (`sm` is right). 437 `end-1 top-1`: `end-2.5 top-2` for `lg`, `end-1.5 top-1.5` for `md`, or on the icon's own box.
2. The cross is 20 px under a mouse (464 `size-5!`); NEW.md asks 24. Keep the look and add `before:absolute before:-inset-0.5`.
3. A name that is cut is whole in the tooltip only under a pointer: `cut` is measured in `onPointerEnter` (427). With the arrow keys no tooltip comes. Measure in `onFocus` too.

## Ran
check, consistent, shoot (2 demos, opened), scenes, edges: all pass. Own scenes: three sizes beside Button Group and Input, on a panel, over dark and strong colours, light and dark, hovered. The files demo closed through its dialog with the mouse and with the keys: the focus lands on Budget both times. A new tab in a full row comes into sight; Home too.
Read and found right: the value before the items, the widths held under the pointer, `useHeld`, the export `useSortable`.
Not seen: Safari, Firefox, a real phone (the long press to lift a tab), a screen reader.
