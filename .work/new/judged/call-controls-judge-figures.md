# call-controls at 6f15d61f, judge-figures: 94, one A. Not passed yet.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 10 / 15 | 9 / 10 | 15 / 15 | 5 / 5 |

## A
1. glass-call-controls.tsx, the name under a disc (`Disc`, `showLabels`): `INK` with nothing behind it. Over a dark film on a light page it is black on near black, over a light one on a dark page white on cream: not to be read, and over a film is where these stand. The time above them lies on `FROST_PILL` for that reason, as words over a picture do in Video Player and Compare Slider. Repair, tried: from `w-full text-center text-xs font-medium wrap-break-word` to `max-w-full px-1.5 py-0.5 text-center text-xs font-medium wrap-break-word` on that frosted ground, corners of 10 px in place of round (two lines), and `w-16` to `w-20`, so that "Stop video" stays one line. The patch swaps the corner with `replace`: do it in your own way.

## B
1. The same file, the root and `Disc`: placed as the page says (`absolute inset-x-0 bottom-5`), the empty room on both sides takes every press meant for the film under it. From `flex min-w-0` to `pointer-events-none flex min-w-0` on the root, `pointer-events-auto` on each disc's span. Tried: a press beside the discs reaches the film, and does not without it. (An own child of the row that is no disc needs `pointer-events-auto` too: a word on the page, or `*:pointer-events-auto` on the row in place of the span's.)

Both are in `call-controls-judge-figures.patch`; with it its scenes, edges and the incoming demo's pictures ALL PASS.

## Ran
Its scenes (36), edges (69) and shoot: ALL PASS; both demos looked at in light, dark, phone and no WebGL. The code read whole. My own: muted, blue, off and disabled over a dark and a light film in both themes; the focused disc's neighbour comes and one goes (one tab stop, the row still reached); time turned to words; a double press on Answer, Decline while it waits, a disabled one: as they should be.

## Not seen
Safari, Firefox, a real phone, a screen reader; a film that plays under them.

# Again at 9238b869: 100, no A. Passed from me.
Both repaired, and read whole. My own cases on it: the names over a dark and a light film in both themes looked at, a press beside the discs reaches the film, one tab stop as discs come and go, Answer that waits. Its scenes and the incoming demo's pictures ALL PASS. No point of mine open.
