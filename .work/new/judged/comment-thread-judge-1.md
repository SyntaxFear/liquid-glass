# Comment Thread, judge-1, second time: 100, passes
Commit fad3d27f. No A, no B.

At c295ece9 a new one had come with the repair: a change that failed and was given up with Cancel kept its "Could not send" for good. It is repaired in fad3d27f and tried again.

## The old ones, tried again
- A1: an answer that fails while one writes elsewhere is said by its comment; the field opened again has the text and says so too. On its way it cannot be left with Escape, and opened again it waits: sent once.
- B1: at 320 px the two buttons stand under each other at the same end. B2: the comment one answers is taken away: the focus is on the next. B3: the page names GlassDialog.

## Tried again and right
- The difference read. All other cases of the first time, with the same answers; an answer that failed and is shut keeps its text and its message, for it can still be sent.
- Looked at: on a panel over a colourful ground at 320 px; both demos in light, dark, phone, no WebGL.
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader, writing with an input method.

---

# Comment Thread, judge-1, first time: 94
Commit 5d11932f, with the two small changes of c25b8d61. 1 A.

| | of | points | |
| --- | --- | --- | --- |
| the kit's own parts | 20 | 20 |  |
| surface and light | 20 | 20 |  |
| sizes, spacing, corners, type | 15 | 14 | B1 |
| greys, colours, contrast | 15 | 15 |  |
| hover, press, focus (and what the fields do) | 10 | 6 | A1, B2 |
| opening, closing, moving | 15 | 15 |  |
| the demos and the page | 5 | 4 | B3 |

## A
1. **An answer that fails after its field is away is lost in silence, and one on its way can be sent twice.** The state (`busy`, `failed`) lives in `Composer`, which goes when another field opens or on Escape.
   - Reply to one, send (slow), press Reply on another, and the first fails: nothing is said, nowhere, no alert. The person believes it was sent. The text is in its draft, but only who opens that field again finds it, and there too nothing says that it failed. The same after Escape. The page says "If it fails, the text stays in the field and it says so" and "That something could not be sent is announced".
   - Send, Escape, Reply again while it is on its way: the field has the text, is not waiting, and Ctrl Enter sends it a second time. `onSend` ran twice with the same words.
   Repair: keep what is on its way and what failed beside `drafts`, by comment, in the thread, not in the field. A field opened again shows waiting or failed; one that failed while its field was shut is said (a line by its comment, `role="alert"`). `onEdit` goes through the same field.
   Cases: failed while another field is open; failed after Escape; opened again while on its way, sent once.

## B
1. At 320 px on a panel, in an answer, the buttons go on two lines: Cancel at the end, Send under it at the start. `ms-auto` is on Cancel alone. Both in one box with `ms-auto`, or on both.
2. The comment one is answering is taken away by somebody else: the field goes with the words in it, and the focus is on the page. Put it on the next comment, as after a delete.
3. The page and the handoff send people to `GlassAlertDialog`. The kit has none: it is `GlassDialog` with `alert`, asked with `createConfirm()`.

Not counted: two comments that each answer the other are not shown (`toCommentTree`): no server keeps that. Timeline's own `<time>` still names a tooltip that is not there, so `shoot` fails on its demos; that is as it was before this branch, and `GlassAgo` does it right.

## Tried and right
- Delete after a question in a dialog: the focus goes to the next comment; the question answered with no: back to the menu's button; deleted 300 ms later: the next comment.
- A change that fails keeps its words and says so; emptied, Save is off; saved, the focus is on the menu.
- More that fails can be pressed again; more that stays keeps the focus; the last more hands it to the first new one.
- 300 comments, writing over them. A link of 100 letters stays inside.
- Looked at: on a panel over a colourful ground, light, dark, right to left at 390 px, 320 px; both demos in light, dark, phone, no WebGL.
- Timeline: the words for a time were moved, not changed (read line by line).
Run: `scenes`, `edges`, `shoot` ALL PASS, `check` PASS, `consistent` CONSISTENT, `hooks` PASS.
Not seen: Safari, Firefox, a real phone, a screen reader, writing with an input method.
