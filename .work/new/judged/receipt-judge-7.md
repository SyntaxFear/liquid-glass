# Receipt at 0b04307a, judge-7: 98, passed, no A open
Parts 20 · surface and light 20 · sizes 14 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 5.
Ran at bf2994b9, which holds it: CHECK PASS, CONSISTENT, its scenes ALL PASS, Shopping Cart's and Coupon's too, since they stand on the same parts; and my old faults again.
Both are gone. Three times half a kilo at $1.99 is $1.00, $1.00, $1.00 and $3.00; with $0.255 off, "-$0.26" and $2.74, which is what the lines come to. Right to left the minus stands before its figures. `roundTo` goes by the currency and not by the `format`, through the text and not a power of ten, and a thing given back is rounded as one that is bought: right.
Nothing new to repair. edges and shoot were not run again: the look did not change.

---
The first time:

# Receipt at 635f90a9, judge-7: 95, one A open
Parts 20 · surface and light 20 · sizes 14 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 2.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (light, dark, right to left, over two colours, 320 px at 200%, in the dialog and on a panel with glass, no things at all, weights, a thing given back, an amount not known; the torn edge three times as large). Lines in `glass-receipt.tsx`.
## A
1. **A receipt whose lines do not add up.** Three times half a kilo at $1.99: the lines say $1.00, $1.00 and $1.00, and the total $2.99. Each line is written rounded and added unrounded. `quantity` may be a weight (your notes have half a kilo), and a bill that is a cent off is the one fault nobody forgives it. A till rounds each line, and adds those. Repair at line 159: round `item.price * many(item)` to as many places as the currency is written with (`new Intl.NumberFormat(lang, { style: 'currency', currency, ...format }).resolvedOptions().maximumFractionDigits`, or have `useMoney` give a `round` beside `write`), and leave `sumOf` as it is. The case: those three come to $3.00. Shopping Cart has whole things only and does not show it; a price of a tenth of a cent would, so the same `round` is right there.
## B
1. Right to left "-$13.75" stands as "$13.75-": `<bdi>` round what `GlassSumAmount` gives (`glass-sums.tsx:27`), as the line with the number and the price has it. Shopping Cart's discount gets it with this.
## Good
The edge has whole teeth at every width, its line meets the line at the sides; the sheet lets what is under it through, and is read on both colours; nothing moves its neighbours as it slides out; the amounts are read with their things.
## Not seen
Safari, Firefox, a real phone, a real screen reader, paper from a real printer.
