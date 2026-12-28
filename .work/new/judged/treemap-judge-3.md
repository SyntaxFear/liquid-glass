# Treemap, judge-3: 99. Passed.
Judged at `9d8649d6` (`new100/w2-charts`). A: none. B: 1.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **B.** With forced colours the square before the group's name in the pane is gone: it stands there white on white, while the tiles keep their colours. `glass-chart.tsx`, line 794: `forced-color-adjust-none` on the square, and on the dots of the lens if they go the same way. It is shared, so it repairs the legends and panes of the other charts too. The group stands there in words, so nothing is lost.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot, edges, scenes ALL PASS; scenes of Scatter Plot ALL PASS with the changed `glass-chart.tsx`. `consistent.cjs glass-chart` names two fills (`bg-current/30`, lines 1040 and 1059), which are not of this component. `tsc` by itself was not run.
- Of my own, with pictures: eight groups of five; one tile that is 98% of all beside a small one, on a GlassPanel; light, dark, right to left with Arabic and Latin names, forced colours, no WebGL2, reduced motion; 320 and 390 px; the keys; in a Dialog and a Sheet at 390 px; the wide pane under a round lens at 320 px.
- Four keys in a row at 390 px: 3.5 s later the lens still stood 20 to 30 px off its tile here, at 7.5 s it was right. Not a fault of it: this machine draws WebGL2 in software and gave 9 frames in 6 s, and as few for Scatter Plot and Candlestick Chart. Without WebGL2 it is there at once.

## Not seen
Safari, Firefox, a real phone, a real graphics card, a screen reader.
