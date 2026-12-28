# Gantt Chart, judge-6, second time: 98. Passed. No A.
Commit 9109b3c9 (run at b31022cb, where it is the same). Parts 20, surface 20, sizes 15, colours 15, hover, press and focus 10, motion 13 of 15 (B1), demos 5.

The old A1 is repaired. The two tasks of the page: Walls held past the end goes on, from the 19th of October to the 13th of November in a second and a half, and stops where the pointer comes back; Escape puts it back with the old days over it. The end of Roof pulled as far pushes Walls on. The same at 390 px. B1: no line runs through a name any more, neither a day's nor the red one. B2: written. The diff read whole.

Run: scenes, edges, shoot (both demos), check, consistent: all pass.

## B
1. While there are more days, step by step, the held bar is gone from under its glass, and comes back when the hand rests. Every change of `held` asks for a new picture of the drawing (`pictureAgain`), and `drawSvg` in `dom-snapshot.ts` draws nothing until that picture has loaded, for the old one is thrown away at once. Seen in WebGL on this slow machine (14 frames a second), light and dark, nearly the whole time; on a real one it can only be a blink at each step, which I cannot try here. Repair, for the lead, as the file is shared: in `drawSvg` keep the last picture that has loaded in the entry (`before: entry?.image`), and draw it where `isLoaded(entry.image, onStale)` is not yet true. It helps every drawing under glass. No second judging.

---
# The first time: 94. Back for one repair.
Commit 7adf1aa8. Parts 20, surface 20, sizes 14 of 15 (B1), colours 15, hover, press and focus 6 of 10 (A1), motion 15, demos 4 of 5 (A1).

## A
1. **By hand a task cannot be put off by more than the little room at the end.** Under a hand the days that show stand still, `shift` holds the bar inside them, and there is only a twentieth of the plan on each side (`more`, at least one day). So with the two tasks of the page's own example, Walls from 19 to 23 October pulled 400 px to the right stops at the 20th; let go and pulled again, at the 21st: one day for each pull. In the first demo the last ones go two days. "Put it off by two weeks", the first thing one does with a plan, needs a dozen pulls, and nothing says why it stops. The keys can do it, the mouse and the finger cannot. For the same reason what is pushed on leaves the picture, and nobody sees how far.
   Repair in `glass-gantt-chart.tsx`: while a bar is held and the pointer is at the end of the days or past it, `held.range` grows on that side, step by step (about every 150 ms by the same twentieth, at least a day, up to `YEARS`), and stops as soon as the pointer comes back. The bar's day must then come from where the pointer is on the scale of that moment (its day under the pointer less the day it was taken by), and not from `(clientX - from.x) / perDay`, or it jumps as the scale changes. The clamp in `shift` stays, against the range as it is now. The timer ends with the hand (`over.signal`). With reduced motion the same steps, at once.
   Case: the two tasks of the page; take Walls, hold it past the right end for two seconds: it has gone more than seven days in one pull, the bar's end stays at the edge, and Escape puts all back with the old days over it. The same to the left with the first one, right to left, and with a finger.

## B
1. In a narrow place the lines of the days and the red one run through the names over the bars: in the picture of `glass-gantt-chart-year` on a phone through "Thinning the leaves", with today near the beginning through "Roof" and "Walls". The arrows already keep off by the mask. Repair: the same for the two kinds of lines (draw them in the SVG under that mask, or give both the mask).
2. `.work/new/gantt-chart.md`, results: "Breaks put in on purpose: MUTS" is a word left standing in place of the number.

## Ran
scenes, edges, shoot (both demos), check, consistent: all pass. My own, light and dark: the first demo read, taken, on its way, held still, let go; two tasks pulled far twice; on a phone a finger that rests and then goes to the side, askew and straight down (held each time, the page stays); on a Card over night blue and over red to orange, with a very long name. Read whole.
