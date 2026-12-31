# Round 54, hunter 3
Apps: rental.tsx (car rental). `bash run.sh <app> <script>` (PROD= for development, PATCH=…/patches.cjs with the repair).
## A1 form (booking-slots, choice-card, any field whose first button is disabled): the refused field never gets the focus, and its line in the summary does nothing
Who: a visitor books an hour on a day whose first hour is already taken (struck through). The server refuses the hour (or none is chosen and he presses the line "When: Choose an hour." in the form's `summary`).
Now: focus stays on Book (nothing is read out, for the form counts on the focus); a press on the summary's line does nothing at all. The Form page promises both.
glass-form.tsx:96 FOCUSABLE takes the first button, disabled or not; `.focus()` on that does nothing.
Repair (patches.cjs, tried): `':is(input:not([type=hidden]), textarea, select, button, [tabindex="0"]):not(:disabled)'`
Shows it: a1.cjs (`bash run.sh small a1`: 3 FAIL now, ALL PASS with it), small2.cjs (Choice Card with its first card off).
Seen: podcast.tsx (a podcast's back office): no A, no B in gradient-picker, icon-picker, xy-pad, shortcut-recorder, heatmap, treemap.
Seen again in roast.tsx (a coffee roastery, roast2.cjs, "full": the first hour of the day has no places). form.cjs: eight other fields refused by the server have the focus with the repair as before.
No A, no B in the other fourteen. Apps: rental.tsx, podcast.tsx, roast.tsx (each: mouse 1280, keys, finger 390, real glass dark and light, StrictMode once).
