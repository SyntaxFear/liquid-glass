- virtual-keyboard: page, sheet, dialog, popover: letters, held, Shift, signs, two thumbs, delete run, dragged, turned; a combobox over it; the email demo; vk, vk2, vk3. Right.
- viewer-360: both demos; page, sheet, dialog, popover: drag, flick stopped by a tap, hold, ring, button, buttons of its own, turned round (v3). One B.
## B viewer-360: a page scrolled with the finger on it stops `autoPlay` for good
patches.cjs (glass-viewer-360.tsx: `played` kept in the drag, given back at `pointercancel`); v3.cjs, HOW=sides:Page, "a scroll past it does not stop it".
- notification-center: list in page and sheet (rows swiped half and whole, tray buttons tapped and held, group and all cleared, scrolled, turned), bell with toasts in page and sheet, opened by a hold, emptied, again (nc, nb). Right.
- gantt-chart: page, sheet, dialog: read, lifted and pulled, its end, flicked, pulled down with and without a hold, reset, turned (gf). Right.
- flow-diagram: page, sheet, sideways in a sheet's body: read, held, drawn, quick taps, scrolled, turned (fl). Right.
- shopping-cart: page, sheet body with a slow server and a refused payment, its sheet demo, its code demo with the keyboard up: numbers held to their ends, typed, swiped away, paid twice, emptied, turned (sc, sc2). One B.
## B shopping-cart: a number of three figures is cut: 127 reads "12"
Its field is 24 px between − and +, on every width (127 needs 31, 1,000 needs 46). glass-shopping-cart.tsx:196 `w-28` -> `w-36` from 100 on (patches.cjs). t2.cjs.
- playlist: page, sheet body, dialog (muted, silent browser): rows tapped, held, swiped, timeline tapped and drawn, next, the song that is on taken off, next by itself, turned (pl). Right.
- control-center: page, sheet body, in a popover, in a popover in a dialog: toggles tapped and held, sliders drawn, flicked past their ends, held, scrolled, turned (ccc). Right.
- story-viewer: from the page, a sheet, a dialog: opened by a hold, tapped on and back, held 6 s, flicked between people, pulled a little and away, last story over a tab bar, turned, reply with the keyboard up (st, st2). Right.
- time-zone-picker: page, sheet, dialog, popover: opened by a held press, list scrolled, searched with the keyboard up, taken by a held press, saved, turned while open; the one of several in page and sheet; the meeting demo (tz, tz2). Right.
- sankey-chart: page, sheet: read by taps all over it, held, drawn over, scrolled, pulled down on, the button under it, turned (sk). Right.
- onboarding-checklist: page, sheet, the corner one in a popover: steps held open, ticked by hand, by their buttons (also held), all done, folded, dismissed and back, turned (ob). Right.
- share-sheet: from the page and from a sheet: opened by a hold, copied, its rows drawn, sent by a held press, failed and tried again, shut beside, pulled away, turned and scrolled to its end (sh, sh2). Right. (Its basic demo's grid makes a phone's page wide where nothing clips it: round 29's.)
- storage-meter: page at 390 and 320, sheet, popover: eight things, emptied by quick taps, scrolled, turned (sm). Right.
