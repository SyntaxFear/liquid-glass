# Hunter 5, round 54
B1. cascader: on a phone a chosen way whose last name nearly fills the field has half a letter of the way glued before it ("\/A scratch, and nobody there": a cut W, no dots). glass-cascader.tsx:565-571. Repair in patches.cjs; b.cjs (Ways) fails now, passes with it; seen in claim.tsx at 390 px (claim-t-07).
No A.
Repair of B1: final form uses basis-[2em]; b.cjs passes ltr and rtl over 72 fields, and the standing scenes of cascader pass with it.
Covered: claim, fest, pod, ward by mouse, finger (390 px) and keys, production; real glass light and dark; development under StrictMode by mouse (claim a b, fest a c, pod a b, ward a c): no console error but claim's own refused checkout.
Followed up: the pay button looked empty in one dark glass picture ("Ordered"); swap.cjs shows it is a passing frame of the label coming in under slow software drawing: no fault. One fest glass run did not find the Gantt in 12 s; four more runs passed.
Seen, left: a thin Sankey band behind its name; toast over a sheet's title; an open hotspot card over another point.
Run: ./run.sh build <app>; MODE=m|t|k|g PART=a.. ./run.sh <app>; B1: ./run.sh build b; ./run.sh b (PATCH=$PWD/patches.cjs for both to see it repaired).
