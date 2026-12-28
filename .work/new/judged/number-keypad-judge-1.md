# Number Keypad, judge-1, first time: 97, passes
Commit 2a16cb3d (begun at 86decd2e; the pull on a sheet that wrote a digit was judge-2's find and was repaired before I finished, I had not found it myself). No A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 | |
| surface and light | 20 | 20 | |
| sizes, spacing, corners, type | 15 | 15 | |
| greys, colours, contrast | 15 | 15 | |
| hover, press, focus (and what the keys do) | 10 | 7 | B1, B2 |
| opening, closing, moving | 15 | 15 | |
| the demos and the page | 5 | 5 | |

## B
1. `type="phone" required` with nothing but `+` is sent as `+`. `glass-number-keypad.tsx`, `const posts = text.replace(/\.$/, '')` → `text.replace(/^\+$|\.$/, '')`: a plus alone is no number, as a point at the end is none.
2. Delete held while the pad is turned off, and on again: it goes on running under the same press. `glass-keys.tsx`, `run`: stop once the key is off (`if (isOff(key)) return`) before the next timer is set.

## Tried and right
- In a form with a Field: error, focus on the first key, the error goes with the first digit exactly as OTP Input's does; a controlled value stays after a reset.
- In a Dialog, by touch and keys in turn; Escape shuts it and the focus goes back to the button.
- Arrows on a page from right to left (the pad is from the left). Taken away while delete is held.
- Looked at: sm, md, lg, with letters, `w-40`, `h-52`, off, full, Arabic digits, over a strong gradient, light and dark; the three demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT (with `glass-keys`), `hooks` PASS.
Not seen: Safari, Firefox, real thumbs, a screen reader.
