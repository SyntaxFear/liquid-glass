# Map, judge-3: 95. Not yet: one A.
Judged again at `39984293` (`new100/w4-map`); 94 with one A at `8e472868`. A: 1, which I missed the first time. B: none.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 8 of 10 |
| opening, closing, moving; reduced motion | 12 of 15 |
| the demos and the page | 5 of 5 |

## The four of before, tried again
1. "10+20-3" is typed whole in a field on the card. Repaired.
2. The route fills a map of 390 px, and its three places stand apart; at 320 px it is larger than it was. Repaired.
3. With only an action of mine the group is called as the map is. Repaired.
4. "© The people ..." has its sign in front, right to left. Repaired.

## To change
1. **A.** With the focus on a disc the map stops short of where it was sent. As it goes, the disc is taken into another (or let out of one), `useRoving` gives the focus to the one in its place, that is `:focus-visible`, and its `onFocus` calls `reveal`, which flies to where that disc is at the zoom of that moment, in place of the way it was on. Tried in `Own`, from each of its three discs, six of six:
   - Tab, Tab, `-` four times, `0`: it rests at zoom 10.4 to 10.5 with one disc "3 places", where all of it is 12.808.
   - `goTo({ lat: 41.95, lng: 44.31, zoom: 9 })`: it rests at 41.74 to 41.75, 44.74 to 44.75, zoom 10.9 to 11.2. `fit()` after it: 11.6 to 11.8.
   - It is also why the builder's line "fit shows all places" failed here in one run of two (one disc, "3 places"): there the focus is on the disc that the drag before it began on.

   `glass-map.tsx`, `MarkButton`, `onFocus`: `reveal` only where the map is not on its way already (a `moving` beside `busy` in what `createMap` gives, true with any `motion`), or only after a Tab or an arrow key. What the arrow keys bring in must go on working while the map still slides from the arrow before. A case in the scenes: focus on a disc, `-` four times, `0`, and the view is that of `fit()`.

## Run
- The builder's own at this commit: CHECK PASS, CONSISTENT, HOOKS PASS; edges ALL PASS; scenes: "fit shows all places" failed in the first run and passed in the second, which was cut off by my limit of time after 96 lines, none failed. shoot passed at `8e472868` and was not run again. `tsc` by itself was not run.
- Of my own at this commit, without WebGL2: the four above, the route at 320 and 390 px, the list demo at 390 px, `0` from the map itself (that works), and the A.

## Not seen
Safari, Firefox, a real phone, a real tile server, a screen reader.
