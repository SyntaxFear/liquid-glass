# Coupon, judge-8: 99 at 5541923e, no A
(97 at fbacab83, no A; what follows is that first time.) The three B are repaired and the change is read whole: a late answer to another code tells the page nothing, a long code wraps, the day is written one way. Its scenes pass again.

Lines in `glass-coupon.tsx`.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 (B1) |
| opening, closing, moving | 15 of 15 |
| demos | 4 of 5 (B3) |

## A
None.

## B
1. The code changes while the shop is asked about the one before. The button is right, it goes back to Apply; but `onAppliedChange(true)` still runs, for the old code. A page that keeps `applied` by it then shows the new code as Applied, though nobody asked for it. 124: tell only where the code is still that one (a ref with the latest `code`), or give the code as a second argument and say so on the page.
2. A long code is cut and cannot be read: "SUMMER-HOLIDAYS-2…" at 320 px, and nothing shows the rest. Where copying is not allowed it is lost. 164: `truncate` → `wrap-anywhere`, and the capsule `min-h-10 py-1.5` with `rounded-[20px]`; one line stays as it is.
3. The page says "Until January 31" and the comment of the type "Until 31 January". One of them.

## Ran
check, consistent (and `glass-tear`), shoot (2 demos), its scenes, edges: all pass. Own scenes: four coupons each (open, taken, expired, long) plain and of glass, light and dark, right to left without WebGL2, and at 320; the notches lie on the stitches in all of them. Pressed: a code changed meanwhile, an owner who says no, `false` and then yes, a Promise that fails (it says Not valid, and the error reaches the page's log, as is meant), a date that is none.
Not seen: Safari, Firefox, a phone, a screen reader.
