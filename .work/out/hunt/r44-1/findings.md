# Round 44, hunter 1
## A1 Gradient Picker: on a slow machine a drag past another colour lets go of the one that is held and takes the other
Who: a visitor (Android phone, old laptop) who drags a colour of the bar past its neighbour; the parent is plain useState.
What: at 4x slower, a mouse of 125 Hz, 5 of 8 drags end with the held colour left on the way (68%) and the NEIGHBOUR carried to the end (75%): the gradient is another, the order lost.
Why: glass-gradient-picker.tsx, Bar: two moves come between two renders; the second reads `latestPicked`, which only a render sets, while `now()` has the new row already.
Repair: patches.cjs 1, `pick(to)` in `move` -> `pick((latestPicked.current = to))`. Script b.cjs ONLY=drag.
## B1 Shopping Cart (and all that uses `useAnswers`: Theme Switcher, Number Keypad, Transfer List, ...): a parent that answers in a transition or by a deferred value is taken for one that refused, on a slow machine
Who: a shop that sets its items in `startTransition` or draws them by `useDeferredValue`, on a phone 4x slower. Five presses on +: 6 is seen, falls back to 1 for 0.5 to 0.8 s (total too), then 6 again. A press in that gap counts from 1 (with 30 ms of work of the page's own: 3 mugs and not 6; 12 written, then + gives 4).
Why: the 300 ms run while React has not yet been able to draw the answer that was given at once. (The rule "later than 300 ms is refused" is the kit's, so a B; the answer itself was not late.)
Repair: patches.cjs 2 to 4 (glass-parts.tsx, useAnswers): the 300 ms begin once `useDeferredValue(turn) === turn`. Script c.cjs ONLY=quant.
Seen beside it, not reckoned: with a parent that answers in requestAnimationFrame one answer that falls into the same render as the question makes `prompt` true for ever, and each later change is called refused at once (1 of 8 drags of the Gradient Picker goes wrong at 4x with patch 1 alone; none of 8 with patches2.cjs, one run).
A1 with no work of the page's own (BURN=0), useState, 4x: 2 of 8 drags wrong. With patch 1: none of 8.
