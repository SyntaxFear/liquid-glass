# r22-7
A map 1: tiles as another function (streets/satellite, or closure on a style) never re-lays. glass-map.tsx:1081,1084. map.cjs
A map 3: place picked from list card by key: focus on body, Escape dead. glass-map.tsx:~1303. mapfocus.cjs
B? map 2: goTo/fit in the first effect lost. glass-map.tsx:1106-1115. map.cjs
A pdf 1: another src without held page opens at the old document's page. glass-pdf-viewer.tsx:741-749. pdf.cjs
B pdf 2: after the password (or Try again) focus on body, PageDown dead. Same place. pdf.cjs
Repairs: patches.cjs. Map 1's was changed: the first (address of tile 0/0/0) also asked the function for the other theme; now one lying tile is compared.
The builder's line "a function made anew does not lay the ground anew" (.work/new/map.cjs:185) counts calls of the function: with the repair there is one call to compare. It should count new <img>.
Checked and right, not findings: two maps on one view; story viewer opened before people come tells false (as decided).
