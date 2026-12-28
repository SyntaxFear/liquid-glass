# Browser Tabs, judge-8, second time: 96 at 6d9fa5d7, one A
First time: 94 at 088158a4, two A. Both are repaired. Lines in `glass-browser-tabs.tsx`.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 12 of 15 (A1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos | 4 of 5 (neither shows a pinned one without an icon, and so nobody saw it) |

## The two A of the first time
1. One is always seen while the row keeps the value: tried under StrictMode with tabs that come late, the seen one taken away from outside, all put in place of others, none, and the plus after none. Each time one is seen, and `onValueChange` hears of it once.
2. The wheel goes along the tabs, in both directions of text, as far as the end.

The B: the dot of a pinned one, the target of the cross, the tooltip under the keys are done.

## A
1. A pinned tab without an `icon` has its letter at the edge and not in the middle: the "M" of the first touches the round end of the bar, the "K" of the second the hairline, and an unsaved one's dot stands in the middle of the tab beside it. In all three sizes, light and dark. It was there the first time and I did not see it. 494: the span takes the whole width and writes from the left, so `justify-center` (405) has nothing to centre. `min-w-0 flex-1 truncate ltr:text-left rtl:text-right` → for a pinned one no `flex-1` and `text-center`. A case: the middle of the letter against the middle of its tab.

## B
None new.

## Ran
check, consistent, shoot (all demos), its scenes, edges: all pass. Own scenes: the above; pinned ones with letters in three sizes.
Not seen: Safari, Firefox, a phone, a screen reader.
