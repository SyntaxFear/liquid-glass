# Battery, judge-6: 98. Passed. No A.
Commit 8d9efa57. Parts 20, surface 20, sizes 15, colours 13 of 15 (B1), hover and focus 10 (it has none, rightly), motion 15, demos 5.

Run: scenes, edges, shoot, check and consistent all pass. My own: all three sizes, with and without tube, charging, low, none, on a Card and a Panel over red to orange in both themes, on a Card over night blue in a light page, forced colours right to left, no WebGL dark, beside Progress Circle (same track, tube and shine). Read whole: no reading is never zero, a little can be seen, the colour never says it alone, it rests once it is there.

## B
1. In a light page on glass over a dark ground the small ones have a white bolt on a light grey track, held up only by the slit; the large one under its tube has a black bolt there. The bolt follows the glass, the track the page. `glass-battery.tsx`, `Plain`, the last `bolt({ fill: 'currentColor' })`: to `bolt({ className: '… fill-neutral-900 dark:fill-white' })` beside its own classes, as the track under it and as `tokens.text` in the tube.
