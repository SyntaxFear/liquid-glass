# onboarding-checklist at c5307568, judge-figures: 98, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 8 / 10 | 15 / 15 | 5 / 5 |

## A
none found

## B
1. glass-onboarding-checklist.tsx, the layout effect: once the open step is taken out of `steps`, `chosen` holds a name that is no more, and the one that opens in its place is never kept. Done by its button, that one shuts with the focus inside it, on what is not seen. From `if (chosen === undefined && at !== null) setChosen(at)` to `if (at !== null && chosen !== at) setChosen(at)`. Tried: my case fails without it and passes with it, its scenes ALL PASS. It is `onboarding-checklist-judge-figures.patch` beside this file.

## Ran
Its scenes (26), edges (80) and shoot: ALL PASS; both demos looked at in light, dark, phone and no WebGL. The code read whole. My own: a step done 400 ms after its button; a value with a stranger and one twice in it; ticked and taken back by key (the focus stays on the box); long words, a disabled one, one with nothing to unfold and no steps at all, right to left in the dark and at 320 px: looked at.

## Not seen
Safari, Firefox, a real phone, a screen reader.
