# Hunter 6, round 32
A1 magnifier: the round window (a picture from a CDN without CORS in any browser; every picture without WebGL2) builds its copy anew without end: the copy's own `load` is heard at the root, which makes the next copy. 25 000 to 33 000 times a second, 98 % of the page's thread for as long as the page is open, though nobody touches the lens. loop.cjs; patches.cjs 1, 2 (root -> content).
   With it goes patches.cjs 3: with the loop gone, a gallery's second picture had the first one's `detail` in that window until its own had come (beh1.cjs ONLY=gallery); the loop hid it.
B1 virtual-list: add a row and `scrollTo(items.length)` in the same handler: stops one row short. glass-rows.ts:168, 274; patches 4, 5; beh1.cjs ONLY=list.
B2 cookie-consent: asked, answered, forgotten, asked again from a dialog: the card is under the dialog's dim (the count starts at 1 again, so the key is the old one). glass-cookie-consent.tsx:100, 148; patches 6, 7; beh1.cjs ONLY=forget.
B3 virtual-list, scroll-area with edges="line" in a round panel: the hairline's ends stand out past the round corners. glass-scroll-area.tsx:83; patch 8; line.cjs.

## Rows (1 where, 2 room, 3 two props, 4 callbacks, 5 variants, 6 round 31)
number-keypad, cascader, stopwatch, address-input, world-clock, pricing-table, app-switcher, shortcut-recorder, product-card, dock, magnifier: 1-5 tried; 6 nothing of their own changed
quick-look: 1-5 tried; used in sheets and on a photo only, elsewhere looked at
virtual-list: 1-5 tried; used in all but accordion, collapsible
footer: 1, 2, 5 tried, 3-4 do not apply (no value of its own); 6 text-start read and looked at
cookie-consent: 1 asked from sheets, dialog, popover, accordion (tabs, carousel, fixed box not: the card is the page's own); 2 320, 390, 900 px; 3-6 tried
Seen, left: "ELisbon" in a 160 px cascader; cookie cross gone during the fade; list and footer without a width in an accordion; world clock lg at 160 px.
