# Round 34, hunter 2
font-picker: 41 promises, 39 tried (Google's fonts cannot be fetched here; no real screen reader), 0 failed. one.cjs ONLY=font.
shortcut-recorder: 38 promises, 36 tried, 0 failed (Tab while it listens goes to its own cross before the next field: seen, left). one.cjs ONLY=keys.
lyrics: 34 promises, 34 tried, 1 failed.
- B1 lyrics "Scrolled by hand or with the keys it stays where it is for four seconds": true of the arrows, Home and End on a line; Page Up/Down on a line, and every key where the lines are only read (the box itself has the focus), is taken back by the next line that is sung. glass-lyrics.tsx, `const hands = {`: an `onKeyDown`. patches.cjs 1; one.cjs ONLY=ly, the two lines "PageUp…" and "End…" (298 → 760, 760 → 214 now; 298 298, 760 760 with it).
  Seen, left: parseLyrics of a text without times makes three dots of an empty line (as the page says of a line without words), also of the newline at its end.
testimonial: 27 promises, 27 tried, 1 failed.
- B2 testimonial "in the quotation marks of the page's language": they are the browser's (`quotes: auto`), and Chromium has none for Georgian, Icelandic, Macedonian (all „…“), Armenian, Belarusian, Albanian («…»): on such a page the English ones stand there. glass-testimonial.tsx, the `words` line; patches.cjs 2 (two.tsx Langs, picture with ONLY=l: 6 of 42 languages wrong now, none with it). Or the docs: "those the browser knows for the page's language; `quotes` in CSS sets others".
user-menu: 40 promises, 38 tried (a Sidebar's row as `trigger`, `controller`: read, and in the standing tests), 0 failed. two.cjs ONLY=u.
receipt: 33 promises, 33 tried, 0 failed. three.cjs ONLY=r. Seen, left: hidden with display none and shown again, the sheet slides out once more.
onboarding-checklist: 36 promises, 35 tried ("find in page opens it": `hidden="until-found"` is there, the browser's find cannot be run here), 0 failed. three.cjs ONLY=o.
quick-look: 47 promises, 45 tried (a real video and a PDF viewer: the standing tests), 0 failed. four.cjs ONLY=k.
world-clock: 32 promises, 32 tried, 0 failed. four.cjs ONLY=w.
card-input: 41 promises, 40 tried (a browser's own filling in: by script only), 2 numbers of the page failed (one B, docs).
- B3 card-input, two sentences: "Where it is narrower than about 26rem the date… stand under the number": measured at `md` it is one line from 27.875rem on (26.5 and 27rem are two lines): "about 28rem". And "`12/2034`, `2034-12` and `1234` are the same date": pasted, filled in or as `value` yes; typed, `2034-12` is 02 / 03, red: "`12/2034` and `1234` are the same date, and so is a pasted `2034-12`". five.cjs ONLY=c ("typed 2034-12"), ONLY=p ("one line from"). The part itself is right.
pricing-table: 47 promises, 47 tried, 0 failed (round 33's pageshow read, whole). five.cjs ONLY=p.
candlestick-chart: 38 promises, 37 tried (forms of a date: the standing test), 0 failed. six.cjs ONLY=k, ex/z2.
like-button: 34 promises, 34 tried, 0 failed. six.cjs ONLY=l.
scatter-plot: 41 promises, 41 tried, 0 failed. six.cjs ONLY=s, ex/z1.
virtual-list: 36 promises, 36 tried, 0 failed (round 33's repair whole: more, failed, again, left out). six.cjs ONLY=v. Seen, left: rows taken out above within 500 ms of a `scrollTo` do not keep what is seen (by its rule it goes to the place again).
Examples: all 34 of the pages, copied as they stand, build and stand right in light and dark with real glass (ex/).
