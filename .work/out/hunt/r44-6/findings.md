# Round 44, hunter 6
## A1 card-stack: a quick flick of the finger comes back where frames are slow
Who: a visitor on a cheap phone (25 to 30 frames a second) flicks the top card away. The first move past the slop only set the drag's beginning anew (`held.x = event.clientX`) and was itself not counted; and `letGo` reads the place the last frame wrote, not the one the finger is at. Where a frame takes 30 ms and more the browser hands on a flick as two or three moves: most of the way is thrown away, the card goes back.
a.cjs (ONLY=finger): 140 px in 80 ms: frames of 30 ms 4 of 8 go, of 45 ms 0 of 8; 110 px in 100 ms at 45 ms 2 of 8. With patches.cjs 72 of 72. Floating Window, Map, Marquee and Lightbox take only the slop off, as the repair does.
(A mouse is not measured: moves that the test does not wait for reach the page after the button is up.)
The same line in glass-item.tsx:348 (its swipe, so Notification Center): repaired in the same patch.
glass-item: c.cjs (ONLY=swipe), a row of Notification Center drawn aside 120 px in 80 ms: frames of 40 ms 2 of 5 open, at the machine's own 4 of 5; with patches.cjs 5 of 5 twice.
## B1 tree-table: with `expanded` or `selected` kept by the page and answered a frame or more later, a second press before the answer repeats the first
Space, Space on a row with a transition or useDeferredValue behind it: ticked, told twice, and stays ticked (`toggle` and `tick` look at what is drawn, though what was asked for is at hand). d.cjs (ONLY=twice).
