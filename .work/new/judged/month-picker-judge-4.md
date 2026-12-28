# Month Picker, judge-4, second time: 98 (commit 140a651d). Passed, no A open.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 |
| opening, closing, motion | 14 of 15 |
| demos | 5 of 5 |

The old faults are gone. `disabled`, `readOnly` and a Field turned off, each while the months are open: it shuts, tells `onOpenChange(false)` once and never a value, stays shut when it is on again, and opens at the next press. A letter steps over months that are off. The demo starts with a month.

Looked at afresh: the diff, its checks, its own scenes (all pass), the picture of the demo.

The points left off are no repair to make, only what follows from the way it is built: with its `value` changed from outside while it is open the page stays where it was (Date Picker's does too), and turned off while it is open the focus goes to the page.

First time (763bd010): 92, one A: turned off or read-only while open, it still changed its value.

Not seen: Safari, Firefox, a real phone, a screen reader.
