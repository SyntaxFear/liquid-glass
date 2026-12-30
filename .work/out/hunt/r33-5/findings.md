# Hunt 33, list 5 (numbers a component; scripts: rig.cjs, gl.cjs, heap.cjs, mid.cjs, two.cjs, back.cjs, a.cjs)
Note: with the instruments of lib5.cjs and real glass, detached nodes grow by ~110 a mounting: that is the instruments' own (heap.cjs, without them: constant, 33 nodes, 191 listeners).
- story-viewer: 1 rests (shut 0 frames; open: the line's own animation; a parent drawing 10 times a second restarts nothing: 4 stories, 4 onSeen, shut after 6.5 s in both). 2 as it came. 3 hold, drag, opening, closing, people gone: free. 4, 5 right. 6 not changed. None.
- xy-pad: 1 rests (0 frames after its spring). 2 as it came. 3 drag: gone, off (commits once), left. In a popover: a drag that ends outside, Escape in a drag, then the popover. 4, 5 right. 6 not changed. None.
- booking-slots: 1 rests. 2 as it came. 3 turning a month: gone, off, left. 4, 5 right. 6 (the month past the last time) whole: other times, none, min and max given, max made earlier. None.
- gradient-picker (button and panel): 1 rests (open: UI SDK's own look twice a second). 2 as it came. 3 a drop, the field, opening: gone, off, left; off while open the pane stays, dimmed. 4 one open at a time. 5 also with `open` held by the page. 6 not changed. None.
- time-zone-picker: 1 rests, list open too. 2 as it came. 3 typing: gone, off and on again (its zone is back), left. 4 one list at a time. 5 right. 6 not changed. None.
- card-input: 1 rests. 2 as it came. 3 off in the middle of the number and on again: goes on and is sent whole. 4, 5 right. 6 not changed. None.
- radar-chart: 1 rests. 2 as it came. 3 read while it goes, while its rows and series change, empty (told null). 4, 5 right. 6 not changed. None.
- workspace-switcher: 1 rests. 2 as it came. 3 its promise: gone, off, the one asked for gone from the list, called off. 4, 5 right. 6 not changed. None.
- calculator: 1 rests. 2 as it came. 3 a held Delete stops as it goes off, no key stays down; its result shuts the popover it is in, focus back on the button. 4 keys go to the one with the focus. 5 right. 6 not changed. None.
- number-keypad: 1 rests. 2 as it came. 3 off under a finger: no key stays down; gone from inside onComplete: no error; wrong PIN: focus back. 4, 5 right. 6 not changed. None.
- product-card: 1 rests. 2 as it came. 3 asked: gone, off, left; a refusal goes to the console. 4, 5 right. In a route kept while hidden: B2. 6 not changed. B: 1.
- cascader: 1 rests, open too. 2 as it came. 3 loading a branch: gone, off, left. 4 one list at a time. 5 right. 6 a parent drawing 10 times a second loads a branch once, keeps the way named. None.
- pricing-table: 1 rests. 2 as it came. 3 asked: gone, off, left. 4 periods of two tables apart. 5 back from the payment's own page out of the browser's cache: B1. 6 not changed. B: 1.
- wheel-picker: 1 rests after its intro (about 2.5 s). 2 as it came. 3 a drag and a run-out: gone, off, left. 4, 5 right. 6 drag, wheel and keys the same under a parent drawing 10 times a second. None.
- country-picker: 1 rests, list open too. 2 as it came. 3 typing: gone, off and on again, left. 4 one list at a time. 5 right. 6 not changed. None.
B1 glass-pricing-table.tsx:209 no pageshow; c.cjs, pay.cjs. B2 glass-ask-button.tsx:111 said is not reset; d.cjs. B3 glass-workspace-switcher.tsx:177 no pageshow; d.cjs (found after its progress line was written with B=0). Repairs: patches.cjs.
