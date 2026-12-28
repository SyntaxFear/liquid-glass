# Word Cloud, judge-5: 100. Passed.
Judged afresh at `3af27557` (`claude/project-thread-99y7vn`). A: none open. B: none. The first time, at `b31022cb`: 94, below.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## What was open, tried again
- The pane beside a long word: looked at with three phrases as the largest at 360 px by touch and at 640 px. It stands under the word, with its name and number whole and all of it in the cloud. Where a side has room ("apricot jam" at 640, every short word) it stands beside the word as before.
- Its scenes have the two phrases at 330, 360 and 640 px now.

## What else changed, looked at
- Three files, one of them the component, five lines. Scenes and edges ALL PASS, CHECK PASS, CONSISTENT, HOOKS PASS, all run at this commit. My own pictures and odd values from the first time were run again too: none lies on another, and nothing changed but the pane of a very long word, which stands under it. The pictures of the demos were not shot again, for neither demo changed.

## Not seen
Safari, Firefox, a real phone, a screen reader.

---

# The first time: 94
Judged at `b31022cb` (`claude/project-thread-99y7vn`). A: 1. B: none.

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 9 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving; reduced motion | 15 of 15 |
| the demos and the page | 5 of 5 |

## To change
1. **A** (the pane beside a long word). `src/components/liquid-glass/glass-word-cloud.tsx`, `ReadingGlass`: the pane takes what is left beside the lens, and beside a word that is nearly as wide as the cloud nothing is left. On a phone "apricot jam" as the largest has a pane of 40 px with its words broken inside ("a / pr / ic / ot"); "warm bread in the morning", at 360 and at 640 px, has a pane of 26 px, one letter a line, 700 px tall, that runs out of the chart and over what comes after it, and its number cannot be read. Several words from guests are what this is for. Treemap has the way out: `large: true` in the `Spot`, so that the pane goes under the word or over it; do so where neither side has about 100 px. In its scenes: a phrase as the largest at 330 and at 640 px.

## Run
- The builder's own: scenes, edges, shoot (two demos) ALL PASS; CHECK PASS, CONSISTENT, HOOKS PASS. `tsc` by itself was not run again.
- Of my own, with pictures: light, dark, without WebGL2 from right to left, forced colours; panels in dark, white, green and red places; 330, 280, 120, 50 and 20 px; 60 px high, 900 px high; one word, 26 that count the same, 1000 (184 have room), Arabic, Japanese, an emoji.
- No word lies on another in any of them, and none runs out. No words, empty ones, zero, less than zero, 1e-9 beside 1e12, one that is there twice, a tone that is none, an `active` that is not there; twenty quick changes. All keys; one stop for Tab.

## Not seen
Safari, Firefox, a real phone, a screen reader.
