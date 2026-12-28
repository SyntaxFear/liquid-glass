# Booking Slots, judge-4, second time: 100, no A. Passed (commit 15c58d39).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

First time (dd3d8e6f): 92, one A.

## The old faults, tried again
- A, a month that is fetched: gone. Emptied, swapped and added to, by the keys, once and twice quickly: the month stays, the focus stays on Next, each month is asked for once (11, 12, 1).
- B, the height on a phone: the pane goes to it in steps, not in one jump.
- B, a lone time with a label: it has the whole row, on one line.
- B, while a month is on its way: places stand for its times, and its days are dim and not struck through.

## Looked at afresh
The change since the first time, read whole. check, consistent, its own scenes (ALL PASS); the pictures of both demos were looked at one commit earlier (5af037fc). The ring at the foot of the last row, at the side and beside the edge of the pane is whole; required in a Field; loading and empty; another day by a tap; 390 px.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
