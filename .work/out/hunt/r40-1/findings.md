# Round 40, hunter 1
## A1 Dock: `max-w-md` is wider than a phone
Who: a developer who gives the dock a most (`fixed inset-x-0 bottom-4 mx-auto max-w-md`, the page's own usage has `max-w-[calc(100%-2rem)]`) with more icons than a phone has room for (9 at 390 px).
What: it is 448 px in a window of 390: the page gets 90 px wider, or, `fixed`, the last icons are past the edge and cannot be reached. Without the class it is 326 and scrolls.
Why: noWider takes `max-w-full` away for yours, and `w-fit` is never less than the icons. glass-dock.tsx:310, patches.cjs 1 and 2. Script dock.cjs (6 FAIL in main, all PASS with it; ENDS=1: ends, keys, 0/1/9 icons pass).
## B1 Bento Grid: a tile that is `hidden lg:flex` leaves a hole
Two columns (a board of 420 to 640 px): `fit` counts the tile that is not seen, and what is beside it stays empty and the last tile stretches under the hole. glass-bento-grid.tsx (useLayout of GlassBentoGrid): `!tile.hidden` → `getComputedStyle(tile).display !== 'none'`, and measured again on `resize`. patches.cjs 3 and 4. Script ends.cjs, ONLY=BentoHidden (2 FAIL in main, PASS with it).
No A or B: funnel-chart, onboarding-checklist, product-card, equalizer, download-button, confetti, stopwatch, shortcut-recorder (ends.cjs; cls.cjs = 24 classes in 5 places at 3 widths; glass.cjs = pictures).
## B2 Map (and others): `absolute inset-0`, `absolute top-4 right-4`, `fixed …` in className does nothing right
Who: a developer who lays a map under the whole of a page. The part's own `relative` stands after `absolute` in Tailwind's sheet and wins: the map stays in the flow, 320 px high, and `top-4 right-4` push it 16 px off its place. Seen at once and `absolute!` or a box around it helps: so a B. The same word in pdf-viewer, magnifier, product-card, funnel-chart (chart family), input-group (shortcut-recorder), soft-button, and in about 50 files (GlassPanel, Avatar, Skeleton, Sidebar and Radial Menu ask for it already).
Repair: `relative` → `[:where(&)]:relative` on the root, and in Map and PDF Viewer no height of their own with `inset-0`. patches-pos.cjs, tried on six. Script pos.cjs (18 FAIL in main; with it only GlassInput's two are left, which has a `relative` of its own).
No A or B: tree-table, magnifier, pdf-viewer (big.cjs ONLY=Map,Tree,Pdf,Mag; its three "FAIL" of Mag are the test's own way of writing numbers; rest.cjs).
