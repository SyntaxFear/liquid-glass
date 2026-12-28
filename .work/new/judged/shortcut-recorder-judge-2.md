# Shortcut Recorder: judge-2, 96 (at 03c77a06). Passed.

| | |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 19 of 20 (B1) |
| sizes, spacing, corners, type | 14 of 15 (B3) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 3 of 5 (B1, B2) |

No A.

## B (no new judging needed, but do the first two)
1. `glass-shortcut-recorder-settings.tsx`: the rows lie on a `GlassCard`, which is what floats. Fields in the page's own content rest on a `GlassPanel`, as in `glass-field-settings.tsx`; no other example of the kit puts a glass field on a card.
2. The same example at 390 px: "New note" breaks into two lines and its field is narrower than the other two, so the left edges do not stand under one another. `w-56` has to give way for all rows alike: `grid-cols-[minmax(0,1fr)_minmax(0,14rem)]` on each row, or a fixed `w-44` on a phone.
3. Five keys in a field of 8rem are zoomed until nobody can read them (about 3 px). That none is cut is right; let the page name the least width, 12rem or so.

## Ran
`check`, `consistent`, `scenes`, `edges`, `eye` pass. Mine: 42 combinations recorded and pressed again on the page, with `useShortcut` bound to what stands there: each that was taken is heard exactly once (signs, Shift with a digit, Alt with a letter, arrows, Enter, Space, F5, Delete, single keys with `bare`); the plus, on both its keys, and a letter alone are refused with a word. In a Popover Escape ends the listening first and shuts the pane the second time. Held keys, light and dark, beside an Input of the same size.
Not seen: a real Mac, Safari, Firefox, AltGr on a real keyboard, a screen reader.
