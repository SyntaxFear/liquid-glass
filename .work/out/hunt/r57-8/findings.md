# Round 57, hunter 8
A1? dom-snapshot.ts drawSvg, 'stroke-dashoffset' in LINES (round 56): a line that draws itself in by @keyframes under glass is frozen at the first picture = not there, for good. `./run.sh draw` 6 FAIL; PATCH=patches.cjs passes?; live passes?
CONFIRMED A1: live passes (draw.cjs on live ALL PASS), main 8 FAIL, patches.cjs ALL PASS; round 56's svg cases the same with it. Repair: 'stroke-dashoffset' from LINES to SHAPES, and the dash of what is animated stays as written. Pictures pic/phone.png (tab bar, line that draws in as it scrolls into sight). Kit's own ticks (data-glass-draw) too.
A2 virtual-keyboard: `target` names a field and the keyboard is in a Sheet/Dialog that opens over it: nothing is written (live writes "ab"). `inert` in `takes` (round 56). `ONLY=K ./run.sh small`.
B virtual-keyboard: a button "Keyboard" in a Floating Window (role=dialog, not modal): the keyboard on the page has no field. Same repair.
B notification-center: items sorted unread first; one of them marked read by its menu while the pointer is on it: the group springs from 3 rows to 13 (to where that one went). Live 3. `ONLY=N ./run.sh small`.
Combobox: reset, late options, emptied, by letters, name from outside: right.
B dom-snapshot drawSvg key: parts that a class further up shows/hides/turns without a transition (menu lines to a cross, plus/minus in one svg: group-data-on:hidden / :rotate) stay as first drawn. Old (live too). `./run.sh more; python3 cmp.py m1 m2` -> swap, turnpart, swapop. p2.cjs passes; cost the same (2.67/2.64 ms for 67).
B same: room written inline (style padding/border on the svg) is taken twice. p2.cjs.
App tailor.tsx: mouse, touch: nothing (fails are my page's own rejected promise).
App kin.tsx: mouse, touch: nothing.
App quiz.tsx: mouse, touch, keys: nothing.
Seen, left: a Dialog opened from a Context Menu that lies round a list (trigger without tabIndex): after Escape the focus is on the control after the area (`./run.sh ctx`, live the same; near round 47's "trigger that takes no focus"). No small repair tried.
App kin.tsx by keys (kinkeys.cjs): the same, else nothing. Real glass pic/g.png, dev console of all three: clean.
