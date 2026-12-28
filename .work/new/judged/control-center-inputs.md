# Control Center at 5b3a3962, judge-inputs: 98, no A
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 13 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 5 / 5 |

## B
1. A standing slider with `columns={2}` (two by two) is a disc: `rounded-full` on a square, its icon in the very middle where the fill cuts it. Tiles from two by two on are `rounded-3xl` with the icon in their corner: in `GlassControlSlider`, `rounded-3xl` when it is as wide as it is tall and larger than a cell, and `at` one cell wide instead of `inset-x-0` with `aspect-square`. Or a sentence on the page: a standing one is one column wide.

## The old list, tried again
All gone. A parent at 80 ms: a pull tells each step and commits 68 once; a refusal goes back to 50 and commits nothing. Icons made in render, forms and Escape: its own cases pass.

## Ran
Its own scenes, all; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: `glass` and `panel` over blue to red in both themes with every part; 700 and 288 px wide; three in a group; long names, Georgian; steps of 25; from -10 to 10 by halves; least and most alike; a first value beyond the end; turned off and taken away in the middle of a pull; right to left by hand and keys; a finger along the page over a lying slider (the page moves, the value does not) and up a standing one (the other way round).

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 2fa600c1: 100
The B is repaired (`Blocks`; read, and all scenes pass here).
