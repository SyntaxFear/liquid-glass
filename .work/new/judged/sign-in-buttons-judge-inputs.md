# Sign-in Buttons at 74d0f0a8, judge-inputs: 98, no A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 8 / 10 | 15 / 15 | 5 / 5 |

## B
1. `glass-sign-in-buttons.tsx`, `calledOff`: a passkey that one closes again is a `NotAllowedError` in every browser, not an `AbortError` (which only comes when the page's own code stops it). So the button of your own first example says "That did not work. Try again." in red to somebody who only changed their mind. The same error also comes when the time is up, or when it is not allowed, so it should not be silent everywhere: say it on the page beside the `AbortError`, with the line that does it, `errorLabel={(error) => (error.name === 'NotAllowedError' ? null : 'That did not work.')}`.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: plain on a card and glass over blue to red, `md` and `lg`, stack and row, one under way, one failed, beside a GlassButton and a GlassSoftButton of the same size, in both themes; a double click and then another button (told once); Enter, Tab, Enter on the next while it waits (not told); failed (the focus stays, nothing above the words moves); called off (nothing is said).

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.
