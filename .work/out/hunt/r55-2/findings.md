# r55-2
## B1 product-card: with the keys in a Carousel, the ring round the card has no top and no bottom
Who: a shop's "You may also like" row, product cards in a Carousel, gone through with Tab. The ring stands 4 px outside the card, and the carousel's window ends at the card's own edge.
glass-product-card.tsx (const look): `has-[[data-product-title]_a:focus-visible]:outline-offset-2` -> `has-[[data-product-title]_a:focus-visible]:-outline-offset-2` (FOCUS_INSIDE's). ring.cjs (on house.tsx): fails now, passes with patches.cjs.

## No A
## Seen, left
- treemap: onActiveChange tells the same tile (and null) twice on a mouse press.
- playlist: another album put in while its 2nd song plays: Next goes to the new one's 2nd (docs say so); emptied list keeps the player.
- product-card in a Carousel: the live region reads "Adding"/"Yours" of the card too.
- card-input: UI SDK's hidden announcer keeps "Enter the security code of the card." after the form is gone.
- German "In den Warenkorb" cut in a product card, two columns at 320 px.
- listed already: focus on body after a removed item, poll's unseen results, grid without columns, card-input at 180 px.
## Apps
yard, run, ham, house (whole apps); bits, live (small scenes).
