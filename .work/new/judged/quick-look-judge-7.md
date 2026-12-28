# Quick Look again at 15bbadeb, judge-7: 98, no A open. Passed.
Parts 20 · surface and light 20 · sizes, type 15 · greys and contrast 15 · hover, press, focus 10 · motion 15 · demos and page 3.
Ran again: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and my own scenes from the first time, with the diff read.
- A1 is gone: both refs hold their button. A2 is gone: the Arabic file begins at the right and its full stop stands at its end, on a page of either way; English at the left.
- "2,5 MB" on a German page; "1 of 2" reads right in both ways; at 320 px, and at 200%, the buttons go under the name and stay in the pane; `b.txt` stays when its address comes and one is put before it.
- Your two choices: the place first is better than what I asked for, and a text as its own block is right; its ring follows the corners.
- New and good: a film that cannot be read offers its download.
## B, no need to be judged again
1. A file of a kind that has a view, with no `src` at all, now turns its spinner for ever; before, it said that there is no preview. The page says "until it is there, it waits", so whoever never has one must know what to do: add "`src: ''`, or a `content` of yours, where there will be none" to that row, if that is how it goes, or say it otherwise.
Not seen: Safari, Firefox, a real phone, a real screen reader, a real PDF in a viewer.

---
The first time:

# Quick Look at 8b558a96, judge-7: 92, two A open
Parts 17 · surface and light 20 · sizes, type 12 · greys and contrast 15 · hover, press, focus 9 · motion 15 · demos and page 4.
Ran: CHECK PASS, CONSISTENT, edges, shoot and scenes ALL PASS, and scenes of my own (every view open, light, dark, 320 px, right to left; text at 200%; refs; a file whose address comes late; three of one name; a parent that answers late; a page in German). Lines in `glass-quick-look.tsx`.
## A
1. **A ref of yours on an item is lost.** `<GlassQuickLookItem ref={mine}>` and the ref on the child under `asChild` stay `null` (asked: both), since `own.ref` (line 451) is put over them. Whoever has a ref on the button they hand in (a menu's anchor, a focus of theirs) breaks without a word. Repair: take `ref` out of the props, take `child.props.ref` where `asChild`, and hand the button to it as well as to `items`, as `GlassLightboxImage` does (`glass-lightbox.tsx` 1212 to 1226). The case: both refs hold their button, and are empty after it goes.
2. **A text in Arabic or Hebrew is read in the wrong order.** `GlassCodeBlock` is `dir="ltr"` (its line 307), right for code, wrong for a `.txt` or a `.md`: "ثم إلى Batumi." stands with its end where its beginning belongs, and the full stop at the wrong side, also on a page that runs from right to left. Repair at line 220, for what is not `code`: each line by its own letters (`unicode-bidi: plaintext` and `text-align: start` on what holds the lines), or an optional `dir` on GlassCodeBlock (shared), which the text view gives as `auto`. The case: an Arabic file begins at the right, an English one at the left, on both kinds of page.
## B
1. The sizes are in the browser's language, the player's times in the page's: on a page with `lang="de"` it says "2.5 MB" where Attachment and File Upload say "2,5 MB". The kit's way: `usePageLocale(locale)` at line 350, and the page's row and the note at line 102 say "the page's".
2. Right to left, "1 of 7" is seen as "of 7 1": `<bdi>{place}</bdi>` at line 380.
3. Text at 200%, 390 px wide, one action: the four buttons need 320 px, lie on the name, and the cross stands half out of the pane. `flex-wrap` on the head (line 369), with a least width for the name.
4. At 320 px with one action the line under the name is "W… · 4 of 7", "SV… · 1 of 7". Where it does not fit, leave the details out whole, or let them have a line of their own.
5. The item is the only place in the kit with `hover:bg-current/5` (line 479); every other is `/10`.
6. `isSame` (line 148) goes by name and address. A file looked at whose address arrives in the same change that puts one before it is no longer found, and another file is shown in its place (looked at `b.txt`, then `a.txt` stood there). Where no address fits, look for the one of that name if there is only one.
## Good
The corners are concentric, the arrows stay under the pointer, HTML never runs, three files of one name are gone through one by one, a parent that answers late loses no step, the focus comes back to the file looked at last.
## Not seen
Safari, Firefox, a real phone, a real screen reader, a real PDF in a viewer, a film that plays.
