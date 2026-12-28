# Product Card, judge-8: 93 at 69ed6931, two A
Lines in `glass-product-card.tsx` unless another file is named. `glass-money.tsx` and `glass-ask-button.tsx` were read and tried with it.

| | |
| --- | --- |
| kit's own parts | 19 of 20 (B4) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (A1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 (B3) |
| opening, closing, moving | 12 of 15 (A2, B1) |
| demos | 5 of 5 |

## A
1. **`rating` without `ratingCount` says that nobody rated it**: "4.6 (0)", and "0 ratings" to a screen reader. Line 116 `ratingCount = 0` → `ratingCount` (undefined: GlassRating then leaves the count out), 62 "Default 0" → "Left out, no count is shown", and the page's row without `default`. (GlassRating with no `count` shows the stars alone. If the figure is wanted, that is a choice to write down.)
2. **"Added" stays when the card shows another product or size, and a late answer for the last one lands on the new one.** Press, then change title and price at once: the status says Added beside a thing nobody added. In the slow case: press for Mug, show Bowl, Mug's answer comes, Bowl says Added. CopyButton has this rule already ("Given another one, it has not copied that"). `glass-ask-button.tsx`: a prop such as `of` (string or number); when it changes the timer goes, `running` is false, `said` is `idle`, and an answer that belongs to an earlier press is not shown (a counter for each press). The card gives it what it is about: `href`, a `title` that is text, and `price`. The other shop components need the same (a coupon's code, a plan by month or year).

## B
1. `actions={mine && <X />}` with `false`: 178 lets the block in because of `onAdd`, 180 `??` then draws nothing. 12 px of empty room and no button. 178 and 180: `isWord(actions) ? actions : <GlassAskButton …>`.
2. Two cards in a phone's row, $89 beside $1,129.50 with $1,499.50 under it: the old price wraps, and $89 stands in the line of the old one, not of the price. The header (25, 26) and the page say that the prices stand in one line. Reserve nothing, but say it as it is: the foot of the price block is in one line.
3. The page, Accessibility: "Tab goes to the name … then to what is pressed in it". With `mediaAction`, as in the hero, Tab goes to the heart first. Say that, or put the heart after the words in the DOM.
4. 192 overrides the blue by hand with `!`, as Prompt Input does; beside it a `GlassSoftButton size="lg" variant="solid"` is #0088ff. The reason is right (14 px, 4.5:1). Under `## shared`: `glass-parts.tsx` softButton, `size === 'sm' || size === 'md'` → `size !== 'xl'`, so that the kit has one blue for it. That changes Popconfirm and Tour's neighbours too, so the lead decides; without it the line stays, with `// kit-ok:`.

## Ran
check, consistent (three files), shoot (4 demos, all pictures opened), scenes (36), edges: all pass. Own scenes: four states plain, on a panel and on glass, light and dark; busy, done, failed; ring and hover; beside Item, Choice Card and the kit's own solid button; two in a row at 320 and 390 with a finger; text at 200%; the price before, during and after its first roll (same place and size to 0.01 px); five prices in a row; null and back.
At 200% text two in a row at 390 px break: the words tear and GlassRating's stars lie over each other. The stars are Rating's own fault (px beside rem) and are not counted here.
Not seen: Safari, Firefox, a real phone, a screen reader.
