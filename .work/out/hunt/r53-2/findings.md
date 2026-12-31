# r53-2
Run: `[T=1] [PATCH=$PWD/patches.cjs] [PROD=] bash r.sh <scenes> <script>` (T: a finger at 390 px).
## A1 duration-picker (glass-wheel-picker.tsx, so every Wheel Picker with numbers): a digit that is typed goes to another number
Who: anyone who sets a time with the keys. At 45 min, type 5 for five minutes: 50. At 2 h, type 1: 10 h. At 11 h, type 2: 20 h. At 1 h, type 1: 10 h.
Its page says "a number that is typed goes to it". Why: the list's typeahead goes to the NEXT entry that begins with the digit. glass-wheel-picker.tsx:533.
Repair: patches.cjs (the entry that is that digit first; quick digits still make 12, 15, 45). typed.tsx/.cjs: 7 fail now, none with it.
## B1 word-cloud (glass-chart.tsx, useReading): the keys begin at the first word of `data`, not at the one that counts most
Docs: "the arrow keys go from the word that counts most to the least". With words in any order (which the prop allows) Tab reads some word in the middle. glass-chart.tsx `useRef(0)` -> `useRef(-1)` (patches.cjs 2). cloud.tsx/.cjs.
Beside it: treemap.cjs's glass case "in a Dialog" (light and dark) fails with this repair (2 of 2 runs) and passes without: the dialog focuses the chart, which now reads the largest tile (Oak), the very one the test photographs as "before". The picture after 2.5 s is right (looked at). The test wants the reading put away first; that is not tried.
## Seen, left
"Weigh it." under a number the page filled in stays even after the form was sent with it (GlassField, listed in rounds 26). Focus after the island's last activity (listed).
