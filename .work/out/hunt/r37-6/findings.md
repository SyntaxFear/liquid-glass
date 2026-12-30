# Round 37, hunter 6
Harbour Bank: people with a private and a business account who pay, look where the money goes, read statements and hand them on; in the same app the bank's podcast (episodes, words along) and a page for shops that connect their till (webhooks, card readers).
Screens: Home, Spending, Documents, Stories, Developers; a login; app.tsx.

## Guessed (docs did not say)
- Form: what a thrown Error says is not shown, GlassFormMessage has its own words (its page says so further down). Toolbar's button takes `onSelect`, not `onClick` (its page says so).

## Findings
B1 lyrics: a transcript on a phone (the docs name "the transcript of a talk"), `md`, a part of some 280 letters: when its turn comes its first words are cut (12 px over the edge, the rest in the fade) with 52 px free under it, and four seconds after one has scrolled up it goes back there. It is brought by its middle. glass-lyrics.tsx:205, patches.cjs 1, lyr.cjs (1 fails, passes with it).
B2 dynamic-island: "news that cannot wait, open it yourself with `expanded`: the focus then stays where it was". A call comes as somebody fills in a form (also in a Dialog, over which it stands and can be answered); they go on to the next field with Tab, or the card's number is whole and hands the caret on: the call folds into its pill unanswered, `onExpandedChange(null)`. (A press outside is documented, this is not.) glass-dynamic-island.tsx:209, patches.cjs 2, isl.cjs (1 fails, passes with it; Escape, a press outside, one opened by hand as before).
Seen, left: pdf-viewer shows a `zoom` of the page's own over its `maxZoom` (9 with 2); a Visa with a wrong last digit is red at 16 but takes 3 more (a Visa may have 19).
Also left: the island's pane opens off the middle of its pill when a droplet stands beside it.
Covered: all 15 in the app by mouse, thumb and keyboard; in glass light and dark at 1200, dark at 390 (light at 390 without glass only); main props once (props.tsx, p2.cjs) and an office (more.tsx); round 36 diffs read, letters inherited from the page (uppercase, spacing, indent...) the same in the editor and its shown code.
