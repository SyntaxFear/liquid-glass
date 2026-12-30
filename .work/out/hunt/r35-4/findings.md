# r35-4
## A1 pricing-table: under a parent with `text-center` (the usual centred pricing section) the prices stand in the middle of each plan, while its name, the unit under the price and its features begin at the start
Who: a developer who puts it under a centred heading, `<section className="text-center"><h2>…</h2><GlassPricingTable/></section>`; every visitor, 390 and 1000 px, plain and with compare, ltr and rtl.
glass-pricing-table.tsx, the `ul` of the plans: + `text-start`. patches.cjs 1; tc.cjs (pricing, compare: 6 fail, pass with it).
## B1 the same parent, one line each: ticket (names and values centred, title at the start), stopwatch (the running lap), storage-meter (its label, away from the bar's start), booking-slots ("Morning", "Afternoon", children), transfer-list (the names of the lists)
+ `text-start`, patches.cjs 2-6; tc.cjs (15 fail, pass with it).
## B2 product-card: two buttons in `actions` touch. + `gap-2`, patches.cjs 7; small.cjs
## B3 wheel-picker (docs): in a row beside a long text it gives way: "Medi…", units gone; on a phone 23 px. `shrink-0` on it holds it. Page says nothing (Magnifier's does). small.cjs
