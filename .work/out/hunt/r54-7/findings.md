# r54-7
Apps: ward.tsx (hospital's ward: sidebar, virtual list of patients, sheet with calculator, comments, org chart, transfer list, checklist).
- org-chart (who is on duty: set by the form, moved, sent home, undone; keys, finger, dark, glass): right.
- transfer-list (its form: empty, refused by the server, filter + all, double press, sent twice; keys, finger): right.
- pricing-table: pod.tsx (a podcast's back office): asked, called off, refused by the bank, paid, period changed, back to free; keys, finger, glass: right.
## B1 input (first 120): `type="search"` shows two crosses
Whoever types in a GlassInput with `type="search"` (its page: "Every native input prop goes to the input: `type` …") in Chrome, Edge or Safari: the browser's own blue cross stands inside the field beside the kit's droplet, both clear it. Our own landing page hides it by hand (src/site/landing/pieces.tsx:168). glass-input.tsx, class of the native input (`disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`): patches.cjs, only while `clearable`. cross.tsx/.cjs: 2 fail now, 0 with it (light in glass, dark flat). Pictures cross-light.png, cross-light-fixed.png.
- calculator: ward (beside a number field in a sheet, buttons, finger, real keys), chess (value of the page's, changed mid sum, by nought, pay this much): right.
## A1 virtual-list: `onReachEnd` whose promise fails once is never asked again where the list is short: up to the top and down again changes nothing, the rest of the list cannot be reached
Who: a visitor whose connection drops for a moment while the second page of a list is fetched, with 10 or 12 rows a page in the list's own height (24rem), or 20 a page in one as tall as the screen (h-[800px]). The page promises "If the promise fails, it is asked again when one has gone away from the end and come back."
Why: "gone away" is more than NEAR = 400 px from the end (glass-virtual-list.tsx:110); such a list has less than 400 px to scroll, so `asked` is never forgotten.
Repair: patch-again.cjs (also in patches.cjs): after a failure half of what can be scrolled is far enough. again.tsx/.cjs, seen first in chess.tsx (ch1.cjs MOUSE=1): Ten, Default, Full, Three fail now (twice), pass with it; Long and Well as before. (The "page error offline" lines are the test's own failed promise.)
- virtual-list: ward (1200 patients, found by name, one sent home), chess (pages from a server, first failure): A1 above.
- comment-thread: ward (notes per patient: failed, sent again, answered, deleted and undone in a sheet), chess (deep answers, cut texts, more, asked before deleting): right.
- card-input: pod (refused by the bank in a dialog, another card, by keys), chess (a kind that is not taken, , sent twice): right.
- world-clock: pod (at of a slider over a day's end, home changed, place off and undone), chess (asked first: Keep brings the drawn row back), fest (seconds, in a hidden part): right.
- lyrics: pod (a transcript, another episode while it plays, hidden and shown), chess (a real audio element, pressed after its end), fest (in a sheet, another language in the middle): right.
- word-cloud: pod (words of an episode that comes late, none, read by mouse, finger, keys, a tile that gets wider), chess, fest (votes): right.
- bento-grid: pod (a tile more, one wider), chess (a picture), fest (tiles put in another order, hidden and shown, phone): right.
- dock: pod (rooms that start late, news, keys, glass), fest (tiles that come and go, a link, full on a phone): right.
- onboarding-checklist: ward (steps done elsewhere, put away and undone), pod (glass, readOnly), fest (all done, a step more, one taken back): right.
