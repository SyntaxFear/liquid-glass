# r38-8
## A? counter (every rolling number: RangeSlider's value, Number Ticker, Stat, Cart, World Clock, charts' centre, Battery …) with round 37's `dir` watchers
glass-counter.tsx:140 writes `root.dir` on every change of the number, also when it is the same; engine.ts:4130 now watches `dir` in the whole page and has EVERY glass on it pictured and drawn anew (themeTurned -> invalidateAll, and once more 120 ms later); every chart, Choice Card, Compare Slider measures too.
cost.cjs: 12 cards + 12 buttons, five changes of a number: 480 pictures, 371 draws (0 in rest before). With the repair 0. RangeSlider dragged ten steps 779/913, with it 228/492.
Repair: patches.cjs 1, 2.
Phone's processor (CDP throttle 4x, drawing itself left out), RangeSlider dragged 25 steps, phone.cjs: main 35 and 56 long tasks, longest 287 and 599 ms; with the repair 7, longest 136 ms (second run below in phone-with2.log).
Moves (moves.cjs, glass): 12 charts emptied, turned, narrower, midway: all like freshly loaded. Hotspot: 4 sides, 6 points, page/scaled/card, both ways, phone: right. Navbar fold.cjs: 8 bars at 28 widths both ways: whole.
## B1 tabs, pagination, navbar (glass-lens.tsx) in a box drawn smaller or larger (scale, zoom), real glass
Since round 37 the right option is chosen again, but the lens itself is not drawn there: at .75 it lies between Week and Month and reads "M…", at 1.25 it covers half of Month and stands too low. It is measured in px of the screen and written in those of its box.
patches-lens.cjs (9 lines); lens.cjs (choice right with and without; pic-lens-*.png shows the place).
## Seen, left
At scale .75 the left end of Navbar's pill is grey-white for some 30 px (its picture of the page is taken in px of the screen, SLACK).
Names (NAMES=1 lens.cjs): Popover, Menu, Dropdown Menu with aria-label, with a title inside, without: right. One wheel in a field: "Size".
