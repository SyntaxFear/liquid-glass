# Radar Chart, judge-4, first time: 95, one A open (commit 374790be). Not passed yet.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 6 of 10 (A1, B1) |
| opening, closing, motion | 15 of 15 |
| demos | 5 of 5 |

## A
1. **A finger that rests and then goes round loses the lens where its way begins up or down.** The page promises "a finger that rests reads, and then goes round". Resting 300 ms at the right (Kitchen) and then going round downwards: `pointercancel`, the lens shuts, nothing more is read. From the top, where the way begins sideways, all is well. `touch-pan-y` takes the finger away. The Donut has the same. Repair in `useReading` of `glass-chart.tsx` 488 to 505: the timer of 140 ms also notes that this finger has rested (`touch.current.rested = true`), and a `touchmove` listener on `area`, `{ passive: false }`, there from the mount, calls `preventDefault()` while that is so. Only for a finger that has rested in this very press: after a tap, when the lens stays, a swipe must still scroll. Cases: rest at the right, go round by touch events, all spokes are read; a quick swipe down, with the lens there from a tap, still scrolls.

## B
1. Right to left the arrow keys go against the shape: it runs clockwise on every page, and from Kitchen, at the right, ArrowRight goes back to Quiet. `glass-radar-chart.tsx`, the element with `reading.props`: `dir="ltr"`. (The Donut has the same.) Case: `dir: 'rtl'`, the lens goes to the right with ArrowRight.
2. A single word that does not fit is torn: 120 px wide "Kitc/hen", "Gard/en", "Wa/y…"; at 320 px "Donaudampfschif/fahrtsgesellsch…". Chart's own rule is that no word is cut in the middle (`twice` in `layOut`). Where the longest word is wider than `most`: one line, `truncate`.
3. The page has no note that the packages of UI SDK are needed, though the item says so.

## Tried
Its own checks pass. Mine: on a panel over a Line Chart, light and dark; on a dark card; three shapes on a phone; long names at 320 px; 120, 200 and 300 px wide; money, right to left; frames between spokes with the keys, past the end, from the last to the first (the short way); new values while it is read; reduced motion; a finger from two sides. The lens and its points stay on the lines in every frame sampled.

Not seen: Safari, Firefox, a real phone, a screen reader.
