# Quick Look, judge-8: 95 at 8b558a96, one A
Lines in `glass-quick-look.tsx`.

| | |
| --- | --- |
| kit's own parts | 18 of 20 (A1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos | 4 of 5 (B3) |

## A
1. A picture, a film or a sound that does not come or that the browser does not read has no way out: "This file cannot be shown", and no download. It is the everyday case, not the rare one: a HEIC from an iPhone in Chrome and Firefox (glass-file.tsx 137 says so itself), a MOV in HEVC, an MKV or AVI, all of which `viewOf` sends to a player. The head of the file (14 and 15) promises "what does not come is said so, with a button that downloads it", and so it is for a text and a ZIP. Seen: broken.png and film.mp4 have no link in the pane, gone.txt has one. Repair, 250 to 261: a `failed` in Preview, set by `onError` on GlassImage and, since neither player hands an error on, by `onErrorCapture` around them (not for the poster's `img`), and `if (failed) return <Nothing … says={words.error} />` as TextView does at 216. A case for each of the three in the test.

## B
1. At 320 px with two `actions` the name has 38 px and runs up to the first button ("hill.svg", its beginning gone), and of the details there is only "· 1 of 10", which begins with the dot. 378: no dot where the details have no room; and below about 24rem let the arrows stand in a row under the stage, or say on the page that one action is what a phone has room for.
2. A text (not code) is shown with every line after the first set in by two letters, as code is when it wraps. In a letter each paragraph hangs. 220: for `!code` no hanging indent.
3. A file whose `src` is not there yet is told "There is no preview for this kind of file" (255), also a PNG, and the bell of the first demo for its first moment. Where the kind has a view and there is no address: `words.error`, or `loading`.
4. Right to left with the English words: "of 10 10 · PNG". 380: `<bdi>{place}</bdi>`.

## Ran
check, consistent, shoot (2 demos), its scenes, edges: all pass. Own scenes: ten files (each view, three that do not come, one with no address) in light and dark, at 390 and 320, right to left; pane, cross, stage and name measured (15 px on all sides, the name 23 in, the cross in the corner's middle); a controlled index by key and press; the focus after closing, also where the file has no button on the page.
Not seen: a real PDF in the viewer, Safari, Firefox, a phone, a screen reader.
