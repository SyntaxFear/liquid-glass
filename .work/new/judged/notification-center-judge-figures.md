# Notification Center, second time, at 91aa6cd5, judge-figures: 97, no A. Passed from me.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 18 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 10 / 10 | 14 / 15 | 5 / 5 |

The A is gone: two groups cleared at once, and a group cleared and the bell shut (Escape, or a press outside), at 0, 80 and 300 ms; also with a list the parent makes anew in every render, and a render in between.

## B
1. A parent that needs longer than `useAnswers` waits (300 ms; tried with one second): clear Mail in the bell, shut it 300 ms later, and Mail comes back once both answers are in. That wait is the kit's own rule, so no A. One sentence on the page: change your list at once, and tell the server after.

---

# Notification Center at 434024ae, judge-figures: 92. One A.
| kit's parts | surface | sizes, type | colour | hover, focus | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 14 / 20 | 20 / 20 | 15 / 15 | 15 / 15 | 10 / 10 | 14 / 15 | 4 / 5 |

Lines are in `src/components/liquid-glass/glass-notification-center.tsx`.

## A
1. **What was cleared comes back when the list answers late.** `items` of a parent that answers after 80 ms (a request, a transition), which `NEW.md` asks for.
   - In the centre: clear Mail and at once Days. Mail comes back: what is left is `a b c d e g`, it must be `g`.
   - In the bell: clear Mail and shut it with Escape before the answer. All of Mail comes back, as read.
   - The same with one second and 300 ms between the two. With an answer in time both are right.

   Why: `now.current = items` runs after every render, and `useValue` renders at the first clear, so the second is worked out from the old list. The bell does the same with `latest.current = items`, and does not know what the centre inside it has asked for.
   Repair (not tried): `now` stays what was asked last until `items` is another list than before; with several on their way, only the answer to the last one ends it; an answer that never comes (refused) ends it after a moment. `useAnswers` in `glass-parts.tsx` keeps exactly that for a field's text. The bell must work from the same list as its centre, or mark as read only what is left there.
   A case for the test: `Late` clears one thing only. Clear two within the wait; and in the bell clear one group, then Escape.

## B
1. **What nobody has seen is marked as read.** With `maxVisible={2}` and five in Mail, open the bell and shut it: the three behind "3 more" are read too. The page says "what one has seen there is read". Either leave those that stayed folded unread, or say on the page and at `readOnClose`: "everything in it is read once it closes".
2. Both demos: on a phone the grid stands out over the sides of the stage. `overflow-clip` on a box round it.

## Ran
Its scenes and edges: ALL PASS; shoot of both demos: ALL PASS, looked at. My own: `panel` and `glass` beside GlassItemGroup, three bells beside three Buttons, light and dark, by eye equal; unfolded and cleared inside a Panel at 360 px; the bell open, dark, right to left; news while a row's menu is open; a group gone and back within 60 ms; the last row of an unfolded group cleared (the focus goes on); the order turned round.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.
