# Calculator: judge-2, 91 (at 4e19e70a). Goes back.

| | |
| --- | --- |
| the kit's own parts | 18 of 20 (A1) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 10 of 15 (A2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 15 of 15 |
| demos and page | 3 of 5 (A1, A2 are in the page's own words) |

## A
1. **What is pasted is read as another number, and nothing says so.** `read` in `writer`, `glass-calculator.tsx`: every thousands sign goes, wherever it stands, and a currency's own point stays. On an English page `1,5` becomes 15, `0,5` becomes 5, `1.234,56` becomes 1.23456; on a German one `0.5` becomes 5 and `1.5` becomes 15; `Rs.500` becomes 0.5 and `kr. 100` becomes 0.1. The page promises "with its thousands and its currency". A thousands sign counts only where three digits follow it up to the next sign or the end (two in India's way: `1,23,456`); a single one with other than three digits behind it is the point; of two different signs the last is the point; a point right after letters is the currency's. What is still unclear is better refused than read wrong. Test: these eight, `1,234`, `1.234` on both pages, `1’234.50` with the curly mark, `-$5`.
2. **A longer sum cannot be read.** `fits(over, 15)` has no least size: six times `1234.5 + 678 ×` stand there at 4.9 px, and at `md` anything past about 35 signs is under 11 px, the smallest size of the kit. Adding up the prices on a receipt does that at the sixth. Stop at 11 px and show the end of it, the part that is being written, with the kit's fade at its beginning (or let it scroll there). The large number is right: it is 12 digits at the most.

## B
1. `1 ÷ 3 =`, then `+` and delete: the number comes back as it is kept, with 15 digits, and three stand there that were not seen. Take what was shown.

## Ran
`check`, `consistent`, `scenes`, `edges`, `eye` pass. Mine: 200,000 sums of two to six numbers with all four signs, held against the machine's own: none differs. 41 rows of keys by hand (signs in every place, both clears, `=` again, a percentage twice, everything after a division by 0): all as they should be. 29 texts pasted on four languages' pages. The three sizes, light, dark, phone.
Not seen: Safari, Firefox, a real phone, a screen reader.
