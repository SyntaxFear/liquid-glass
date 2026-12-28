# Magnifier, judge-5: 94. Not passed yet.

Judged at `1e72abee` (`new100/w4-views`; its own files are those of `65d67706`). A: one open. B: none open.

| Part | Of | Points |
|---|---|---|
| The kit's own parts | 20 | 20 |
| Surface and light | 20 | 14 |
| Sizes, spacing, corners, type | 15 | 15 |
| Greys, colours, contrast | 15 | 15 |
| Hover, press, focus | 10 | 10 |
| Opening, closing, moving | 15 | 15 |
| Demos and page | 5 | 5 |

## To change

1. **A, 6 points. The shadow is cut off in a straight line.** `glass-magnifier.tsx:54` and `:201`. Under the lens the shadow is still at its darkest 90 px from the middle and gone at 105: a flat lower edge and straight sides, seen best on a plain ground (a map, paper, white), at every size.
   The room of 26 px is Compare Slider's, for a lens of 22 px. The engine's shadow grows with the lens (`unit`), the room does not.
   From `const reach = half() * 1.1 + ROOM` to `const reach = half() * 2.25`, and `ROOM` goes. Tried on a copy at `sm` and `md`, on sand and on white: the shadow is round and fades out.
   The canvas is then about 2.3 times as large at `md`: measure the frame again. If that is too much, a smaller shadow in the old room (`shadowSoftness` and `shadowOffset` times `24 / r`) is whole too, only fainter.
   Then a line in its scenes: straight below the lens the darkness goes down step by step to the ground, with no step at the canvas's edge.

## No points, but worth a look

- Its scenes failed twice in four runs here, each time on another line of the finger's test ("let go: gone, and no tap"; "at the top it is beside it", where the lens was still 7 px on its way). This machine is slow and the test waits a fixed 500 or 700 ms. Wait until the lens stands still instead.

## Run

- The builder's own: edges, pictures of both demos ALL PASS; CHECK PASS; CONSISTENT; HOOKS PASS; scenes as said above. The code read whole.
- Mine, looked at: light, dark, no WebGL2, forced colours; every size; in two corners; a zoom of 1, 4, 99 and NaN; off; words with nothing behind them, with a border and on a panel; 90 px wide; beside Compare Slider on the same grounds.
- Mine, tried: the wheel over it scrolls the page and the lens stays with the pointer; forty quick moves; zoom and size changed while it is there; its content taken away; removed and put back in StrictMode; at rest it asks for no frame.

## Not seen

Safari, Firefox, a real phone, a screen reader.
