# Call Controls at 6f15d61f, judge-inputs: 99, no A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 10 / 10 | 15 / 15 | 4 / 5 |

## B
1. `src/docs/demos/glass-call-controls-incoming.tsx`: with the keyboard on Answer, the buttons change as the line stands and the focus falls to the page; the same after Leave and Decline. Repair: `autoFocus` on the microphone, and on the last one `key={String(call)} autoFocus={call === 'over'}`. Tried: the focus is on Mute after Answer and on Call back after Leave, no tooltip opens.

## Ran
Its own scenes, consistent; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: `md`, `lg`, and `xl` with labels over blue, yellow and red in both themes, each kind at rest, pressed, disabled and waiting; a parent that answers 400 ms late under three quick presses (the same as GlassToggle does).

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 72fcddf4: 100, no A
The demo hands the focus on, as proposed.
