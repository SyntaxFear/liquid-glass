# lyrics at 5c11a437, judge-figures: 97, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 13 / 15 | 15 / 15 | 10 / 10 | 14 / 15 | 5 / 5 |

## B
1. glass-lyrics.tsx, the `ResizeObserver`: it watches the list and not the box. Made lower only (400 to 140 px), the line that is sung is out of sight until the next one. `watch.observe(list.current)` -> and `scrollerOf(list.current)` too.
2. The translation: one of the other direction (an Arabic song, English under it) stands at the far edge from its line. It goes into the span of the words, in a `flex` that takes their direction.
Both tried together, its scenes ALL PASS with them: `lyrics-judge-figures.patch` beside this file. With a case for each.

## Ran
Its scenes (38), edges, shoot: ALL PASS; the demos looked at in light, dark, phone and no WebGL. The code read whole. My own, with a Playlist and silence: sought to 21 s, a line pressed while quiet (goes there, stays quiet), another song (the beginning).

## Not seen
Safari, Firefox, a real phone, a screen reader; that anything is heard.
