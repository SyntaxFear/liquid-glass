# Playlist at f9598bab, judge-inputs: 96, no A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 7 / 10 | 15 / 15 | 4 / 5 |

## B
1. `glass-playlist.tsx`, `pick` in `useOrder`: with `defaultShuffle` (or `shuffle`) nothing has made an order yet when the first song is pressed. The one that was on is then not in it, and comes a second time before the others have come: six songs, a, then a press on c: `a,c,e,a,f,d,b`, `a,c,a,f,d,b,e`, `a,c,b,f,a,e,d` (four of four). The page says each song once before one comes twice. Before `const rest = …`: `if (!order.current.length) order.current = mixed(ids, now)`. Tried: four of four with each once. Case: `defaultShuffle`, a pressed, c pressed, all heard: no id twice.
2. A file in the middle that does not come (404) ends the music: "Cannot be played", and the songs after it wait for a press. A song that is `disabled` is passed over; one that turns out to be broken when its turn comes by itself should be too, or the page should say that it stops there and how to go on (`ref` and its `error`).
3. In a picture of the whole page the second demo has an empty list (`content-visibility: auto` on rows that are not in the window), so in the shoot's picture and in the gallery it looks broken. Scrolled to, the rows are there in the first frame: only the pictures are wrong. For so few rows leave it off: only from, say, 50 songs on.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: with and without covers, `red`, a speed, a song that is off, over blue to red in both themes and at 320 px; shuffle from the start; files that take 0.9 s, Next twice before the second one has come (it goes to the third and plays it); a file that does not come. All sound was silence.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness, songs that are heard.

## Again, at 3b658106: 99, no A
All three B are closed. The larger part, read whole: a song whose turn came by itself is known by `turn`, a press clears it, so a pressed one still says that it cannot be played; `skipped` ends it after one round and begins anew with the first that plays; Next from a dead one plays on only if somebody was listening. Scenes and both demos pass, and the second demo's list is in its pictures now.
