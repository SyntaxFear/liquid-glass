# XY Pad, judge-6: 97. Passed. No A.
Commit 026945c5. Parts 19 of 20 (B1), surface 20, sizes 15, colours 15, hover, focus and off 9 of 10 (B2), motion 15, demos and page 4 of 5 (B3).

Run: scenes, edges, shoot, check and consistent all pass. My own: held and at rest on a Card and a Panel over red to orange and blue to white in both themes, beside RangeSlider (same thumb, track and blue); scaled to a half; steps that do not meet the end; `max` changed under the value; a fieldset turned off in the middle of a drag; in a disabled and an invalid Field, with a name of its own and without.

## B
1. A value past the ends is written as it is while the drop and the sliders stand at the end: put at 80, `max` then changed from 100 to 50, the head says 80, a screen reader 50, and ← goes to "50". `glass-xy-pad.tsx`, the two `figure(value.x, x, '')` and `figure(value.y, y, 'text-end')`: from the value as given, to `Math.min(axis.max, Math.max(axis.min, at))` inside `figure`; and in `onKeyDown` step from the same.
2. In a disabled fieldset the pad is dimmed and does not move, but its cursor is still the grabbing hand. The pad's `className`: from `cursor-grab active:cursor-grabbing`, to the same with `has-[:disabled]:cursor-not-allowed`.
3. The page and the comment in `glass-xy-pad-basic.tsx` say that Shift makes the steps ten times as large. It is a tenth of the way: from −10 to 10 it goes by 2, not by 10. The doing is right; the words: "With Shift it goes a tenth of the way at once", in Accessibility and in the demo.
