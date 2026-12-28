# 360 Viewer, judge-6: 99. Passed. No A.
Commit 6707c002. Parts 20, surface 20, sizes 15, colours 14 of 15 (B1), hover, press and focus 10, motion 15, demos 5.

Run: scenes, edges, shoot (both demos), check and consistent all pass. My own, light and dark: the chair held on its way, let go, then by the keys; on a Card over night blue and over red to orange; disabled, one photo, none, photos that do not come, 96 px wide, a height of its own; the truck turning by itself, then sent to Side, Back and Front while it turns (it stops there, the button says so, nothing jumps back), started and stopped again; with reduced motion it does not begin. Read whole.

## B
1. Turned off, the button in the ring is dimmed twice: the strip has `opacity-40` and the button in it `disabled:opacity-40`, so its sign is at 0.16 and is hardly to be seen beside the ring. `glass-viewer-360.tsx`, the class of the `GlassSoftButton`: `disabled:opacity-40` only where the strip is not dimmed itself: `${disabled ? 'disabled:opacity-100' : 'disabled:opacity-40'}`. No second judging.
