# Hunter 4, round 34
Tools: `run.sh <name> [example slugs]`, `ONLY=<part>`; examples of the pages copied by `extract.cjs` into `ex-<slug>-<n>.tsx` (all 14 pages: type-check clean but for names a usage snippet leaves out on purpose).
## B1 treemap (also funnel-chart, gantt-chart, whatever is read downwards; glass-chart.tsx, `useReading`): Page Down goes back and Page Up goes on, while the down arrow goes on. At the first tile Page Down does nothing. The page: "the arrow keys go from the largest tile to the smallest …; Page Up and Page Down go by a tenth". a.cjs "a tenth", patches.cjs 1.
treemap: every sentence and row gone through (about 35 promises); not tried: print, forced colours. Failed: B1.
## B2 gantt-chart: with glass (WebGL2) the red line of today is gone where the lens lies: whoever points at a task that is under way sees it cut through for 34 px, while grey lines, arrows and bar are all seen through it. The page: "Clear glass lies over the bar you read". glass-gantt-chart.tsx:745, its box is `w-0`, and the glass's picture of the page passes over a box without a width; `w-px` repairs it. red.cjs (red.png), patches.cjs 2.
gantt-chart: every sentence and row gone through (about 45 promises); failed: B2 (and B1).
tree-table: every sentence and row (about 45), none failed.
map: every sentence and row (about 60; m.cjs), none failed. Round 33's repair: read, and the view kept through goTo/fit/value.
language-switcher: every sentence and row (about 40; b.cjs), none failed.
flip-clock: every sentence and row (about 30; b.cjs, ssr.cjs), none failed.
download-button: every sentence and row (about 50; b.cjs, nm.cjs), none failed; round 33's repair only read, not tried.
workspace-switcher: every sentence and row (about 45; b.cjs), none failed; round 33's repair (pageshow) read, not tried. Seen, left: in the sidebar example the row's logo says NS and the list's N.
country-picker: every sentence and row (about 50; b.cjs, ssr.cjs; surface, tempo and announcement by type only), none failed.
masonry-grid: every sentence and row (about 20; b.cjs, ssr.cjs without a script), none failed.
story-viewer: every sentence and row (about 45; c.cjs; films only by the standing test), none failed.
## B3 gradient-picker, GlassGradientPanel in a GlassField with a label: a screen reader hears the first colour as "Poster" (the Field's label) in place of "Color stop 1"; the second is "Color stop 2". UI SDK's Field takes the first button for its control. The button version already avoids it with data-slot=color-picker; the same on the panel (glass-gradient-picker.tsx:766) repairs it. After it a press on the label gives the focus to the angle, not to the first colour. gf.cjs, patches.cjs 3.
gradient-picker: every sentence and row (about 50; c.cjs, gf.cjs; surface, tempo and the screen's colour picker by type only), failed: B3.
dynamic-island: every sentence and row (about 35; c.cjs; surface and tempo by type only), none failed.
browser-tabs: every sentence and row (about 45; c.cjs; dragging, a finger and announce by the standing test), none failed.
