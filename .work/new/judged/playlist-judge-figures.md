# playlist at f9598bab, judge-figures: 94, one A. Not passed yet.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 4 / 10 | 15 / 15 | 5 / 5 |

(There is no column for what it does: the points are off where one presses.)

## A
1. glass-playlist.tsx, `onEnded` and `step`: one file that does not come ends the listening. Songs a, b (dead), c: a ends, b comes on, and it is quiet for good. And Next, pressed on b, puts c on and stays quiet, since `media.playing` is false by then. Repair, tried, my cases and its 59 lines ALL PASS with it: `playlist-judge-figures.patch` beside this file. One whose turn came by itself is passed over, once round at most; one that was pressed stays and says so; Next from a dead one plays if somebody was listening. It is a sketch: with nearly all of them dead I saw it go round (a, x, y, z, a, x), not where it ends when none comes at all. Cases for those with it, and a word on the page.

## B
none found

## Ran
Its scenes (59), edges and shoot: ALL PASS; the demos looked at in light, dark, phone and no WebGL. The code read whole. My own, in a browser started muted, with files of silence: two on one page (one is heard); five quick Next, shuffled (each of six once, the last plays); right to left, dark and 320 px while it plays, shuffle and repeat one on: looked at.

## Not seen
Safari, Firefox, a real phone, a screen reader; a locked screen; that anything is heard.

# Again at 3b658106: 100, no A. Passed from me.
The A is repaired, and read whole. My cases on it: a dead one is passed over by itself; pressed, it stays and says so; Next from it plays on; three dead of four with all repeated goes round and plays the one that lives each time. Its scenes (68) ALL PASS, all dead among them. No point of mine open.
