# Month Picker, judge-3: 97. Passed.
Judged at `763bd010` (`new100/w2-time`). A: none. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 |
| opening, closing, moving; reduced motion | 14 of 15 |
| the demos and the page | 4 of 5 |

## To change
1. **B** (hover/press and moving, one point each). Turned off, or read-only, while the months are open: they stay open, and a press on a month still tells `onValueChange` and changes the value (`Live`: open, `disabled: true`, press May: told `2027-05`). Date Picker and Select tell nothing then.
   `glass-month-picker.tsx`, `change`: from `if (next !== value) {` to `if (next !== value && !off && !readOnly) {`. The case for the test: open, turn off, press a month: nothing told, the pane shut.
2. **B** (the page, one point). `month-picker.md`, `avoid`: "use Segmented Control or Select": the kit has no Segmented Control. To "use Tabs or Select".

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run again.
- Of my own: every size beside Date Picker, Time Picker and Input (32, 40, 48 px, 13, 14, 16 px, icons 14, 16, 18); on a GlassPanel with an error and turned off, light and dark, beside Date Picker; the pane open, on its way, on the years, dark with hover and focus; a parent 80 ms late with the pane opened again in between; value, `min` and language changed while it is open; in a Dialog and in a Sheet at 390 × 667 with Escape (only the months shut); 320 × 568, 500 × 320, 320 × 320 (the page no wider, the pane scrolls); right to left; reduced motion (opacity only); five quick presses on Next; the browser's own check (the focus lands on the field); no WebGL2.
- A value from outside while it is open leaves the page where it was: Date Picker does the same, so no fault.

## Not seen
Safari, Firefox, a real phone, a screen reader.
