# Hunter 5, round 53
B1. activity-feed: `hold` under a heading (`<h2>` + feed, a tile, a panel; 16 to 24 px apart) on a phone: the "1 new" button lies on the heading's lower half (292-324 over 279-300). glass-activity-feed.tsx:276, 278. Repair in patches.cjs: with days, the button stands on the day's line. b.cjs.
B2. browser-tabs: a tab closed by its cross (mouse, finger) while the focus is in its panel (one has just written there): the focus is on the page's body. glass-browser-tabs.tsx, `follow.current =` in close(). patches.cjs, b.cjs.
B3. gradient-picker: on a phone (16 px letters) the ° of a three-digit angle is cut by the button beside it (35 of 37 px). glass-gradient-picker.tsx:575 `ps-3! pe-2!` -> `ps-2.5! pe-1.5!`. b.cjs.

No A.
## Covered
wed (wedding planner), sea (a submarine's desk, + Door), jobs (job portal, who hires), idle (locks itself with something open); glass = pictures in real glass; last = development, StrictMode, left in the middle, rtl/de; b = B1 to B3.
Run: `./run.sh build <app>` once (3 s, kept in .built/), then `MODE=m|k|t PART=a|b|c|d ./run.sh <app>`; `TEST=glass APP=wed ./run.sh wed`; `DEV=1` for development; B: `./run.sh build b; ./run.sh b`, and both again with `PATCH=$PWD/patches.cjs`.
"page error: no" in wed is the coupon's own refused promise (by design). "stick held as it locks" fails in idle: round 47's joystick held as a question comes.
