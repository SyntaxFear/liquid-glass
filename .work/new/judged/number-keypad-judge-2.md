# Number Keypad: judge-2, 93 (at 86decd2e). Goes back.

| | |
| --- | --- |
| the kit's own parts | 19 of 20 (B4) |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 14 of 15 (B2, B3) |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 5 of 10 (A1, B1) |
| opening, closing, moving | 15 of 15 |
| demos and page | 5 of 5 |

## A
1. **Pulling a sheet writes a digit.** A pad in a GlassSheet at 390 px, a finger put on 5 and pulled down: the sheet goes along by 22 px (10 steps of 3 px) or by 160 px (14 of 12), and as it is let go a 5 is written, every time; upwards too. The key has moved with the finger, so `elementFromPoint` in `onPointerUp` still finds it under the finger. With `onComplete` that can send a wrong PIN. A browser sends no click after such a pull, so every other button of the kit is right here.
   `glass-keys.tsx`, `onPointerDown` / `onPointerUp`: keep where the finger and the key were (`clientX/Y`, the key's `getBoundingClientRect()`), and take no press where the key itself has moved by more than a few px since. (Not by the finger's way alone: a thumb that rolls 12 px on its key is a press, as now.) The same goes for a Carousel or any scroll box that carries the pad.
   And with it: **held delete runs on off its key** there. `onPointerOut` never comes for a finger, which is captured by the key it began on: 13 steps of 5 px off the key in the sheet, and it went from 77 to 58 digits, until the finger was lifted. On a page `pointercancel` ends it. Stop the timer in an `onPointerMove` whose place is outside the key, or whose key has moved. Your test for "off the key" uses the mouse: add a finger in a Sheet, for both.

## B
1. `glass-keys.tsx`: only a real keyboard sets `data-down`. A browser has one `:active` at a time, so the second thumb's key probably shows no press. Set it for each key in `fingers` too. Not proven: raw touches show no `:active` at all in this headless browser, not even the first.
2. `className="h-40"` with `size="lg"` and `letters`: rows of 30 px, and figures and letters hang out of their keys and over the next. `minmax(0,1fr)` could be `minmax(min-content,1fr)`, or the page says from which height on it is right.
3. `corner` wider than its place (Forgot PIN? at `w-40`) lies over the 0. Give its cell `overflow-clip`, or have the words wrap.
4. Handoff, `sdk: none`: it stands on `useFieldControl`; Signature Pad and Native Select say Field.

A value outside the rules is kept and added to (`1,5` gets `1,52`; `+1 (415) 555` counts its signs as digits). The page says what a value is, so no point off.

## Ran
`check`, `consistent` (also `glass-keys`), `eye`, `scenes`, `edges`: all pass. Mine: eleven odd values, a Field in GlassForm with its hint, error, sending and reset, a fieldset that goes off and on, off and rendered in the middle of a held delete, seven sizes light, dark and in forced colours, the two demos with a wrong PIN, a right one and the longest amount, a finger and a mouse in a Sheet.
Not seen: Safari, Firefox, real thumbs, a screen reader.
