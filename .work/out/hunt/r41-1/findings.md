# Round 41, hunter 1
## A1 margins and places behind a breakpoint: `lg:mx-8`, `md:mx-4`, `max-md:mx-4`, `md:fixed md:inset-x-4`
Who: a developer who gives a part its margin from a width on (`<GlassPageHeader className="lg:mx-8">`) or on the phone alone (`max-md:mx-4`).
What: the part is as wide as all of its place and starts 32 px in: it ends 32 px past the right edge and the page goes sideways (plain div: x32 r32; the part x32 r-32). `md:fixed md:inset-x-4`: 32 px past the window. Round 40 repaired `mx-4` and `fixed inset-x-4` alone, `aside` in glass-parts.tsx:153 does not see what stands behind a breakpoint.
Parts of my list: page-header, sankey-chart, browser-tabs, masonry-grid, viewer-360, shopping-cart (both variants), storage-meter on a phone; number-keypad in a grid; all others that use `across`, `fills`, `placed`, `noWider`.
And with it (B by itself) `-mx-4`, out to the edges: moved 16 px to the left and not wider, 32 px short at the right.
Repair: patches.cjs 1 (aside also takes `md:`, a minus, and a side behind a breakpoint). Script: parts.cjs with CLS=1, then an.cjs / cmp.cjs: in 5 places, 30 classes, 25 parts, 1280 and 390 px nothing else moves.
## A2 (the lead may call it a B) Call Controls: a control that is hidden on a phone leaves its name
Who: a developer who has no screen sharing on a phone: `<GlassCallControl kind="screen" className="max-sm:hidden" />`, `showLabels`.
What: the disc goes, "Share screen" stays in the row under nothing; without `showLabels` its place stays (a gap of 24 px and not 12). className lands on the button in the disc's span. Repair: patches.cjs 2 to 6 (its `hidden`, `sm:flex` go to the span round both as well). Script a.cjs (2 FAIL, PASS with it).
## B1 page-header: with `sticky={false}` a `top-*` of yours is lost
Who: a header laid over a picture, `<GlassPageHeader sticky={false} className="absolute inset-x-6 top-10">`. It stands at 16 px and not at 56: `top-*` is taken off the root for the bar, and there is no bar that stays. glass-page-header.tsx:187 (`const own`). patches.cjs 7. Script b.cjs, "a header with a place of its own".
