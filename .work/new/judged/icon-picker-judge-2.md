# Icon Picker, second time: judge-2, 98 (at b76fdf95). Passed.
First judging: 92 at b56ad983 (this file's history). The A and the four B were tried again and are gone.

| | |
| --- | --- |
| the kit's own parts | 19 of 20 (B1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 14 of 15 |
| demos and page | 5 of 5 |

No A.

## B (no new judging needed)
1. With `asChild` in a field, `aria-labelledby` names the button's own id twice (`…-label …-control …-control`). It is read once in Chromium; one is enough.

## Ran
`check`, `consistent`, `scenes`, `edges` pass. Mine: with `asChild` in a GlassField the label opens the pane, and after a send without an icon the button has the focus, `aria-invalid` and its message; `id`, `aria-label` and the button's own name each by themselves; fourteen kinds fade at the end of their row.
Not seen: Safari, Firefox, a real phone, a screen reader.
