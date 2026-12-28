# Share Sheet, judge-8: 97 at d6b82504, no A
Lines in `glass-share-sheet.tsx`.

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 13 of 15 (B1, B2) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 10 of 10 |
| opening, closing, moving | 14 of 15 (B3) |
| demos | 5 of 5 |

## A
None.

## B
1. The cross stands 5 px lower than the middle of the head, with a picture (53 against 48 px from the pane's top) and without (49 against 44). 239: `thumb ? 'top-8' : 'top-7'` → `thumb ? 'top-7' : 'top-6'`, which leaves 1 px; `top-[27px]` and `top-[23px]` are exact.
2. The rows at the foot stand 23 px from the sides of the pane and 15 from its foot. In the kit's panes words begin 22 px in and what is a ground of its own 14 (Sheet's buttons, Questionnaire's rows). 405: `mt-1 shrink-0` → `mt-1 -mx-2 w-auto shrink-0 rounded-3xl` (15 on all three sides, and 38 less 15 is 23, so its corners run with the pane's). Look that the row of a scrolled sheet is not cut by the body.
3. "Not sent" takes the place of the name (338 to 345), and with initials two who failed cannot be told apart. The page ("says `errorLabel` under its name") and the comment of the second demo say otherwise. There is room for two lines: the name on one (`truncate`), the error on the other.
4. The page: `description` "default: the address" is true only where `url` is given; with neither there is no line. Say "the address, where you give one".

## Ran
check, consistent, shoot (2 demos), scenes, edges: all pass. Own scenes: open in light, dark, over dark and strong colours, beside a plain Sheet; two failures, copied, and a slow one, with a finger at 390; ring by the arrow keys; right to left at 390 and 320; distances measured.
Read and found right: `turn` and `held`, More asked for after the first render, the link that is off.
Not seen: Safari, Firefox, a real phone and its own share sheet, a screen reader.
