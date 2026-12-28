# Testimonial, judge-6, second time: 100. Passed. No A, no B.
Commit 2cc3eb0e. The old A1 is repaired: what is at the end goes under the name as soon as both have no room in one line. Tried at 180, 220, 260 and 320 px with a long name of two words, a name of two letters and one word of 22 letters: a word is broken only where it is wider than all of its line. Diff read.
Run: scenes, edges, shoot (both demos), check, consistent: all pass.

---
# The first time: 93. Back for one repair.
Commit d350c302. Parts 20, surface 20, sizes 8 of 15 (A1), colours 15, hover, press and focus 10, motion 15, demos 5.

## A
1. **In a card of the usual width the name is broken in the middle of a word as soon as something stands at the end of the line.** At 240 px, as wide as one of three in a row, with `trailing="May 2026"`: "Ana / Beridz / e", under it "Bakery / owner"; on a pane of 165 px "Bake / ry / own / er" beside "May"; at 160 px a long name stands letter under letter for half a page. `wrap-anywhere` lets the words shrink to one letter, and the line has no other way out (`glass-testimonial.tsx`, `figcaption`).
   Repair: `flex-wrap` on the `figcaption`, and no word gives way for the end of the line: the words `min-w-min flex-[1_1_0%] wrap-break-word` with `max-w-full`, the trailing `ms-auto max-w-full`, so that it goes under them where both have no room. Avatar and words must stay together: put the two in one `flex min-w-min max-w-full flex-1` of their own. A single word wider than the card is still broken.
   Case: "Ana Beridze", "Bakery owner", "May 2026" at 240, 200 and 160 px: no word is broken (each one's `getClientRects()` is one box), nothing goes past the edge.

## B
None.

## Ran
scenes, edges, shoot (both demos), check, consistent: all pass. My own, light and dark: the three grounds side by side, on a Card over night blue, red to orange, white and green to yellow, with stars from 0 to 5 and a half; German and French marks, one cut and opened; long words; the link by the keys. Read whole.
