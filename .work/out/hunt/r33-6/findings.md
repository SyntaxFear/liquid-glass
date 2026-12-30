# r33-6. Numbers: rest.cjs (at rest, churn, out of sight, 25 comings and goings; GL=1 with glass), mid.cjs (taken away, off, blur), two.cjs (two, nested, hidden and back)
B candlestick-chart (and every chart with `active`; useReading in glass-chart.tsx:483, :541): the docs say "Give two charts the same one and they are read together". A click in one puts the reading away in both (the other one's "press elsewhere"), and on a phone a tap in the other chart shows nothing (its blur too), every time one changes charts. two.cjs ONLY=coupled; patches.cjs
Numbers of 2.5 s (mutations / frames / work of the page), alone; with a parent drawing anew ten times a second; after 25 comings and goings. Same without and with glass unless said.
leaderboard 0/0/0 ms; 0/0/~340; nothing left
org-chart 0/0/0; 300 to 430 mutations, 51 frames with glass, ~480 ms (`born` and the lens's `follow` are new on every draw: the lines are written again); nothing left
storage-meter 0/0/0; 0/26 frames (one drawing a render)/~370; nothing left
weather-card 0/0/0; 0/0/~400; nothing left
hold-button 0/0/0; 0/0/120; nothing left
candlestick-chart 0/0/0; 0/0/155; nothing left
funnel-chart 0/0/0; 0/0/110; nothing left
masonry-grid 0/0/0; 0/0/135; nothing left
share-sheet 0/0/0, open 0/0 once settled; 0/0/100; nothing left
like-button 0/0/2; 0/0/190; nothing left
call-controls one text and one timer a second/0/50; the same/0/420; nothing left
tilt-card 0/0/0; 0/0/75; nothing left
notification-center 0/0/0, open 0/0 once settled; 0/0/520; nothing left
month-picker 0/0/0, open 0/0 once settled (10 s here, without a graphics card); 150 (React writes the two inputs again, as with any)/0/130; nothing left
Seen, left: notification-center keeps what was cleared folded (0 px, inert) for as long as its parent draws more often than every 250 ms.
