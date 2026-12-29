# Theme Switcher, judge-8: 99 at 8776c2fe (seen at 87cf8067), no A

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 15 of 15 |
| hover, press, focus | 9 of 10 (B1) |
| opening, closing, moving | 15 of 15 |
| demos | 5 of 5 |

## A
None.

## B
1. `disabled` makes the row of three `inert`: a screen reader does not find it at all, while the one button of `compact` is found and said to be off. Repair: the three options `disabled` in GlassTabs, if it takes that, in place of `inert`.

## What you asked to look at
The script for the head: writes what the switcher writes, reads only the three words, and `<` cannot end it. `compact`: dark, then back to the system's, right in what it says, keeps and tells. `undefined` at first: none is marked, and the sign goes by the page. `target`: right.

## Tried
All sizes, glass and plain, with words, off, none known; light, dark, right to left, 300 px, with and without WebGL2; turned while it is open (the lens has its new colours as it comes to rest); reloaded dark; the system turns with `system` and with a choice; one that comes later says the same; arrows; another tab. `onValueChange` once each time, and not for another tab.

## Ran
check, consistent, shoot (2 demos), scenes, edges: all pass.
Not seen: Safari, Firefox, a phone, a screen reader.
