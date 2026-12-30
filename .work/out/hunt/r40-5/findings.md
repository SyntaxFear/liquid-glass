# r40-5
## A org-chart: with padding of its own (`p-4`, `p-6`, `bg-white p-6 rounded-xl`) the plates run out of it at the right, and on a phone the page is wider than the window
glass-chart.tsx:273 `usePlace` takes `clientWidth`, padding included; Org Chart is the only one that gives it the element with `className`. org.tsx, org.cjs (Pad).
## A follow-button (soft), language-switcher (plain), every GlassSoftButton, flip-card and tilt-card (bare), word-cloud, treemap, gantt-chart: `absolute top-4 right-4` (or `fixed …`) in `className` is lost
They stay in the flow, 84 px down and pushed 16 px to the left: our `relative` stands after `absolute` in Tailwind's sheet. Language Switcher's page promises "its place"; GlassPanel and every glass host take it. place.tsx, place.cjs (Corner). patches 2.
## A ticket (and pricing-table, activity-feed, org-chart, masonry-grid, all that `fills`/`placed`): `absolute inset-x-4 bottom-4` runs out over the right edge: 16 px in from the left, 16 px past the right
Our `w-full` stays beside your two sides. "glass: a card for one over a picture" is laid just so. place.cjs (Foot). patches 3.
## B1 activity-feed (and all on GlassTooltipShared): the date's tooltip stays on the page for good, also once the pointer has gone, when its row leaves the list under the pointer (a list of the newest five in which one more comes). glass-tooltip.tsx:88. tip.tsx, tip.cjs. patches "B1".
## B2 masonry-grid: `col-span-2` on a tile lays it over the tile in the next column. The page says "things of one width" and not that a span does harm. glass-masonry-grid.tsx, the grid's class. tip.cjs (Wide). patches "B2".
## Seen, left: Seat Picker's row "1" with seats numbered through the house: "10" reads "0", "11" "1" (the page says the row's label is left out; give `label`); Masonry `gap-x-4` alone leaves no room between rows; `self-end` on its tile; a second press at the side of a Flip Card that stands on its edge falls on what is behind.
