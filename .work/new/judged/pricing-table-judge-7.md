# Pricing Table at 146089d8, judge-7: 97, passed, no A open
Parts 20 · surface and light 20 · sizes 14 · greys and contrast 15 · hover, press, focus 10 · motion 14 · demos and page 4.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (four plans of very uneven length with a table, at 1000 px light and at 390 px dark and right to left; the comparison at 390 and 820 px; the glass demo; glass with the switch and the table over three colours, light and dark; by keys: a plan that becomes the one somebody has, one that fails, one that throws). Lines in `glass-pricing-table.tsx`.
## A
None.
## B
1. 279: right to left, a long English word on a link loses its beginning: "…ite to us about the whole of it please". `dir="auto"` on that span, and on the one of `glass-ask-button.tsx:67`, which has the same.
2. On one column a plan with no list, beside others that have one, keeps the row for it: 28 px more under its button than there is at its sides (C and D in my picture). An empty row could be left out where the plans stand under each other. Small, since side by side the row is needed.
3. The page says "until then the period stays". Who chose the wrong one waits a second to learn that the switch does nothing: it looks as it did. 40% on it while a plan is asked for, as the other buttons have.
## Good
Prices, buttons and lists begin in one line whatever stands over them. On a phone the table scrolls with its first column kept, and the page does not. The button that is asked keeps the focus until it says "Your plan". Over a picture the cards, the switch and the table are all read, in both themes.
Ticket at 4d266133: the four small ones are repaired (read in the change, not run again); it stays passed.
## Not seen
Safari, Firefox, a real phone, a real screen reader.
