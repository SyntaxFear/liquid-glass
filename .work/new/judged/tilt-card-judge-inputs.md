# Tilt Card at 2dc4c5d4, judge-inputs: 97, no A
| kit's parts | surface | sizes, type | colour | hover, focus, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 7 / 10 | 15 / 15 | 5 / 5 |

## B
1. Near its edge the card leans to the pointer but is not under it: 320 by 224 px at the default 10 degrees, the outer 8 px at a side, 4 below and 20 at a corner; 14 and more at 20 degrees. A press there is no press on the card, nor on a link that fills it. A link **round** the card has the whole place, for it does not lean. Say so on the page ("A card that is a link as a whole: put the link round it") and try it as a case.
2. A `transform` of yours in `style` is lost, as in Flip Card: `translate`, `rotate` and `scale` are free. One sentence.

## Ran
Its own scenes, all; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: 20 degrees over blue to red, leaning to a corner: no corner out of its place; a button on a layer 40 px up, pressed where it is seen; presses along the edges; away and at rest: no style left.

## Not seen
Safari, Firefox, a real phone or pen, a screen reader, smoothness.
