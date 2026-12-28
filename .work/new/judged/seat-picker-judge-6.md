# Seat Picker, judge-6: 98. Passed. No A.
Commit f7339081. Parts 20, surface 20, sizes 15, colours 15, hover, focus and off 8 of 10 (B1), motion 15, demos 5.

Run: scenes, edges, shoot (all three demos), check and consistent all pass. My own: the first two demos on glass over red to orange in both themes: free, taken, yours and the tiers told apart; all three at 320 px right to left in dark, where the plan stays as the place is and scrolls inside its card, and in forced colours; all keys over an aisle, a short row, a row without seats and a taken one; two at the most; a seat somebody else gets; in a disabled Field with a name of its own.

## B
1. "You cannot pick more seats" is said once and never again: a second press too many puts the same words into the `role="status"`, nothing changes there, and a screen reader is silent while the eye sees the shake. `glass-seat-picker.tsx`, `press`: from `say(maxLabel)`, to words that differ each time, `say((was) => (was === maxLabel ? `${maxLabel}\u00a0` : maxLabel))`.
