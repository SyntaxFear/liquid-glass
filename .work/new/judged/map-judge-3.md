# Map, judge-3: 94. Not yet: one A.
Judged at `8e472868` (`new100/w4-map`). A: 1. B: 3.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 7 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
1. **A.** A nought cannot be typed in a field on the card. `detail` takes "anything of yours", and with a GlassInput in it "10+20-3" becomes "1+2-3", for the map takes the `0` for itself and shows all of it. `glass-map.tsx`, `onKeyDown` of the whole: `0` only where `ground.current?.contains(event.target as Node)`, as `+`, `-` and the arrows have it already by standing on the ground. A case with a field on a card in the scenes.
2. **B.** On a small map all of it is shown too small. `FIT.room` is 48 px on each side whatever the width, and the buttons are taken off besides: at 320 px the area of the route demo is about 140 px of 288, and of its three places two are a "2"; at 390 px as well. `viewOf`, `room`: the smaller of `FIT.room` and a share of the side, about a twelfth. To be looked at, so that a disc and its name at the edge stay whole.
3. **B.** The group of buttons is always called "Zoom in, Zoom out", also with `controls={false}` or `fixed`, where only your `actions` are in it. `aria-label` of the `GlassButtonGroup`: the zoom's words only where its buttons are, else the map's own `label`.
4. **B.** On a page that runs right to left "© The people who ..." has its sign at the wrong end. The `<div>` of `attribution`: `dir="auto"`.

## Run
- The builder's own: CHECK PASS, CONSISTENT, HOOKS PASS; shoot (three demos), scenes, edges ALL PASS. `tsc` by itself was not run.
- Of my own, with pictures: a field on the card; a card with a long Arabic text in a map of 256 px, right to left, with only an action of mine; pictures that do not come, 320 px, right to left; forced colours with a card opened by the keys; the focus on the map; the route at 320 px, dark; the demo in a Dialog and a Sheet at 390 px with a card open. Only the last two with WebGL2.
- Dragging, throwing, pinching and the page's own scroll: only by the builder's tests, which I read about and ran.

## Not seen
Safari, Firefox, a real phone, a real tile server, a screen reader.
