# Booking Slots, judge-3: 97. One fault (A) before it passes.
Judged afresh at `5af037fc` (`new100/w2-time`); 90 at `dd3d8e6f`. A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 8 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## The five of before
1. Fetching month by month: 8 places at once, no day struck through, then the times; also a month that has none. Repaired.
2. `slots` of only the month shown: the title is the new month at every moment and Next keeps the focus, three months on and one back. Repaired.
3. A GlassScrollArea with its fade, and the bar beside the pills. Repaired.
4. A `label` alone has the row. Repaired.
5. Off: the day and "Morning" are dim. Repaired.

## Must be changed (A), and new with this repair
1. **The ring of the focus is cut off at the foot of the last row of times**: End in the hero, and any last row on a phone's width with the keys (pictures at 700 and 390 px, two densities). `glass-booking-slots.tsx:305`: `overflow-y-clip [overflow-clip-margin:0.5rem]`: Chromium gives no margin where only one axis is clipped, so the box cuts at 0 px. To: `overflow-clip [overflow-clip-margin:0.5rem]`. Tried in the page: the ring is whole.
   Case: End, then no ancestor that clips ends less than 4 px under the option, unless both its axes are clipped with a margin.

## Small (B)
2. A day whose times scroll makes the pane 358 px high, every other one 354 px, so it moves by 4 px from day to day. `:339`: `max-h-[18.5rem]` to `max-h-[18.25rem]`.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own: both ways to fetch, by the keys, with a month that has no times; the first load; a day of the next month, then a time chosen from outside (it turns back to it); fetched anew with the times there (they stay); emptied with the focus on a time and filled again (the focus is on the same time); beside Calendar, light, dark, off, right to left, forced colours; in a Sheet and a Dialog at 390 px.

## Not seen
Safari, Firefox, a real phone, a screen reader.
