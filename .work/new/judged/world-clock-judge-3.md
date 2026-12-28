# World Clock, judge-3: 95. One fault (A) before it passes.
Judged at `74463a89` (`new100/w2-time`). A: 1. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 11 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 14 of 15 |
| the demos and the page | 5 of 5 |

## Must be changed (A)
1. **With `onRemove`, in a list narrower than about 320 px, the three dots fall alone onto a line of their own under the name** (sizes 4). At 280 and 300 px every row is then 88 px and not 56; at 312 px, and in a Dialog at 390 px, only the rows with a time of five signs: "10:05 AM" is 88 px beside "5:05 AM" with 56. So the list also changes its height as the hours go by (moving 1). Only where there is a mouse; with a finger the dots are out of sight.
   Where: `glass-item.tsx:560`. A row with `actions` keeps 7rem for its words, and Item's own remark says that with the dots it is 3.5, "or they would go down alone", but only `meta` has that. To: `actions ? (swipes ? 'min-w-[min(100%,3.5rem)]' : 'min-w-[min(100%,7rem)]') : …`. Tried in the page: the dots stay at the end at 280, 300 and 312 px, the rows are 56 px, or 74 where the line of the day takes two. It is shared, so ask the lead, and look at Item's own demos after it.
   Case: 280 to 384 px, every hour of a day: the dots are level with the time in every row.

## Small (B)
2. On a right-to-left page with English words the line of the day reads "+8h ,Friday"; a plain Item with the same words reads "Friday, +8h". The `dir="ltr"` inside it cuts the text in two. Put `dir="auto"` on the `aria-hidden` span around both. Not counted: with Arabic words it is right.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS. `tsc` by itself was not run.
- Of my own: beside a plain Item list, the three sizes, light, dark, right to left, forced colours; long German and Arabic names with seconds at 320 px; in a Dialog; the slider of the second demo by the keys; the swipe with a finger; the seconds for 4 s (neither the time nor the list changes its size); the clock put on by a day; a moment beyond all dates; Lord Howe, Chatham, St John's, Kathmandu, `Etc/GMT+5`, `+05:30`, a zone in small letters.

## Not seen
Safari, Firefox, a real phone, a screen reader, a machine that really slept.
