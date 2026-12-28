# Radar Chart, judge-4, second time: 100, no A. Passed (commit a1c9c3c0).

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

First time (374790be): 95, one A open.

## The old faults, tried again
- A1, a rested finger that goes round downwards: gone. From the right it reads Kitchen, Beds, Garden, Way there, Quiet with no `pointercancel`; from the top too. The Donut the same. A swipe after a tap, with the lens there, still scrolls (105 px), and a rested finger that goes down reads and scrolls nothing.
- B1, the arrow keys right to left: they go with the shape now, in the Donut too, and Home and End are right.
- B2, a torn word: gone at 120, 200 and 320 px. One that does not fit ends in "…".
- B3, the packages: the page says it.

## Looked at afresh
The change since the first time, read whole. check, consistent, its own scenes (ALL PASS), the basic demo in light, dark, phone and no WebGL. Three shapes on a dark card; money, right to left; long names with Arabic and an emoji at 320 px; the name under the lens steps back and does not lie under the glass.

Not run by me: edges, hooks, tsc (the builder says they pass). Not seen: Safari, Firefox, a real phone, a screen reader.
