# r52-3
Apps: sky.tsx (a planetarium: navbar, sheet, dialog, toast), desk.tsx (a bicycle repair desk: sidebar, form, popover, dialog), radio.tsx (a studio: tab bar, sheet, form), trip.tsx (a school trip: tabs, form, a page that scrolls in a box).
## A1 seat-picker (glass-asked.ts): when a picked seat turns up in `taken`, the form takes it for a change by the visitor: the reason it was refused, or the word that it was sent, is gone at once
Who: a visitor whose seat was sold while the form was on its way (the server answers `{ seat: 'Somebody was quicker.' }` and the page puts the seat into `taken`), and one whose booking went well, after which the page's `taken` names their seat too.
What: the message under the field is gone before it can be read, or as the next list of taken seats comes; `sent` and the button's "Sent" go the same way. The button reads "Take it" again and nothing says why. Same with `value` of the page's own.
Why: the seat is let go through `ask`, whose `settle` sends the form an `input` (glass-asked.ts); GlassField clears its message and GlassForm its `sent` on it.
Repair: patches.cjs (six small replacements, glass-asked.ts and one word in glass-seat-picker.tsx): `ask(next, told = true)`; the seat picker lets go with `false`. `onValueChange` is told as before.
Script: gone.tsx, gone.cjs (gone0.cjs): 6 fail in production and in development, all pass with the repair; standing tests of seat-picker, xy-pad, gradient-picker, equalizer pass with it.
No other A, no B in list 3.
Seen, left: a chart's focus ring in a SheetBody is cut above and below (radio.tsx); a Gantt of one evening's hours stands on a whole day; Ctrl+Z after "delete all" and a reset by the page puts the deleted text beside the new one, in a bare <textarea> too; the theme switcher's lens keeps the old colour until it rests.
