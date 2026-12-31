# r49-1
## A1 hold-button by finger, where the page shuts or takes away what it stands in as it is done
Who: a visitor on a phone who holds "Hold to delete" in a Sheet or a Dialog that then shuts (or in a row that goes). The finger is always still down as it is done; as it lifts, the browser presses what lies under it: another tab of the Tab Bar, a row of the page, the next row's button (which then says "Press again" and is deleted by a tap).
UI SDK's bindHold swallows that click only while it is still bound (hold.js, end()). Repair: patches.cjs (keepsTap, as Switch, Number Input, Keypad have it). Shown by hold.cjs over c.tsx (and hg.cjs over a.tsx).
No A, no B in the other 13. Scenes a.tsx, b.tsx, d.tsx (page of an app with header and Tab Bar; Sheet, Dialog, Popover); tests kp, kp2, calc, land, ho, jo, bt, tl, js, hs, fo, qu, wc, ck, sc, sf, cf, dm, dev (.cjs), run by `r.sh <a|b|c|d> <test>`.
Seen, left: a Sheet's list scrolled down and pulled far in one go comes to its top and then shuts the sheet (Sheet's own rule); a tap 9 px beside a Hotspot's card in a dialog does not shut it, further off it does; a key of the keypad leaves the focus in the text field before it.
