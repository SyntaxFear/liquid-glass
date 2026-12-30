# r35-3
Layouts (lay.cjs), server (ssr.cjs): all 14. Then each by its own.
viewer-360: ## B: turning by itself in a fieldset that is turned off it turns on, and its button is off, so nothing stops it (docs: "A disabled fieldset does the same"). patches.cjs #1, view.cjs (last check).
time-zone-picker: zlc.cjs ONLY=zone, sweep.cjs: pressed along its whole width by mouse and finger, form elsewhere and its reset, a link in empty, start as a word and null. No finding.
lyrics: zlc.cjs ONLY=lyr, lyr2.cjs: every line at its corners, mouse and finger; hidden first; bare on a Card; Page Down holds it 4 s and it comes back. No finding. Seen, left: flex-1 without min-h-0 in a column under 320 px spare.
card-input: zlc.cjs ONLY=card, sweep.cjs, ci.cjs: its whole face pressed at 390 and 800 px, form elsewhere, marks as picture and nothing, on a Flip Card, on a Panel. No finding.
treemap: ch.cjs, sh.cjs: each tile at its corners and middle by mouse and finger; empty as button, link, null, '', 0; hidden first and shown; uppercase, bold, mono; real glass light and dark. No finding.
word-cloud: ## A: under `uppercase`, `capitalize` or `tracking-wide` (on it, on its section or on the page) its words are cut: QUIET stands as "QU…", BREAKFAST as "BREAK…"
Who: a developer who writes the cloud in capitals (`<GlassWordCloud className="uppercase" …>`), or has it in a section in capitals or on a page with a letter spacing (`tracking-wide`, 0.025em, cuts five of nine words).
Why: glass-word-cloud.tsx widthsOf() measures the text as given, in the font alone; the span is as wide as that (maxWidth) and `truncate`.
Repair: patches.cjs #2-4. Script: cloud.cjs (10 of 12 fail, all pass with it).
gantt-chart: ga.cjs, ch.cjs, sh.cjs. ## B: on a phone (its place under 480 px) the server's page has it 36 px a row, and 50 once the script has run: what is under it jumps down by 14 px a task (56 px with four). patches.cjs #5, ga.cjs (2 fail, pass with it).
A bar taken at its corners, middle and 4 px past its end: right, once. In a column that scrolls, hidden first, uppercase: right.
tree-table: tt.cjs. ## B: an `empty` that is a button, a link or words with one in them (not a GlassEmptyState) stands in the table's round corner and is cut by it, with no room round it. patches.cjs #6, tt2.cjs.
Its names, boxes, chevrons at every edge, a link, a Switch, a button, a chip, 0 in its cells by mouse, finger and keys: right, once.
workspace-switcher: wt.cjs ONLY=work: five buttons and every row at their edges by mouse and finger, nodes in addLabel, heading, trigger, none at all. No finding.
browser-tabs: wt.cjs ONLY=tabs|rows, st.cjs, st2.cjs: the whole bar pressed in steps of 16 px at three heights by mouse, two by finger; icon as an avatar and an emoji. No finding. Seen, left: beside something taller in a flex row it is stretched, as the original's Tabs and Button Group are (80 px each).
org-chart: ofk.cjs ONLY=org, orgb.cjs, lay.cjs. ## B: a press on the empty room beside the plates (between two people, right of a short branch, 100 px from anybody) chooses the boss of that branch: UI SDK's tree item is as wide as the branch. patches.cjs #7-8; orgb.cjs.
Its plates and discs at every edge by mouse and finger, a button as empty, an emoji as icon: right.
- flip-card, number-keypad: nothing found (ofk.cjs, fl.cjs).
- activity-feed: nothing found (fd.cjs).
