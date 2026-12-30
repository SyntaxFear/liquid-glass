# r32-4
## A browser-tabs: tabs that come later, with the chosen one: it stands out of sight
Who: an app that brings back the open tabs (from its server, from storage) with the one that was open: `items` [] and then twelve, `value` "g" from the address or together with them; more tabs than fit (560 px, a phone, 12 tabs; also defaultValue). The panel shows page g, the row shows h to l: the chosen tab is up to 280 px beyond the left edge, nothing marked. Also two projects with their own tabs and chosen one in one render (2 tabs -> 12).
Why: the tabs ease from 208 px to 128 while the row is scrolled by what is measured half way.
glass-browser-tabs.tsx useShares: `share(was.current !== what)` -> not where many come at once; and one more look at the chosen one then. p2.cjs / patches.cjs; p1.cjs is the least (one line: from nothing). `./go.sh bt`: 12 fail in main (docs3 too), rtl and phone too; with p2 two left: the same number of tabs in another order.
## Rows, one line a component (1 where, 2 room, 3 two props, 4 answers, 5 variants, 6 round 31)
flow-diagram: 1-5, both orientations; 6 nothing changed
user-menu: 1-5 (menu opened, chosen, shut in a sheet, left sheet, dialog, popover, fixed box, slide, phone); 6 nothing changed
tree-table: 1-5 (folded and opened in every place); 6 nothing changed
drawing-canvas: 1-5 (drawn on and undone in every place, sheet and slide stay still); 6 nothing changed
workspace-switcher: 1-5; 6 nothing changed
browser-tabs: 1-5 (closed in every place); A in row 3; 6 nothing changed
gantt-chart: 1-5 (a bar dragged in every place, refused too); 6 nothing changed
flip-clock: 1, 2, 3, 5; no callbacks (4); 6 nothing changed
sign-in-buttons: 1-5 (promise kept and failed); 6 nothing changed
## B map: in a narrow card (160 to 240 px) the pane of a place tears its name ("Internatio/nal", at 160 px a letter a line, 27 lines), for the empty column under the zoom buttons is kept free
glass-map.tsx:1314 + `@container`; :1322 + `@max-[15rem]:z-1 @max-[15rem]:col-end-3`. patches.cjs, m.cjs Narrow (7 and 4 lines -> 3), low.cjs; map's standing test ALL PASS.
## B language-switcher: as a block in a narrow place the button goes past its edge (160 px: "Bahasa Indonesia" sm 183, md 200, lg 216), where User Menu and Workspace Switcher are cut with dots
glass-language-switcher.tsx:198 and :203 + `max-w-full`. patches.cjs, m.cjs Lang.
Seen, left: map 960 px wide, chosen place at the right: it goes up as if the card were over it, and the one furthest north leaves the map (fits without regard to the card, round 28).
language-switcher: 1-5; B in row 2; 6 nothing changed
masonry-grid: 1-3, 5; no callbacks (4); 6 whole (search with the pointer on it; print by reading)
map: 1-5; B in row 2; 6 whole (stick and taxi followed)
calculator: 1-5; 6 whole (after a note, in a popover, beside a field in a dialog: the keys go to it)
share-sheet: 1-5 (four sides, 320 px, one sheet for a list, promise); 6 nothing changed
