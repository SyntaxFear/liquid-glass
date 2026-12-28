# Confetti, judge-5: 100. Passed.
Judged at `df8936b1` (`claude/project-thread-0ce1ia`). A: none. B: none.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
Nothing.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT. `tsc` by itself was not run again.
- Of my own, with pictures on the way: out of a button, in StrictMode, the parent drawn again meanwhile: one throw, one `onEnd`, the canvas gone. Off and on: again. Taken out of the page meanwhile: no `onEnd`, nothing left.
- A press goes through it. Over a dialog: it lies on top, the focus stays, one Escape shuts the dialog. A popover stays open.
- The window made smaller meanwhile: the canvas goes along, the page gets no bars. Forty throws of 300 at once: 16 ms a frame here. A count of -3 or NaN, spreads of -9 and 999, no colours, colours that are none: nothing breaks.
- From the corners at 390 x 700 in the dark; reduced motion: a few pieces stand there and fade.
- A `GlassButton` whose `onClick` gives the promise back waits until the paper is down. The header, the page and the demo now all say `void`; tried, right.

## Not seen
Safari, Firefox, a real phone, a screen reader.
