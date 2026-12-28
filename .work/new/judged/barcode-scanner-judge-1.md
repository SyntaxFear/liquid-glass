# Barcode Scanner, judge-1, first time: 99, passes
Commit 3a4eace6. No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what it does) | 10 | 9 | B1 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## A
None.

## B
1. With `continuous`, an `onScan` of the app that throws once ends the looking: the camera stays on, the words still ask for a code, and nothing is read any more until Stop and Start. The next look is only planned after `told.current(...)`. Plan it in a `finally`, or before.

I began at 3de59ba1 and found there that a second camera which is pulled out was asked for again at every Try again (an A). The builder had repaired it by then: at 3a4eace6 Try again takes the first camera.

## Tried and right
- Start pressed twice: asked once. Typed while it goes on: told, said, and it goes on.
- Nothing of its words or buttons is cut at 224, 256 and 288 px, before it starts and when it is refused.
- The difference read: the pill's glass looks at the picture as it moves, and stops looking with it.
- Looked at: with a code found and with the camera refused, in four sizes, light, dark, 320 px right to left; a long address in the pill; the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: a real camera and its light, Safari, Firefox, a phone, a screen reader.
