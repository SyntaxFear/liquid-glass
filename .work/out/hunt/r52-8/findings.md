# Round 52, hunter 8
## A1 lightbox (came with round 51's repair): browsing BACK in a gallery longer than the screen shifts the whole page sideways for good
Who: a visitor on any page whose wrapper is `overflow-hidden` / `overflow-x-hidden` because something hangs over its edge (a glow, a wide decoration): opens a far picture, ArrowLeft past the top of the window, closes. The page stands 240 px to the left (1280 px) or 81 px (390 px), its left column cut off, and with `overflow-hidden` nothing brings it back.
Why: glass-lightbox.tsx:1027 `inline: 'center'` (was 'nearest'): scrollIntoView moves every box that can be scrolled by a script, `overflow-hidden` ones too.
Repair: `inline: 'nearest'` again (patches.cjs); round 51's gal.cjs passes with it (16 of 16).
Script: side.tsx/side.cjs: `S="Wrapper Clip Masonry" run.sh side` 3 fail in main, 0 in docs3, 0 with PATCH.
## B1 breadcrumb: levels inside a fragment (`{story ? <><Item/><Item/></> : …}`) are one level: no chevron between them, both read as the current page, and the trail does not fold them
glass-breadcrumb.tsx:155 `Children.toArray(children)`; repair in patches.cjs (`levelsOf`); frag.tsx/.cjs fails now, passes with it. (Toolbar and Button Group take fragments; Avatar Group cuts no notch between two in one, seen in pic.)
Covered: the diff of rounds 50 and 51 line by line; news, repair, course, museum (.tsx, .cjs; news2/news3/rep2/rep3; TOUCH=1; gl.cjs in glass); mas.cjs (Masonry Grid under 60 changes in use).
Seen, left: a field without `w-full` in a bare `grid` in the Event Calendar's popover is cut at its edge.
