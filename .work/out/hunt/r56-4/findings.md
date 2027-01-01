# Round 56, hunter 4
## B1 transfer-list (glass-form.tsx:96): all taken over, the server refuses ("two at the most"): the focus goes into a hidden field of 1 px in the empty first list, no ring is seen
`./run.sh build tl && TEST=refused ./run.sh tl`: 1 FAIL now (All), passes with `PATCH=$PWD/patches.cjs`. Bare `aria-hidden` in the repair would lose Signature Pad's focus.

## Result
No A. One B (B1, transfer-list, above). 15 of 15 looked at in three apps: `room` (escape room), `hut` (mountain hut), `bees` (bee keeper), each by mouse, keys and finger, in the development build, and in real glass light and dark.

## Seen, left
- gantt-chart: a mouse drag begun on an empty place of a row still clicks the wrapper, so an app that opens the active task opens it.
- transfer-list: a low list keeps its scroll place when a filter is typed; rows cut by half after a move.
- user-menu in real glass takes up to 5 s to settle under software drawing only.
- "page error offline / bank" are the apps' own rejected promises.

## Not tried
Other browsers than Chromium, a real screen reader, a real phone with its keyboard, the device's own share sheet; hut mouse part b in the development build; hut finger part d after unlocking (Gantt read-only, stopwatch).
