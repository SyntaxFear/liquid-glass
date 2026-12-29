# Ticket, judge-8, second time: 98 at 146089d8, no A
(94 with two A at bf2994b9; that first time follows.) A1 is repaired: a title in either direction begins where the rest does. A2 is repaired: a name has a line of its own at 560 and at 320 px. The changes are read whole (also `glass-tear.tsx`). check, consistent, shoot, scenes, edges: all pass.

B, small, one point each:
1. "More than ten letters" catches "Sat, 14 Feb" (11), which had room in its column: the date then has a line alone and the doors and the seat the next. Repair: count the longest word and not the whole text, or begin at about 14 letters.
2. A title of two lines in the other direction jumps to its own side again (`w-fit` is then as wide as its place). `ltr:text-left rtl:text-right` beside `dir="auto"` holds for both. The class is said by the page's direction only where the variant looks at the parent, so put it on the box around it if it does not.

# Ticket, judge-8: 94 at bf2994b9, two A

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 9 of 15 (A1, A2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos | 5 of 5 |

## A
1. A title in the other direction leaves its place: on an Arabic or Hebrew page an English title stands at the left end of its half, at the code, and the line under it, the details and the buttons at the right (and the other way round on an English page). `glass-ticket.tsx`, the title: `dir="auto"` with `text-start` puts the words at the start of their own direction. Repair: the start of the page's, `ltr:text-left rtl:text-right` as Browser Tabs has, and the same with `dir="auto"` on `description`, which has none (its full stop goes to the wrong end).
2. A longer detail is broken inside a word while most of its row is empty: `{ label: 'Name of the passenger', value: 'Maria Magdalena Papadopoulou' }` as the fourth of four is "Papadopoul / ou" in 86 px at 560 px wide, and "Magdale / na" in 64 px at 320 px. A name is on most boarding passes. The `dl`: `repeat(auto-fit,minmax(4rem,1fr))` with `wrap-anywhere`. Repair: let one that does not fit take more room (a flex row that wraps, each at least 4rem and at most the whole width, as wide as its words), or a `wide` on GlassTicketDetail that takes the whole row, and shown in a demo.

## B
None.

## Tried
Valid, used and back (the code leaves the page and comes again, height the same, said once each time); no code, no number, neither; a code of 4,000 letters; buttons in it; Arabic; right to left; 320 px; plain and glass, light and dark, with and without WebGL2.

## Ran
check, consistent, shoot, scenes, edges: all pass. Scenes of Receipt and Shopping Cart at the same commit, after the rounding of lines: pass; that change is read, and their scores stand (Receipt 99 now: its B is repaired; Shopping Cart 99).
Not seen: Safari, Firefox, a phone, a camera, a screen reader.
