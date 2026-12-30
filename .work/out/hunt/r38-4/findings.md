# Round 38, hunter 4
## B1 Dock: the page turns to right to left while the icons are grown
Who: a page whose language is switched from the dock itself (an item "العربية", pressed with the mouse or by Enter). The places of the icons are those from before the turn: they lie on top of each other and the glass stands beside them, until the pointer leaves. Picture dock-rtl.png.
glass-dock.tsx (useMagnify), patches.cjs 1. Script: six.cjs (K=rtl), fails in main, passes with the patch.
## All glass of the kit (design of the original's engine), no component's own
A pane pushed down by something above it that appears (a notice, a line of an error) over a ground that is not even keeps the picture from its old place until something wakes it (hover, resize). shift.tsx / shift.cjs.
## B2 PDF Viewer: another height, and the bar shows the old place of the sheet
Who: a reader whose height changes while its width stays (a split pane, a notice in an app of one screen, `h-*` by state). The bar moves with the foot, its glass goes on showing (and mirroring) the lines it lay over before, until it is scrolled or touched. glass-pdf-viewer.tsx, the ResizeObserver tells the glass only of another width. patches.cjs 2; pdf.cjs fails in main (2890 px other, both ways), passes with it (0).
