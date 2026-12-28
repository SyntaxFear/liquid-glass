# Dock at 5b3a3962, judge-inputs: 95, one A open
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 10 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 5 / 5 |

Lines are in `src/components/liquid-glass/glass-dock.tsx`.

## A
1. **A tile with a face of its own (`children`) stands 3 px higher than its neighbours, its dot 3 px lower than theirs**, at all three sizes: seen in the first picture taken, an app's picture between icons. The tile is `inline-flex` and what it holds is cut (`overflow-clip`), so it stands on the line of the text with the room for descenders under it: its part is 54 px high and not 48 (38 for 32, 46 for 40), and the whole dock 6 px higher. `data-glass-dock-part` (the item's outermost `div`): `relative shrink-0` → `relative flex shrink-0`. Tried: every part 48, every tile at the same height. Case: a face, an icon and a colour in one row, tops alike at the three sizes. (`Own` has a face, but nobody measures it.)

## The old list, tried again
Gone. Two icons that come while the row is grown: still grown under the pointer; fewer, more again, and away: all at rest, no style left. The ring is clear of the dot.

## Ran
Its own scenes, all; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: three sizes over blue to red in both themes with dots, counts, a word, colours, a face, one that is off; a pointer along the whole row (each icon once, in order, none twice); a press on a grown one; work pressed twice and taken away while it runs; a link that is off (no navigation); arrow keys and End, and out with Tab.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 2fa600c1: 100
The A is closed: every tile at one height and every part as high as its tile, at the three sizes. All scenes pass here. No A open.
