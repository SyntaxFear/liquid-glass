# r29-7
A org-chart, gantt-chart (and Chart, all with glass-chart.tsx's ReadingGlass): in a box that scrolls (a GlassSheetBody, a GlassTable, `<main class="flex-1 overflow-y-auto p-4">` of an app shell) reading it (pointer over it, somebody chosen, the focus in it) makes that box go sideways: 42 px in a Sheet (9 on a phone), 48 in a Table or a box, 16-31 in a shell; the content slides out at the left ("Jan" → "an"), where bars show one comes and goes. `reach` looks at the window alone. glass-chart.tsx:631-633, patches.cjs 1, box.cjs (18 of 33 fail in main, all pass with it).

## B1 gradient-picker: in a disabled fieldset half of the panel looks as if it were on
Who: a form with a GlassGradientPanel in `<GlassFieldset disabled>` (while it is sent, or until a box is ticked). What: colour mixer, bin and plus are dimmed (0.4), the bar with its drops, the angle, "Linear" and the presets stay at full strength (1), though nothing of it answers; with its own `disabled` all is dim.
glass-gradient-picker.tsx:659, 679, 701, 714 (patches.cjs 2). Script: N=gradoff ./run.sh (fails), PATCH=$PWD/patches.cjs (passes).

## B2 seat-picker: with `value` and `defaultValue` a form's reset leaves the seats
Who: a form that keeps the seats itself (to show the sum) and gives a defaultValue for its Reset. The docs say "and those a form's reset goes back to". Since round 28 Gradient Picker, XY Pad and Equalizer ask for it again; Seat Picker, on the same `useAsked`, was left out: ["A1","B2"] stay.
glass-seat-picker.tsx:166 and 192 (patches.cjs 3). Script: N=seatreset ./run.sh (fails), with PATCH passes; a value alone stays the page's.
