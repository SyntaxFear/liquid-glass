# Hunter 5, round 52
B1. flow-diagram: `orientation="horizontal"` in a narrow place (phone), `active` given by the page (where a parcel or a pupil is, or a button beside it): the step and its lens are out of sight to the side, at the start and at every change; the drawing goes along only with the arrow keys. glass-flow-diagram.tsx:449 and :453. Repair in patches.cjs (two lines), flow.cjs: 4 FAILED now, ALL PASS with it (ltr, rtl; a tap leaves the drawing where it is).
B2. month-picker: two side by side on a phone (`grid grid-cols-2`, 142 to 157 px each at 360 and 390) say "October 20…" and "September…": the year is not seen, and From and To of two years look alike. (GlassFieldRow stacks them there and is right; `w-40` on a desktop cuts "December 2026" too.) glass-month-picker.tsx:297-298. Repair in patches.cjs: the short month ("Sep 2026") where the words have less than 8em. mon.cjs: 4 FAILED now, ALL PASS with it.

## Covered
Apps: parcel (+pg in glass), paper, school, grain; g/g2 glass pictures; last = development + StrictMode, leaving in the middle, rtl/de.
Run: `cd .work/out/hunt/r52-5; [PROD=1] MODE=m|k|t [PART=a|b|c] ./run.sh parcel|paper|school|grain`; `./run.sh flow mon` shows B1, B2; add `PATCH=$PWD/patches.cjs` for the repairs; `ONLY_LAST=1 ./run.sh last grain school`.
"FAIL page error: no" in school is the page's own refused promise, passed on by design. "FAIL Escape: nothing sold" in last is the test's: errorLabel is always in the button, unseen; nothing is sold or announced.
Seen, left: masonry keeps an emptied column while the pointer lies on the grid (by design).
