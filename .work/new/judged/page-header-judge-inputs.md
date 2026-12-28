# Page Header at 765e5dfa, judge-inputs: 90, two A
| kit's parts | surface | sizes, type | colour | hover, press, what it does | motion | demos |
| --- | --- | --- | --- | --- | --- | --- |
| 20 / 20 | 18 / 20 | 11 / 15 | 15 / 15 | 6 / 10 | 15 / 15 | 5 / 5 |

## A
1. **Tab in the bar moves the page, half a window at a time.** The page tells people to write `scroll-pt-20` (`page-header.md:70`; the docs site has it too, `styles.css:153`). With it Chromium takes a button that is `sticky` inside those 80 px for one that is out of sight, and scrolls up at each stop: scrolled to 1500, Trips, Share, Save and back is 1500, 1246, 992, 738, 484. `focus()` from a script does the same (a menu that closes gives the focus back that way). A plain page with a `sticky` box of 56 px and nothing of ours does it too, so it is the browser's; and it goes with a negative margin on what gets the focus. Tried in `glass-page-header.tsx:202`: `gap-3 ${INK}` to `gap-3 **:-scroll-mt-20 ${INK}`: 1500 at every stop, from 600 too. (Under a Navbar with `top-20` it has to be more, so better `**:-scroll-mt-40`; not tried.) A case: a scene with `scroll-padding-top: 5rem` on `<html>`, scrolled, Tab through the bar, the page has not moved. The kit's Navbar has the same fault; its lead is told, it is not yours.
2. **With a GlassBreadcrumb, which `back` names, the page is wider than a phone.** Four steps and one button at 320 px: 342 px wide, and the button is cut. The trail does fold by its room, but `shrink-0` never lets it have less (`glass-page-header.tsx:203`). To `shrink`: tried, 320 of 320 and 390 of 390, and the trail folds.

## B
1. The "…" of that trail is a disc of glass, and in the bar it lies on the bar's glass, which the head of the file says never happens (seen over yellow, light and dark). Either Breadcrumb's `…` is a soft one there, or `back` names only GlassPageHeaderBack.
2. Three actions of `lg` with words are 347 px wide at 320 px. That is the user's to choose, but the page should say it: one or two with words, or icons, on a phone (`page-header.md`, the row `actions`).
3. `glass-page-header.tsx:205`: the name stands in the middle of what is left, not of the bar: with Trips at the left and three buttons at the right it is 54 px to the left of the middle at 768 px. The picture at the head of the file shows it in the middle. Weighed, no point off: with little room there is no other place for it.

## Ran
Its own scenes; demos in light, dark, phone, no WebGL2 (ALL PASS, looked at). My own: one, two and three actions, a trail of four, at 320, 390 and 768 px in both themes, at the top and scrolled, over white, black, yellow and blue; the name changed while it is scrolled (the bar has the new one); the page loaded again half way down (the bar is there at once); Tab and Shift+Tab in the bar with and without the repair.

## Not seen
Safari, Firefox, a real phone, a screen reader, smoothness.

## Again, at 0d43d435 (with 86e1f8a7): 95, one A
Both A of before are closed: the page stays at every stop, the trail folds. All B are closed. `kit-bars` and the scenes pass here (ALL PASS); demos too.

### A
**A long menu opened out of the bar no longer shows the item one is on.** `STAYS` (`glass-parts.tsx:918`) reaches everything in the bar, and a menu lies in it (`[popover]`, a child of the `<header>`). Its items have the negative margin too, so the menu's own list does not scroll far enough: a menu of 30 items in `max-h-60`, `scroll-padding-top: 5rem` on the page, 16 times down, then up: from item 5 on the lit one is above the list's edge. The same in Navbar; at 74d0f0a8 it was seen. Tried: what opens over the page gives the room back, behind the class: ` [&_:is([popover],dialog)]:[--glass-stays-top:0px] [&_:is([popover],dialog)]:[--glass-stays-bottom:0px]`. All items are seen then, and `kit-bars` still passes. Case: that menu, in Page Header and Navbar, down 16 and up 16.

### B
Older than this change and not Page Header's: with that menu in the bar the page itself drifts, 6 px as it opens and about 35 px while one goes through it (from 1500 to 1459; at 74d0f0a8 from 1246 to 1205). Not traced.

## Again, at f584a031 (with 69258a8f): 99, no A
The A is closed: `kit-bars` has the long menu, going up as well, and passes here with the scenes and both demos. With no room the bar has no stump of a name. That UI SDK itself moves the page with the lit item is not this part's.
