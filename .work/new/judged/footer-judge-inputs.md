# Footer at 33ff46dc (seen in 765e5dfa), judge-inputs: 99, no A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 14 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 5 / 5 |

## B
1. `glass-footer.tsx:114`: a row is 14 px wider than its place at each side. The room at the edges is the user's (`p-*`), and with `className="px-2"` on a phone the rows end 6 px past the footer (10 to 310 in one of 16 to 304), so a page with no room of its own scrolls sideways. Say on the page "16 px of room or more at the sides", or hold it: `overflow-x-clip` on the `<footer>` where it is plain.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: plain, glass over blue to red, and `px-2`, in both themes, at 900, 390 and 320 px; the focus ring on a link in an open group is whole; a button of 28 px at the end of the last line.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.
