# Booking Slots, judge-4, first time: 92 (commit dd3d8e6f)

| | points |
| --- | --- |
| the kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 7 of 10 (A1) |
| opening, closing, motion | 12 of 15 (A1, B1) |
| demos | 5 of 5 |

Lines in `glass-booking-slots.tsx`.

## A
1. **Fetching a month with the list emptied turns the calendar back and loses the focus.** A page that sets `slots={[]}` and `loading` in `onMonthChange` (the only way the places for times are ever seen after the start): Next is pressed in October, the months jump back to October 2026 while it waits, the focus falls to the page, and the next press asks for the wrong month (asked in turn: 11, 12, 11; December is shown with November's times). It is the `key={day ? 'day' : 'none'}` with `defaultMonth`, which builds the calendar anew. Repair, tried here (the case is right with it, and all of your own scenes still pass): no `key`; `month={month ?? day?.slice(0, 7)}` in place of `defaultMonth`; `onMonthChange={(next) => (setMonth(next), onMonthChange?.(next))}`; and beside `now`:
   `const [month, setMonth] = useState<string>()`, `const [on, setOn] = useState(day)`, `if (day !== on) { setOn(day); if (day) setMonth(day.slice(0, 7)) }`.
   Case: emptied for 400 ms after each Next, by Enter: the month stays, Next keeps the focus, three presses ask for 11, 12, 1.

## B
1. On a phone the pane jumps from 473 to 547 px in one frame when a day with more times is pressed, and what is under it with it. Where the two stand under each other its height is the content's: `useGrow` of `glass-grow.ts`, as Listbox and Calendar's neighbours have it.
2. Words of their own break in half a row that is otherwise empty: at 390 px "7:00 · 6 / places left" on 9rem with nothing beside it. For the slots with a `label`: `auto-fill` → `auto-fit`, so that one alone has the whole row.
3. While a further month is fetched and the old times stay, nothing is to be seen of it (`aria-busy` alone). The page should say that `loading` shows only while there are no times, or places could stand there when the month turned to has none yet.

## Tried
Its own checks pass. Mine: a month that is fetched in three ways (emptied, exchanged, added), once and twice quickly; turned off and on again with the focus in it; light, dark, chosen on another day, taken times; loading and none; an error in a Field; 40 times in 320 px; a phone, heights sampled.

Not seen: Safari, Firefox, a real phone, a screen reader.
