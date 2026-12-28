# Map, judge-3: 100. Passed.
Judged a third time at `a9e55054` (`new100/w4-map`); 94 with one A at `8e472868`, 95 with one A at `39984293`. A: none. B: none.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## Those of before, tried again
1. The map stopped short where the focus was on a disc. From each of the three discs of `Own`: `-` four times and `0` rests at 12.808, the view of `fit()`; `goTo` rests where it was sent, and `fit()` after it too. Six of six, where six of six failed before.
2. The first four (a nought in a field on the card, the room at the sides, the name of the group, the sign of the attribution) were repaired at `39984293`, seen there.

## Run
- The builder's own at this commit: CHECK PASS, CONSISTENT, HOOKS PASS; scenes and edges ALL PASS. shoot passed at `8e472868` and was not run again. `tsc` by itself was not run.
- Of my own at `39984293`, without WebGL2, with pictures: the route at 320 and 390 px, the list demo at 390 px, a card right to left, `0` from the map itself.
- Of my own at `8e472868`: pictures that do not come, forced colours with a card opened by the keys, the focus on the map, and with WebGL2 the demo in a Dialog and a Sheet at 390 px.
- Dragging, throwing, pinching and the page's own scroll: only by the builder's tests, which I ran.

## Not seen
Safari, Firefox, a real phone, a real tile server, a screen reader.

## Since then
`f308fc8b`: in the dark the buttons and the card have a ground of their own for as long as there is no glass. Looked at over plain white tiles at 390 px, dark with and without WebGL2 and light without: all read. The diff of `glass-map.tsx` is those two classes. CHECK PASS, CONSISTENT, scenes ALL PASS; edges not run again. It stays at 100.
