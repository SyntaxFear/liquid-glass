# r42-8
Oracle: app.cjs, as in rounds 39 to 41 (picture 2.6 s after the step, then again after `resize`). main, light, 520 px.
## A? engine.ts: glass pinned over a page whose parts are shown, hidden or resized by a class
ClassTabs 12460 (own panels, `className={v === k ? '' : 'hidden'}`), KitTabs 14735 (the same behind the kit's GlassTabs), StyleTabs 12460, ClassFilter 11631, ClassBanner 9293, Dense 11828 (rows get another height by class), Chosen / ChosenFade 12691 (rows get another colour by class). Navbar at the top (ClassTabsHead): right.
## A? engine.ts `rides`: a bar pinned over a list that scrolls, both inside something `fixed` (a `<dialog>`, a shell `fixed inset-0`): Dialog 3373
## other
Wizard (coloured steps on a sliding track, with a transition) 12726: "left" in round 40, but a small repair may do. Boxed (absolute over a box with overflow-hidden whose rows are filtered) 10205. ChatStream (words that grow inside one text, clear glass) 22742. Canvas (drawn on) 12726: Card's page speaks of `live`.
Right in main: Widgets, WidgetsOrder, WidgetsGround, StickyFilter, StickyFoot, WizardSnap, WizardFlow, Zoom, Chat, Fold, Loaded.
## A? dom-snapshot.ts `walk`: a page shorter than the window whose parts are pinned or lie by their sides: glass at the foot shows nothing of them (shell.*)
Fixed, Absolute, FixedPlain (an app `fixed inset-0` or `absolute inset-0`, in a body 32 px high): glass 245,245,247 over a yellow row, as over nothing; FixedOnPage, Screen right (255,221,167). docs3 and live the same. body and #root do not reach the glass, so all they hold is left out; also after `resize`.
(Repaired: patches.cjs 3; light and dark all pass. Dark in main: 44,45,48. Everyday: Wallpaper, WallpaperColour (`fixed inset-0 -z-10` behind a short page, bar at the foot), Under (a header, the rest `absolute inset-x-0 top-14 bottom-0`): all fail in main.) = A
(With patches.cjs 1, 2: ClassTabs, ClassFilter, ClassBanner, Dense, KitTabs, Chosen 0 px. StyleTabs is not healed.)
Dialog above was a false one: the first glass took 12 s to build on this machine. FixedShellPage 12649, FixedArchive 12419 are true (MS=5000), 0 px with patch 1; DialogOpen right.
## A?? work.cjs List: a GlassVirtualList scrolled over 100 parts of glass and 3 pinned: in main the glass is drawn for ever after (136 pictures, 83 draws, 1 s of work each second); docs3 rests after 6 s
Not for ever: 40 scroll steps of 60 px take 30 s and more in main (each redraws all 100), 6 s in docs3. Cause: engine.ts `rides`, last loop: glass that is anywhere outside a box that scrolls "rides" it, also when it does not lie over it; and `under` counts the rows past the list's ends. patches 4, 5: rests after 8 s. = A (dear, new in round 41)
LogList (a log `<ul>` in a box that scrolls gets a line every 200 ms, 16 parts of glass below it, nothing pinned): docs3 0 pictures 0 draws, main 441 / 837, patched 0 / 0.
## A engine.ts `rides`: rows straight in the box that scrolls (`<main className="overflow-auto">{rows}</main>`, a pane over its foot): the search or an archived row leaves the pane with the old rows: ShellDirect 12433, ShellArchive 12264. (Round 41 tried only rows in a box inside it.) patch 5.
prod.* Home (kit's menu, field, tab bar over a pinned wallpaper on a short page): white glass over blue and red in main, tinted with patch 3 (light, dark, looked at).
B Wizard (patchesB.cjs): 12726, 0 with it.
With patches.cjs: round 41 pin.cjs all 15 pass, round 40 right.cjs 6 pass, tsc --strict passes. over.cjs fails the same in main (the rim's light follows the pointer).
Cost patched / main / docs3 (pictures): List rests after 8 s / 30 s and more / 6 s; LogList 0/441/0; Lines, Tick, Over, Type, Acc, Clock, Watch alike main; Rows (class each 100 ms) 64/0/0, Blink (class twice a second, 3 pinned) 44/0.
Demos of the first 120 and round b100 (327), 1000 and 390 px, docs3 against main: boxes alike but charts' reading area (round 41's repair) and Emoji Panel's headings, 299 for 288 px wide, not seen.
"First scene of a run fails by ~3300 px": the first glass still being built on this machine; right when warm (ser.cjs).
