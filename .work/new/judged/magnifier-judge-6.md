# Magnifier, judge-6, second time: 100. Passed. No A, no B.
Commit 4944d500. The old A1 is repaired: the canvas grows with the lens, and the shadow is round and runs out by itself, seen on white in all three sizes and on sand in the smallest. The new scene, Shadows, measures it. B1: the scene waits until the lens stands still, and all of it passes here now. Diff read.
Run: scenes, edges, shoot (both demos), check, consistent: all pass. Not tried here: how smooth the larger canvas is on a real graphics card.

---
# The first time: 94. Back for one repair.
Commit 65d67706. Parts 20, surface 15 of 20 (A1), sizes 15, colours 15, hover, press and focus 10, motion 15, demos 4 of 5 (B1).

Tried by hand, light and dark, left to right and right to left: a mouse, out and back to where it rests, the rounded corner (it is not the picture's), Enter, Shift and an arrow; a finger held, moved to the top and let go. The glass on five plain grounds beside Compare Slider's: the same tint and the same line of light. File and handoff read whole.

Run: edges, shoot (both demos), check, consistent: all pass. scenes: one fails here, each time (B1).

## A
1. The shadow is cut off square. On a pale plain ground (a white page, the paper of small print) `md` and `lg` stand on a grey box with straight sides and a straight foot; on white the grey is 230 to 238 beside the lens and gone within 20 px. Cause: `ROOM = 26` (`glass-magnifier.tsx:54`) is the same for each size, while the shadow grows with the lens (`unit: 2r / 120`): its far part goes 14 × 1.6 + 30 × 1.5 = 67 units from the body, that is 1.12 times the half: 54, 81 and 112 px. Tried with `ROOM = 56`: `sm` and `md` are round, `lg` still has a straight foot. Repair: line 201, `const reach = half() * 1.1 + ROOM` to `const reach = half() * 2.25`, and `ROOM` goes. See it on a white ground, three sizes. If the larger canvas costs too much, give a smaller `shadowSoftness` and `shadowOffset` to the larger lenses in its place. A line in the scene: on white, no step at the edge of the canvas.

## B
1. `magnifier.cjs:51`: "let go: gone, and no tap" waits 700 ms, and on this machine the glass has not drawn its next frame by then (it is gone at 1400). The component is right. Repair: `await rests(p)` in place of `settle(p, 700)`, as the rest of the scene does.
