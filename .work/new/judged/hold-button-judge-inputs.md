# Hold Button at bf8ebade, judge-inputs: 99, no A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 4 / 5 |

## B
1. The case "the colour and the words meet at one line" (rtl) failed once in three runs here, with pictures made beside it, and passes alone: the parts are read while they still move, or the 1.5 px are too few. Pause them first (`getAnimations().forEach(a => a.pause())`, `currentTime`), then read. The component is right: seen at a quarter, a half and three quarters.

Weighed, no point off: on a coloured dark page the part that is not yet covered turns bright under the press and the white words are hard to read on yellow. A GlassButton that is held does exactly the same there: it is the kit's light.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: all three sizes and `soft` over blue to red in both themes; held to the end; two halves (nothing); the window left half way (nothing); the right button (nothing); Space with its repeats (once, the page does not scroll); a tap of Enter (nothing); a finger that holds, and one that scrolls the page away (nothing).

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.
