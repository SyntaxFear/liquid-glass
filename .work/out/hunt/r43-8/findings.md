# r43-8
Oracle a.cjs (as round 42's app.cjs): picture 2.6 s after the step against one after `resize`, light, 520 px.
## A engine.ts `rides`: a list, table or thread in a box that scrolls becomes shorter than the pane that lies over its foot (search, filter, another chat): the pane keeps the old rows
main: ShrinkList 12645 (twice), ShrinkTable 12736, ShrinkChat 12645, ShrinkHidden 12645 px off; docs3: ShrinkTable 0 (so round 42 broke this one: `meets` asks where the box is now, and it is short now), the others off there too. Pane `absolute` in a shell; a `fixed` one is right (ShrinkFixed 0).
patches.cjs 1: all four 0 px.
## A engine.ts `shifted`: a full-screen menu (`{open && <div className="fixed inset-0 …">}`) opened under a glass header that stays, or a detail page under a pinned bar: the glass keeps the page that is covered now
main: MenuBefore, MenuAfter 32004 (twice), MenuIn 29257 to 32004, Detail 12065 px (three runs); looked at: blue glass with the ghost of a row on a violet menu. docs3 the same for Detail. patches 3 to 6: 0 px. A scrim over the header (MenuOver) must not reach it: `stands`. `absolute inset-0` is right already.
## engine.ts `comes`: rows that fade into another colour by a class over more than the 160 ms the glass waits (`transition-colors duration-500`)
Fade1000 12652 px in main, 0 with patch 2. (docs3 12691: never healed there.)
(patches.cjs in order: 1 `floats`; 2 the faded colour, a B; 3 to 6 the fixed page. Fade500 in main only 30 levels off, ChosenFade (300 ms) right here: a B.)
## B engine.ts class observer: rows coloured by `data-[state=selected]:` or `aria-*:` under pinned glass: ChosenData 12700 px, 0 with patchesB.cjs (its last entry)
## Cost (cpu.cjs, dear.cjs, prof.cjs), three pinned
Prices (20 rows flash twice a second): 846 ms of script a second in main, 92 in docs3, but nearly all is `drawImage` from the software WebGL here; the kit's own share is about 40 ms a second. PricesMany (100 rows, 100 parts, nothing pinned): `rides` alone about 60 ms a change under load. Hover: nothing while it moves. Not an A.
With patches: List rests after 9 s, LogList 0, round 41 pin 13 scenes and round 42 app 6 and shell 6 pass.
## Right
OwnTheme, PhotoCross, AbsLong, SideFold, MenuClass, MenuKit, DetailBack; pages.tsx Landing, Shop, Settings, Login, Chat, Dash (light 390, dark 1200, looked at); f.* focus after dialogs, one in another, by key and mouse, with and without autoFocus.
Seen, left: rim of a button on the pane keeps an old reflection (Dash, 1183 px, dark, 1200); a plain cover taken away (DetailAbsBack); a page's own scrim over a glass header is dimmed twice once the glass is told.
