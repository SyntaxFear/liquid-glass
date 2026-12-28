# Shopping Cart again at 6968c3cb, judge-7: 98, no A open. Passed.
Parts 20 · surface and light 20 · sizes 15 · greys and contrast 15 · hover, press, focus 10 · motion 15 · demos and page 3.
Ran again: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and my own scenes from the first time, with the diff read.
- A1 is gone: "2.7" is told to nobody, and 3 once as the field is left. The count is in a `<bdi>`, and `max` says what it does.
- New and good: while it is paid the rows rest, and the focus stays on the button; an answer of `false` is a failure and gives them back.
## B, no need to be judged again
1. A voucher of $50 on $3 stands as "-$50.00" over a total of "$0.00": right, but the column does not add up for whoever checks it. One line on the page: hand in what is really taken off.
Not seen: Safari, Firefox, a real phone, a real screen reader.

---
The first time:

# Shopping Cart at 0e27afc1, judge-7: 96, one A open
Parts 19 · surface and light 20 · sizes 14 · greys and contrast 15 · hover, press, focus 10 · motion 15 · demos and page 3.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (the four demos with glass, light and dark; stock that fell; two bins at once with a slow server; a server that fails; emptied and filled again; rupiah in German at 320 px; text at 200%; right to left; decimals). Lines in `glass-shopping-cart.tsx`.
## A
1. **2.7 mugs are told to the page.** Write "2.7" in a number: `onQuantityChange('e', 2.7)` runs, the sums are made with 2.7, and only when the field is left it runs again with 3 (seen: `q e 2.7`, then `q e 3`). A shop that saves each change has 2.7 in its cart, and whoever closes the page stays with it; the notes say that only numbers that count are told. Repair at line 202: `isAmount(next) && Number.isInteger(next) && next >= min && …`; the draft holds the rest until the field is left, as it does for an empty one. The case: write 2.7, nothing is told; leave the field, 3 is told once.
## B
1. Right to left the default "4 items" is seen as "items 4": `<bdi>` round the count at line 323.
2. Stock that fell: `quantity: 5, max: 3` shows 5, counts 5 and is checked out without a word. Clamping it would be wrong, since the list is yours, but the row for `items` should say that `max` stops only the plus button, and that a number already past it is yours to lower.
## The shared changes
`variant="soft"` on Input Group and Number Input, `menu` and `useGlassItemAction` on Item: read. They are optional, the default is as before, the names are those Native Select has. No fault found.
## Good
Each bin waits for its own answer; one that fails gives the row and the focus back; the last one gone leaves the focus on the cart, and it opens again when it is filled; nothing runs out of 320 px with nine figures; the button stands 14 px in, on the pane and in the sheet.
## Not seen
Safari, Firefox, a real phone, a real screen reader.
