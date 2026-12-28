# Shopping Cart, judge-8: 99 at 6968c3cb, no A
(96 at 0e27afc1, no A; what follows is that first time.) All four B are repaired, the change read whole: the total stops at nought, quantities are whole everywhere, the list is `inert` while the button waits, and the page says whose a quantity past `max` is. check, consistent, scenes and edges pass again, and Product Card's scenes too, since `glass-ask-button.tsx` changed (`done`, and `false` is a failure).

Lines in `glass-shopping-cart.tsx`, found by their words.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 (B2) |
| opening, closing, moving | 14 of 15 (B4) |
| demos | 3 of 5 (B1, B3) |

## A
None.

## B
1. A total below nought. A code worth 50 on a cart of 30 gives "Total −$20.00", and Check out can be pressed. It is quickly met: a fixed code, and then a thing is taken out. `const total = sumOf(…)` → `Math.max(0, sumOf(…))`, and the page: a total is never below nought.
2. More in it than there are now (`quantity` 2, and `max` has become 1): the plus is off and nothing says why; the sum counts both and Check out is on. Stock that shrinks while a cart is open is common. A word on the page is enough ("bring `quantity` down yourself when `max` falls"), better a quiet line in the row.
3. A part of a thing: `quantity: 1.5` shows 2 in the field, "1.5 items" in the head and 1.5 times the price in the sum, three answers to one question. `howMany`: `Math.round(…)`, or say "a whole number" at `quantity`.
4. While the button waits for the order the rows can still be changed, and the button then says "Ordered" over a cart that was not. `inert` on the list while `onCheckout` runs.

## Ran
check, consistent (and for `glass-sums`), shoot (4 demos), its scenes, edges: all pass. Own scenes: light, dark, 320, right to left, yen in German, a height of its own, the sheet open in light and on a dark phone. In the field 99 of 3 becomes 3 and 0 becomes 1, each told once. The bin by keyboard four times over: the focus goes to the next bin, and from the last to the cart.
Shared: `variant="soft"`, `menu`, `useGlassItemAction` read; the defaults leave the old rows and fields as they were.
Not seen: Safari, Firefox, a real phone, a screen reader.
