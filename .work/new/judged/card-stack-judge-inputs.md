# Card Stack at 1f8c49cb, judge-inputs: 95, one A open
| kit's parts | surface | sizes, type | colour | hover, focus, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 6 / 10 | 14 / 15 | 5 / 5 |

Lines are in `src/components/liquid-glass/glass-card-stack.tsx`.

## A
1. **A parent that answers late loses quick steps.** `value` yours, answered after 80 ms: → five times ends on card 2 and tells `1, 1, 1, 1, 1`; four quick clicks on Next end on card 3 (`1, 1, 2, 2`). Every step starts from the `index` that is drawn, so those before the answer all ask for the same card. Step from what was asked last: a ref `asked`, set in `go`, read by the keys and both buttons (`asked.current ± 1`, and `next === asked.current` as the way out), and put back to `index` by `useAnswers(value === undefined ? undefined : index, () => asked.current, …)` when the parent refuses. Uncontrolled it follows `index`. (Tried: 1 … 5 told and card 6 on top, and all of your own cases pass.) Case: five keys and four clicks at 80 ms.

## B
1. A pile of two with `loop`: Previous sends the top card away as Next does, and does not bring the other in. `ahead` is `1 <= 1` for both ways. `go` knows the way: keep it beside `own` and use it where the two ways are equally long.
2. Doubt, no point off: with fewer cards than before (5, on the last one, then 2) another card is on top and `onValueChange` is silent. If that is meant, one sentence on the page.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: glass over blue to red in both themes, a frame in the middle of a change, a drag with a late parent (it follows the hand and leaves), a field in a card (it keeps its arrows), Enter four times quickly, cards taken away while the focus is on a button.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 7a6607e1: 99
The A is closed: five keys end five cards on and tell `1, 2, 3, 4, 5`, four clicks likewise, all with a parent at 80 ms; a card let go of leaves without a jerk back. The B is closed: with two, Previous brings the other in. All scenes pass here. No A open.

## Again, at f5852b3a: 99
No A open. All scenes pass here (ALL PASS), the three demos too, looked at in light, dark, on a phone and without WebGL2. The change was read whole: what opens out of a card is told by the layer it stands in, for the hand and for the keys; the room beside the pile stands only while a card is on its way or in the hand; the focus goes on once, and only if it was in here. `layerOf` in Sortable is only lent, not changed. The late parent of my first report is still right.
