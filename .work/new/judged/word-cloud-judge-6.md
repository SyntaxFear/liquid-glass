# Word Cloud, judge-6: 98. Passed. No A.
Commit ff1ff1a0. Parts 19 of 20 (B2), surface 20, sizes 14 of 15 (B1), colours 15, hover and focus 10, motion 15, demos 5.

Run: scenes, edges, shoot (both demos), check and consistent all pass. My own, light and dark: the first demo read by hand and by the keys; on a Card over night blue and over red to orange, in every colour, also the smallest words; from Spring to Autumn, on the way and at rest; 300 words at 1000 px, made 900, 600 and 340 px wide (300, 300 and 224 of them drawn; the longest frame 160 ms on this slow machine). Read whole.

## B
1. Two words beside each other stand as near as two words of one name: `FREE` is 5 px (`glass-word-cloud.tsx:75`), which at 22 px is a space. In the second demo Autumn says "fog light", in the first "warm bread books". Repair: what is free beside a word goes with its size, in `lay`: `(w + Math.max(FREE, size * 0.5)) / STEP`, and the same in `needs`. Case: Autumn at 500 px: "fog" and "light" are at least half the smaller one's size apart.
2. A colour that Chart, Gantt Chart and Sankey Chart take (`purple`, `teal`, `pink`, `gold`) takes the page down here: `TONE[tone].text` of nothing. TypeScript says so, data from a server does not. `TONE[tone]?.text ?? ''` with the same fall back to the colour of the text. Case: `tone: 'purple' as never` is drawn.

Neither needs a second judging.

## Afterwards, at b31022cb
Both B are repaired: what is free beside a word goes with its size, a colour it does not know is that of the text. Diff read; scenes, check, consistent, shoot (the seasons) pass. 98 stands.
