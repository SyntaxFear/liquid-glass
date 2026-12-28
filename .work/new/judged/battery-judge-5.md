# Battery, judge-5: 98. Passed.
Judged at `8d9efa57` (`claude/project-thread-0ce1ia`). A: none. B: 2.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 4 of 5 |

## To change
Both in `src/components/liquid-glass/glass-battery.tsx`.
1. **B** (the bolt on glass). On a dark GlassPanel in a light page the bolt is white at `sm` and `md` and black at `lg`, side by side, for the small ones take the ink of the glass (`INK`, `currentColor`) and the tube the page's (`tokens.text`); in a dark page on a white place it is the other way round. The track under it goes by the page in both, so the bolt should too: in `Plain`, `fill: 'currentColor'` → `className="fill-neutral-900 dark:fill-white"` (black on the light track, white on the dark one, as in the tube).
2. **B** (what is said of it). Line 5 offers it "in a line of text", but it is a `div` (Meter's and its label's), and in a `<p>` React says "In HTML, <div> cannot be a descendant of <p>" and that hydration will fail. Either it is a `span` through and through (Meter's `render`), or line 5 says "in a row". The page itself does not promise it.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: 0, 1, 12, 50, 84, 100 and no reading, each with and without the bolt, in all three sizes, beside Progress Circle; light, dark, without WebGL2, forced colours; without its tube; on panels in dark, white, green and red places.
- From 10 to 90 with the plug put in at once, frame by frame: the red goes over into the green, the bolt springs, the number rolls. Reduced motion: there at once.
- A place 90 px wide with a long name, `w-60`, a scale to 1, volts, words, 101, -3, no scale, `low={0}`, a colour of its own, right to left. A screen reader is given "90%, Charging" and the name.

## Not seen
Safari, Firefox, a real phone, a screen reader.
