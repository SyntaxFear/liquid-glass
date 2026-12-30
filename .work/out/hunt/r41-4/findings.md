# r41-4
## A1 (shared: glass-parts.tsx `aside`, `across`, `upTo`) the repair of round 40 is not whole: margins and both sides behind a breakpoint
Every part that `fills` / is `placed` / `across` / `upTo`: here product-card, magnifier, notification-center bare, lyrics, pricing-table, org-chart, radar-chart; keyboard, calculator, notification-center for c).
a) `max-md:mx-4`, `sm:mx-6`, `md:mx-8`, `max-md:fixed max-md:inset-x-4 max-md:bottom-4`: 100% wide beside the margin or the two sides: out at the right by 16 to 32 px (the page goes sideways / the right end is cut on a phone).
b) `-mx-4 md:mx-0` (a chart or lyrics from edge to edge on a phone): goes out at the left only, 32 px short at the right.
c) NEW with round 40 (docs3 is right): `fixed inset-x-4 bottom-4 md:static`, a keyboard at the foot of a phone and in the page on a desktop: in a flex row or a centred column it is 16 px wide from md on (radar 0, calculator 126): gone. In a block 640 has become the whole width.
Script edge.cjs, patches.cjs 1 to 3.
## B1 notification-center (every icon-only GlassPopoverTrigger): the glass bell with `hidden sm:block` has its icon 3 px too high (plain bell and `sm:flex` are right). glass-popover.tsx:112, patches.cjs 4, script a.cjs "bell in the middle"
## A2 (every glass host and every root of the kit: Card, Panel, Button, Tabs, product-card, magnifier, bell, calculator, booking-slots, lyrics, virtual-keyboard, flip-card…): `fixed inset-x-4 bottom-4 md:static`, `absolute … md:static`
Pinned at the foot of a phone, in the page on a desktop. From md on the root is not positioned, so what lies over it goes to the page: the glass stands in the page's top left corner, over the title, and the words stand without a pane; the link of a Product Card and Magnifier's button cover the whole page and take every press. main and docs3 (old). A plain div is right. Without WebGL2 the panes hold (their backdrop-filter does it), the link and the magnifier do not.
glass-layer.tsx:330, one rule in the kit's sheet: patches.cjs 5. Script stat.cjs (GL=1: 9 fail; without: 6 fail; all pass with it; PIC=1 pictures, looked at light and dark).
Seen, left: virtual-keyboard `w-fit` is 16 px wide.
