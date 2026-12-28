# Receipt, judge-8: 99 at bf2994b9, no A
(98 at 635f90a9, no A; what follows is that first time.) The price no longer breaks inside its figures. Lines are rounded before they are added: read, and its scenes pass.

Lines in `glass-receipt.tsx`.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos | 5 of 5 |

## A
None.

## B
1. With large amounts on a narrow sheet (rupiah at 320 px) the price of one is broken in the middle of its figures: "IDR 123,45 / 6,789", because the amount beside it takes the room and the `th` has `wrap-anywhere`. A number that is cut reads as two. The `<bdi>` with `count × price`: put `write(item.price)` in a `<span className="whitespace-nowrap">`, or let the line run under both columns.

## Ran
check, consistent, shoot (2 demos), its scenes, edges: all pass. Own scenes: the first demo in light, dark and over strong colours; long words, large amounts, half of a thing, an amount that is not known, at 320 and dark from right to left; nothing bought with a total of the till's; 500 px wide; the dialog open on glass in both themes. Its sums added up by hand.
Not seen: Safari, Firefox, a phone, a screen reader, paper.
