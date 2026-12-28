# Storage Meter, judge-6, second time: 99. Passed. No A.
Commit 0df8965d. Parts 19 of 20 (B1), surface 20, sizes 15, colours 15, hover and focus 10 (it has none, rightly), motion 15, demos 5.

The old A1 is repaired. "Delete the videos", before, 150 ms after and at rest: Apps stays teal, Music violet, Mail pink, on the bar and in the names; the orange runs together alone; brought back, all as before. My own, one after the other: five, second out, down to two, new ones in, seven or more with "Other", all new, all back: never two of one colour, nobody who stays changes. The diff read whole; the numbers of the first drawing are those of before.

Run on this commit: scenes, edges, shoot (first demo), check, consistent: all pass.

## B
1. The second and third lines of the head comment in `glass-storage-meter.tsx` (`// its own while others go and come; …`) are longer than those beside them: break them again at 120. Nothing to be seen, no second judging.

---
# The first time: 94. Back for one repair.
Commit e5626e14. Parts 20, surface 20, sizes 15, colours 12 of 15 (A1), hover and focus 10 (it has none, rightly), motion 12 of 15 (A1), demos 5.

## A
1. **A piece that is taken out changes the colour of all that come after it, at once.** In the first demo "Delete the videos" turns Apps from teal to orange, Music from violet to teal, Mail from pink to violet. The orange Videos run together against an Apps that is orange too from the first frame, so nobody sees which one goes, and the eye that learned "teal is Apps" is wrong. It is the one moment the page promises ("Take one away and its piece runs together, while the others close up after it"). The colour is given by the place in `data` (`partsOf`, `inkOf(item, at)`).
   Repair in `glass-storage-meter.tsx`: a piece keeps the colour it was given for as long as it is there. Keep a map from `key` to its number in state (as `was` in `useGoing`), and give a new one the lowest number that none has, the one just going included; `partsOf` then takes the number from it in place of `plain`. At first and on the server the numbers are 0 to 5 in the order of `data`, as now. The page: one sentence, that `tone` or `color` fixes it for good.
   Case: `data` of five, the second taken out: the colours of the others are the same before, 150 ms after and at rest; brought back, all five differ.

## B
None.

## Ran
scenes, edges, shoot (both demos), check, consistent: all pass. My own: in all three heights, with and without tube, six pieces, one of 0.3 in 128, more than there is room for, on a Card and a Panel over red to orange in both themes; the first demo before, 150 ms after and at rest; at 320 px right to left without WebGL.
