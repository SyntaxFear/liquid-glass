# Booking Slots, judge-3: 90. Not passed.
Judged at `dd3d8e6f` (`new100/w2-time`). A: 2. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 7 of 10 |
| opening, closing, moving; reduced motion | 12 of 15 |
| the demos and the page | 4 of 5 |

## Must be changed (A)
1. **Fetching month by month, as the page says to, shows nothing of it** (moving 1, page 1). Times of October there; press Next; the user sets `loading` and adds November's 400 ms later. Until then every day of November is struck through, which here means "no free time", and the times beside it are still those of October 19. No skeleton, only `aria-busy`: `glass-booking-slots.tsx:363` asks `day ? … : loading`.
   To: remember the month that is shown (`onMonthChange`), and while `loading` and no slot begins with it, (a) the places stand in the list, and (b) its days are not struck through but only dim, or a skeleton. The `loading` line of the page then says so.
   Case: Next with `loading`: 8 places, no day struck through; then the times.
2. **With `slots` that are only those of the month shown, Next throws the month back and loses the focus** (focus 3, moving 2). Next, `slots` empty, `loading`: the title goes from October to October (the month is made anew, `:288` `key={day ? 'day' : 'none'}` with `defaultMonth` of no day), then to November when they come; the focus is on `body` both times, so a second Next with the keys is not possible. The same whenever `loading` ends after somebody has turned the first, empty calendar.
   To: no `key`; hold the month here and give it as `month` with `onMonthChange` (Calendar takes it), set to the day's month when there is a first day or the day changes from outside.
   Case: Next with the keys, `slots` emptied and filled: the title is November at every moment and Next has the focus.

## Small (B)
3. The times that do not fit are cut hard through the middle of a pill, 8 px over the edge of the pane, at rest and in the hero itself, and the bar lies on the pills of the right column (sizes 1). `:327` and the `GlassScrollBar` after it: a `GlassScrollArea`, with its fade, and room for the bar.
4. On a phone a `label` wraps ("7:00 · 6 / places left") beside an empty half of the row (sizes 1). `:338`: `repeat(auto-fill,minmax(min(100%,9rem),1fr))` to `auto-fit`, so that one alone has the row.
5. Turned off, the day over the times and "Morning" keep their full strength, while the month's title and the times are at 40% (greys 1). `:308`: add `${off ? 'opacity-40' : ''}`, and the same on the part's name (`opacity-40` in place of `opacity-60`).

## Run
- The builder's own: CHECK PASS, CONSISTENT; shoot, edges, scenes ALL PASS. `tsc` and `hooks` were not run again.
- Of my own: both ways to fetch, above, without WebGL2; three quick presses with a parent 80 ms late (told three times, the last one held and sent); a press on a time and at once on another day (it stays on the other day); turned off with the focus in it; 12, 3 and no times; on a GlassPanel, light, dark, with the browser's own message; 390 px on the page, in a Dialog and in a Sheet (the page no wider); no times at all.

## Not seen
Safari, Firefox, a real phone, a screen reader. The exact place of the bar at rest on a Mac.
