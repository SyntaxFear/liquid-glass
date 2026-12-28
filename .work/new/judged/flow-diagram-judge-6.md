# Flow Diagram, judge-6: 98. Passed. No A.
Commit 45ae97f8. Parts 20, surface 20, sizes 15, colours 15, hover and focus 8 of 10 (B1), motion 15, demos 5.

Run: scenes, edges, shoot, check and consistent all pass. My own: the first demo at rest and read, on the bare ground, on a Card over red to orange in both themes, and at 320 px right to left in dark without WebGL; the second one at 390 px by the keys, forward to its end, where the drawing goes along and the lens stays on its step, also with reduced motion and right to left; fifteen ways between ten steps with four that lead back, at 720 and 390 px: no way runs through a step, no word lies on another.

## B
1. Where only some steps have a `description`, the pane beside each of the others says the name that already stands under the lens, and covers a way with it ("Tests pass?" beside "Tests pass?"). `glass-flow-diagram.tsx`, in `ReadingGlass`: from `{described && read !== null && (`, to `{reads?.description && read !== null && (`; the two branches inside then need no question of their own.
