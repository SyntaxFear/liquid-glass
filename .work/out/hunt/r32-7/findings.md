# Round 32, hunter 7
tilt-card: rows 1 (sheets, dialog, popover, tabs, accordion, collapsible, carousel, fixed, navbar), 2, 3 (tilt+depth, tilt+variant+class while it leans), 5, real glass; 4 no value; 6 not changed. None.
lyrics: rows 1, 2 (three sizes, 160 to 1600), 3 (lines+value both ways, to none and back, size+class, variant, times that come, translation), 4, 5, 6 (startsWith: whole), real glass. None.
receipt: rows 1, 2, 3 (items+adjustments+currency+locale+total, to none and back, variant), 5, real glass; 4 no value; 6 not changed. None. (Seen: at 160 px the amounts pass the paper's edge; long in a dialog it needs a scroll box, as Dialog's page says.)
notification-center: rows 1 (the list and the bell, bell opened in each place, Escape shuts only the bell and focus goes back), 2, 3 (groups+items, none, regrouped), 4 (own, refused, uncontrolled), 5, real glass; 6 not changed. None. (Seen: closed by the page together with new items marks those read.)
shopping-cart: rows 1, 2, 3 (items+max+quantity, total, none and back, sold out), 4 (refused goes back), 5, 6 (its button's AbortError), real glass. None. (Seen: at 160 px a row with a picture loses the number and the plus.)
wheel-picker: rows 1, 2, 3 (fewer and more options with the value, null, none, loop, disabled+value), 4 (own, refused, uncontrolled), 5, real glass; 6 not changed. None.
heatmap: rows 1, 2 (160 to 1600), 3 (fewer/more columns with a cell active, none, back, days, weekStartsOn), 4 (active own, refused, uncontrolled), 5 (tones, both scales, empty), real glass; 6 not changed. None. (Seen: at 1600 px the days' legend stands far right of the grid.)
seat-picker: rows 1, 2, 3 (other hall, max, taken), 4 (refused, own), 5 (tones, aisles, disabled), real glass; 6 not changed. None.
download-button: rows 1, 2, 3 (href while running, variant+size while running, error), 4 (its own promise: refused, stopped), 5, real glass; 6 not changed. None.
month-picker: rows 1 (opened in each place, also on a phone), 2, 3 (value+min+max, all months off, reset), 4 (own, refused), 5, real glass; 6 not changed. None. (Seen: range changed by the page while open keeps the year shown.)
virtual-keyboard: rows 1, 2, 3 (alphabet+extra, page kept, disabled), 4 (typing into the field; no value of its own), 5, 6 (leavesFocus), real glass. None. (Seen: at 160 px some signs are cut.)
playlist: rows 1, 2, 3 (tracks+value, none and back, song removed while on), 4 (own, refused), 5, real glass; 6 not changed; sound not heard. B1.
  B1: in a tab panel that is `hidden` until opened, the song that is on is not in sight (list stands at song 1); also after closing and reopening the tab. glass-playlist.tsx useKept, runs only at mount and when the id changes. Script pl.cjs (3 FAIL in main, all PASS with patches.cjs); .work/new/playlist passes with it.
country-picker: rows 1 (opened in each place, also on a phone), 2, 3 (options+value, locale, suggested, options while open), 4 (own, refused, reset), 5, real glass; 6 not changed. None.
Seen everywhere: a glass control in an open popover shows a faint smear of the popover's own trigger, which lies under it.
