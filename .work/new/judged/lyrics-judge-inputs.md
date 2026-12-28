# Lyrics at 5c11a437, judge-inputs: 95, one A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 5 / 10 | 15 / 15 | 5 / 5 |

## A
1. `glass-lyrics.tsx`, `useElement`: **a player that comes without a render of the words is never found.** The page says "It may come to the page later than the words", and that is right only when the same parent draws both again. A player beside them that shows itself by its own state, or is loaded lazily, or gets another `key`: the ref is filled, nothing here is drawn again, and no line is lit for the whole song (played for 2.4 s: no line; the same with your own scene's parent: right). Your scene Later has the state in the parent. Tried: beside the effect that is there, hear of it on the document, since media events are caught there on their way down:
```ts
useEffect(() => {
  const look = () => setElement(media?.current ?? null)
  const kinds = ['loadstart', 'loadedmetadata', 'play']
  for (const kind of kinds) document.addEventListener(kind, look, true)
  return () => kinds.forEach((kind) => document.removeEventListener(kind, look, true))
}, [media])
```
The line is lit then, and all your scenes pass. Case: the `<audio>` in a component of its own with its own `useState`.

## B
None.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: three sizes over blue to red in both themes, a line under the pointer, two of three dots; a song that plays (the lit line at 0.40 of the box, also at four times the speed and after a press far down; the page does not move), set back to its beginning. All sound was silence.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 45ff93a3: 100, no A
The A is closed: a player that comes without a render of the words is found, by what it says to the document. The box that gets lower keeps the sung line in sight, and a translation of the other direction stands at the edge of its line. The three changes read, its own scenes run again: ALL PASS.
