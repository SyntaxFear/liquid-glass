# Story Viewer at 72fcddf4, judge-inputs: 95, one A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 5 / 10 | 15 / 15 | 5 / 5 |

## A
1. `glass-story-viewer.tsx`, the box of `actions` (`ref={foot}`): what is written to one person goes along to the next. `actions={(p) => <GlassInput aria-label={`Answer ${p.name}`} />}`, as the page shows it: "Only for a" written at Ana's, Next until Mateo's, and the field still holds it, now named "Answer Mateo"; Enter sends it to the wrong one. Repair: `<div key={typeof actions === 'function' ? person.id : ''} ref={foot} …>`, and `person.id` with the list of the effect that measures it (`[!!actions, person.id]`), for the box is another one then. Tried: the field is empty at the next person; its own scenes pass.

## B
1. `placeOf`: the place is a number, so when an earlier story goes while one looks (a day is over), the picture jumps: at the second of three, the first taken off, it shows the third and the rest of the second is lost. Repair: keep the `id` beside the number in `starts` and `places`; when the story at that number has another `id`, look for it, and take the number only if it is gone. Tried: it stays at the same picture, now "1 of 2".
2. `duration={NaN}` (a number that has not come) throws out of `animate` and takes the page with it, and `0` rushes through all of them in a moment; a story's own `duration` is guarded by `seconds`. Repair: hand on `duration > 0 ? duration : STAYS` (`Infinity` stays what it is: until you go on). Tried with NaN: 5 seconds.

## Ran
Its own scenes, consistent; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). Open, looked at: a white picture with field and button, 900 px light and 320 px dark; a wide picture in dark without WebGL2 and at 390 px in light. The clock against the clock on the wall; Escape in the field; two presses with a parent 400 ms late (one is lost, as with GlassToggle: not a fault). All three repairs together: its own scenes ALL PASS.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness, a film with sound.

## Again, at 31388714: 100, no A
The A and both B are closed. The change read whole; its own scenes ALL PASS, consistent. My own, by finger at 390 px: a press on the picture while one writes only ends the writing and keeps the words; the next person's field is empty and the keys go on; the lines over white, grey, yellow and black, looked at.
