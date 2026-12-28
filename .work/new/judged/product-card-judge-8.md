# Product Card, judge-8, second time: 97 at 7d776b60, no A

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B1) |
| greys, colours, contrast | 14 of 15 (B2) |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos | 4 of 5 |

## The two A of the first time (93 at 69ed6931)
1. A `rating` without `ratingCount`: only the stars are there now. 0 is still written, where you give it.
2. Another product under the same button: tried with a slow answer. "Adding" goes back to "Add to cart"; the late answer of the first is not shown and does not end the wait of the second; the second says "Added". The same with another price.

The B of then: `actions={false}` leaves no empty row; the head says when prices stand in one line; the order of Tab is told truly.

## B
1. At 320 px in two columns the badge beside a `mediaAction` is cut to "N…". Let the badge keep its first word (`min-w-fit` for the pill), or say one column on the page.
2. The kit's one darker blue at 40 px is written here by hand (`bg-[#1e6ef4]!`). It is under ## shared for the lead, and belongs in `softButton`.

## Ran
check, consistent, shoot, its scenes, edges: all pass at 0e27afc1, where the card is the same. Own scenes: four cards in a row in light, dark and at 320; the slow answers above.
Not seen: Safari, Firefox, a real phone, a screen reader.
