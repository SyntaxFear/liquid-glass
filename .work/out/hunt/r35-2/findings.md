# r35-2
(patches.cjs, b.tsx/b.cjs: 9 fail in main, all pass with it)
B1 code-editor title={false}: an empty bar, and the text area has no name. glass-code-editor.tsx `named`.
B2 drawing-canvas children={''} (`{url && <img/>}` with url ''): the sheet is 0 px high. glass-drawing-canvas.tsx `over`.
B3 leaderboard, playlist, shopping-cart (every GlassItem) in a `text-center` section: the second line, and the name of a row that is only read, are centred, the name of a pressed one is not. glass-item.tsx:581 `text-start`.
B4 leaderboard: a link in `description` of a row with `href`/`onSelect` lies under the row's press: a click goes to the row's page (on a step of the podium the same link works). glass-item.tsx:584 `[&_a]:relative`.
coupon, xy-pad, code-editor (row 1 to 4: ssr.cjs, kit.cjs/lay.cjs, slots.cjs, edge.cjs): nothing else.
B5 heatmap (GlassHeatmapDays): the server's page keeps the wrong height: `100cqw` in the room's own style is the window's (or that of a container around), not the room's. A year in half a page at 1280 px: 178 px, then 129 with the script: what is under it jumps 49 px. glass-heatmap.tsx:413; heat.cjs (fails, with patches.cjs passes).
Seen, left: heatmap in an `uppercase` or widely spaced parent cuts "MON" (it measures the word as written).
B6 leaderboard: on a step of the podium that is a link or a button, a press on the score or on the line under the name does nothing: `opacity-70` lays them over the name's spread press. glass-leaderboard.tsx, the description and the score of `step`. b.cjs.
shopping-cart, map, gradient-picker, icon-picker, playlist, scroll-progress, spotlight-card: two.cjs (corners, gaps, mouse and finger, hidden first): nothing of their own.
