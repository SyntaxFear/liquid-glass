# Cookie Consent, judge-8, second time: 99 at 05a427f3, no A
(97, no A, at 54861bb4; that first time follows.) Its three B are repaired: the lines are as strong as the sentence; `ask()` takes the focus to a card that is there; a full storage no longer holds it open. New, and seen: Tab comes to it first, answered by keys the focus goes back, it lies over a `z-50` of the page. The change is read whole. check, consistent, scenes, edges: all pass; shoot at 54861bb4.

B, one point: the empty `div` that is now first in `body` counts as a child of it. In a `body` that is a flex column with `gap: 40px` the whole page moves down by 40 px once the script is alive (measured: 0 to 40). Repair, where it is made: `el.style.position = 'absolute'`.

# Cookie Consent, judge-8: 97 at 54861bb4, no A

| | |
| --- | --- |
| kit's own parts | 20 of 20 |
| surface and light | 20 of 20 |
| sizes, spacing, corners, type | 15 of 15 |
| greys, colours, contrast | 14 of 15 (B1) |
| hover, press, focus | 9 of 10 (B2) |
| opening, closing, moving | 14 of 15 (B3) |
| demos | 5 of 5 |

## A
None.

## B
1. Without WebGL2 the line under each category is `QUIET` (neutral-400 on a dark page), since the card has no tone then; the sentence over it, on the same card, is `QUIET_ON_GLASS`. Over something bright on a dark page it is about 2.7:1 (rgb 161 on rgb 118 80 20), and dimmer than the sentence. Repair: `<GlassFieldHint className="text-inherit! opacity-70">`, or that constant.
2. `ask()` while it has not been answered yet and the card is already there: nothing happens, and the focus stays on the button. Whoever presses "Cookies" with the keyboard is not taken to it. Repair: where `again` becomes true while it is open, focus the card.
3. A storage that can be read and not written (full), with an answer in it that no longer holds: `write` throws and puts the new answer in `here`, but `read` takes the old one from the storage first, so no answer closes the card for the whole visit. Rare, and one word to repair: `here.get(key) ?? localStorage.getItem(key) ?? ''` (a write that goes well empties `here` already).

## Your choice
Yes and no the same quiet button: right. Neither demo asks by itself: right.

## Tried
Over strong colours, shut and open, light and dark, right to left, 320 px, with and without WebGL2; Escape before an answer (stays) and after (leaves the answer as it was, and the draft is thrown away); no; asked again: the focus in and back; one switch and Save; `onConsent` once each time; a full storage.

## Ran
check, consistent, shoot (2 demos), scenes, edges: all pass.
Not seen: Safari, Firefox, a phone, a screen reader.
