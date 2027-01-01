# r56-7
Apps: desk.tsx (a translator's desk). Run: [PHONE=1] [GL=1] [DARK=1] [PROD=0] run.sh <tsx> <cjs>; d* = desk.
## B1 pdf-viewer: two chapters one after another (two quick arrow keys in the list of the docs' own third example) and the sheet stands 30 to 190 px too far: its heading is cut or gone
glass-pdf-viewer.tsx goTo (line 750, 759): a jump (`instant`, more than 2.5 heights away) in the middle of a smooth way; Chromium adds what the smooth one still went on, and nobody looks again, for `landing` is not set. patches.cjs 1, 2. hold.cjs on desk.tsx: 5 fail now (every pace from 33 to 160 ms), 0 with it; next.cjs (try.cjs, the docs' demo): 1 fails at 80 ms.
- dock: desk (tools over the page at 1280 and 390: news that go as they are read, one that takes a second to start, one off after handing in, keys, StrictMode, glass dark): right.
- lyrics: desk (what a keeper says, its English written under each line, a line chosen in a list, heard on while another tab is open), ly (a hut's songs: words that come late, another song while it plays, the same song large in a sheet, mouse, finger, keys): right.
- onboarding-checklist: bees (before the first frost: done by a dialog that is refused first, by a button that takes a second, by hand and back, dismissed and undone; mouse, finger, keys, StrictMode): right.
- battery: desk (a recorder that runs empty in the page's head, red, then charged), bees (three scales: one low, one charged while one looks, one without a reading that gets one), ly (large, 0 to 1, used up): right.
- pdf-viewer: desk (beside its chapters, a contract that cannot be fetched, a dictionary in a sheet, search and zoom by keys), car (three papers in one reader: one with a password, wrong then right, one missing, a download in its bar, opened from a story; mouse, finger): B1, the rest right. Seen, left: after a password the first sheet stands at the edge, without its 16 px.
- comment-thread: desk, bees (notes in a sheet, undone), car (older ones asked for, long ones cut, one level), board (others write while one answers, sorted by likes, the answered one taken away, edited while news come): right.
- follow-button: bees (in a story's foot and in a list, the same person twice), desk and car (one that is refused, icon only), board (a list that puts the joined first, one that is full): right with mouse, finger, keys.
- candlestick-chart: bees (by day and by week, asked late, a line of one's own), car (a month by buttons and by hand), board (a last candle that ticks and new ones behind it while one reads): right.
- bento-grid: board: tiles added, taken away, put in another order while data goes on; 390, 600, 1100 px, right to left, real glass light
- sankey-chart: bees and board: data that goes on under the mouse, flows of 0, keys, finger, right to left, real glass
- heatmap: bees and board: late and changing data, mouse, keys, finger, right to left, real glass
- analog-clock: in the apps as a small clock in a tile: running, light and dark, right to left, real glass
- story-viewer: bees (the person being watched taken away by the page, follow in the foot, answered by text), car (opened from a button, writing in it), board (only shown in a tile, not opened): mouse, finger, keys, StrictMode. Not tried here: pictures that come late or fail, a story added while it is watched.
No A. B1 with patches.cjs: the kit's own PDF test passes whole too (138 checks, in 14 parts by kit.sh; it needs a folder kit/ with a copy of .work/new/pdf-viewer.tsx).
Seen, left: see the report. Not tried: Firefox, Safari, a real phone, a screen reader, sound.
