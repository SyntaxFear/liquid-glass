# Confetti, judge-6, second time: 100. Passed. No A, no B.
Commit df8936b1. Parts 20, surface 20, sizes 15, colours 15, hover, press and focus 10, motion 15, demos 5.

The old A1 is repaired as asked: `void` in the three `onClick` of the demo and in the head comment, a sentence on the page. By keyboard, each of the three buttons 100 and 400 ms after Enter: opacity 1, not busy, not disabled, the focus still on it; pressed again in the air it throws again on the same canvas; nothing is left at the end. The builder's cases press the demo itself and count 160 pieces. The diff read whole: nothing else changed.

Run on this commit: scenes, edges, shoot (the changed demo), check, consistent: all pass.

---
# The first time: 94. Back for one repair.
Commit 01d271af (run at 0df8965d, where it is the same). Parts 20, surface 20, sizes 15, colours 15, hover, press and focus 6 of 10 (A1), motion 15, demos 3 of 5 (A1).

## A
1. **The button that throws goes dead while the paper is in the air.** `throwConfetti` returns a promise, and the kit's button stays pending for as long as a promise from `onClick` does. So in the second demo each press dims its button to 0.4 with `aria-disabled` and `aria-busy` for about two seconds, just under the paper: it looks switched off, a reader is told it is busy, and nobody can throw twice. The component is made to be thrown again and again (900 pieces at most). Whoever copies the demo, or the line in the head comment, has it too. Seen by keyboard: 100 and 700 ms after Enter 0.4, busy; at 2.2 s back to 1.
   Repair:
   - `src/docs/demos/glass-confetti-throw.tsx`, the three `onClick`: from `(event) => throwConfetti(event.currentTarget)` to `(event) => void throwConfetti(event.currentTarget)`, and the other two likewise.
   - `glass-confetti.tsx:10`, the head comment: the same `void`.
   - The page (`confetti.md:64`), one sentence after "a promise that settles when the last piece is gone": in a button's `onClick` put `void` before it, or the button waits for it.
   Case: the second demo, press "Out of here": 100 ms later no `aria-busy`, opacity 1; press it again while the first is in the air: 160 pieces, one canvas.

## B
None.

## Ran
scenes, edges, shoot (both demos), check, consistent: all pass. My own: both demos in the air, light, and dark with reduced motion; a second throw into the first; focus stays on the button, no canvas is left. Read whole.
