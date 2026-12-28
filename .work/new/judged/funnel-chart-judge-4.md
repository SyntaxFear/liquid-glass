# Funnel Chart, judge-4, first time: 98, no A. Passed (commit a1c9c3c0).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 4 of 5 (B2) |

## B
1. With three steps the pane of the middle one stands about 45 px over the top of the chart, on whatever is there; with the chart at the top of a page its name is cut off by the window (320 px, two lines of name). The handoff says "a few px". Repair in `beside` of `glass-chart.tsx`, the `lying` part: under the row does not fit and over it does not either: take under, where a page can be scrolled to. From `under + h > room.height ? over : under` to `under + h > room.height && over >= 0 ? over : under`. (Chart's bars lying down have the same, so look at its scenes too.)
2. `glass-funnel-chart-weeks.tsx:22` says "every bar goes over into its new width, and its numbers with it". The numbers beside the bars change at once; only the one on the pane rolls. From that to "every bar goes over into its new width".

## Tried
check, consistent, its own scenes (ALL PASS), both demos in light, dark, phone and no WebGL. Mine:
- On a Panel over a Bar Chart that lies down, light and dark: names, corners, colour and type are the same.
- One step; a later one that is larger; a gap, none and hardly any; none first; all none; 40 steps in 200 px; one left and none left while it is read (the glass goes, `onActiveChange` says null).
- 128, 192, 288 and 320 px wide; money in millions; long German and Arabic names; right to left; inside a flex row. The page never goes sideways.
- Keys: down, past the end, Home, End. New values while a step is read: the bar, the piece and the lens go together in every frame sampled.
- Finger: a tap reads and stays, a swipe scrolls, a rested one goes through all the steps.
- Reduced motion without WebGL2: at once.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
