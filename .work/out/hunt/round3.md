# Round 3, collected
- R3-6.1 [A] GlassImage/Lightbox image without a width gone from the page (regression of R7.11): done by the lead.
- family 6 (chat, files, media, text): no other A or B.
## R3-1 fields and forms: NO A (hunt/r3-1)
- R3-1.1 [B,2] Combobox loadOptions + allowCustom: Enter while loading sends the raw text: as a field that is left (`leave(text)` from useFieldOptions). combobox ComboboxCreate onCreate
- R3-1.2 [B,2] 12-hour page: 14:30 typed becomes 04:30 AM; date with 1430 stops half filled: DateSegments: 13-23/00 -> hour less 12 + PM/AM; leave if it fights UI SDK.
- R3-1.3 [B,1] Signature Pad's typed name cut hard past 16 px: text-ellipsis :437.
## R3-4 navigation and layout: NO A (hunt/r3-4; `node run.cjs main <script>`)
- R3-4.1 [B,2] Navbar's sheet at 700 px: two crosses 65 px apart: lines cross only where the sheet covers the button, or the sheet is as wide as the bar under 768. navbar:383
- R3-4.2 [B,2] Table of Contents pill without WebGL2: 16 px frost in the fallback (R3.4's). toc:412. Look for every other floating thing over text with the thin fallback.
- R3-4.3 [B,1] GlassScrollBar in a popup still opening on a very slow machine: `STILL` counts time: also a few frames with the same overflow.
## R3-5 data, lists, dates (hunt/r3-5)
- R3-5.1 [A, developers] Event Calendar's held neutral event black on dark (popover's CanvasText on a page without color-scheme): done by the lead; all openers checked.
- R3-5.2 [B,2] Table density compact, wider than its box: sideways bar on the last row's letters: a few px of room under it.
## R3-3 overlays and feedback (hunt/r3-3; tried repairs exact in patches.cjs, `PATCH=1 node run.cjs main g.cjs`)
- R3-3.1 [A,T, new from round 2] a controlled Dialog/Alert/Sheet inside a pane that closes with it stays at full opacity and vanishes in one frame: AsOpen keeps children whose inner open={true}: `Leaving` context + `useLeaving` (parts), GlassDialog, GlassSheet, Action Bar; also Popover's root, Popconfirm, Command dialog, Floating Window, Tour, Lightbox, Hover Card for a controlled open inside a pane.
- R3-3.2 [A,T] Command dialog: double click opens and shuts: heedless + heedlessClick.
- R3-3.3 [B,T] Floating Window shows the present state on its way out: useAsOpen for title, icon, children.
- R3-3.4 [B,N] double click on Popover's / Dropdown Menu's trigger chooses what opened under the pointer (could be Delete): heedlessClick there, and look at every other opener that appears over its trigger.
- R3-3.5 [B,T] Tour with its own step reset to 0 as it closes: useAsOpen(open, now).
- R3-3.6 [B,1] Toast very long: items-start once the description is cut.
## R3-2 what opens out of a control (hunt/r3-2)
- R3-2.1 [A,T] = R3-3.4 raised to A: move clicks/isSecondHalf/heedlessClick from glass-dialog to glass-parts, split the recording of clicks out of `press`; Popover and Dropdown Menu listen for clicks in an effect as useOpener; onClickCapture on PopoverContent :119 and MenuContent :110. Tried in fix.cjs, dbl3.cjs. Also ToC's pill.
- B: Time Picker columns row cut above Clear (hairline LINE over Clear); Date Picker in a 380 px window: none.
## R3-9 motion (hunt/r3-9; patches.cjs, `node fix.cjs <script>`)
- R3-9.1 [A,T, new from R3.4] Banner opening under a header covers it (44 px uncut) while it opens: banner:159 after useFold a clip-path held for 320 ms.
- R3-9.2 [A,T] Multi Select, Tags Input: last chip goes / first comes: text hops 9-11 px: LINES `has-[[data-glass-chip]:not([inert])]` (multi-select:85-87), useComings keeps start = offsetLeft (glass-chip).
- R3-9.3 [B first,T with filter] Data Table: rows under a deleted one jump, sort glides: Moves; use the deferred filter `asked` :557; new rows fade in (not stickyColumn).
- R3-9.4 [B,T] useFold opening in a column with a gap: first frame jumps by the gap: glass-alert useFold.
- R3-9.5 [B] demo action-bar-photos: the check fades in and out.
## R3-7 the shared code: NO A (hunt/r3-7)
- R3-7.1 [B,T] glass on a box coloured from a class further out: done by the lead (engine groundOf, regrounded). R3-7.2 gutter cost: left.
## R3-8 one kit, all 120 side by side: NO A (hunt/r3-8)
- R3-8.1 [B,2] Item's three-dot menu: red Delete stands in the middle with no line; in every other menu it is last, under a separator: glass-item.tsx:470, in the MENU only: the actions that are not red, GlassMenuSeparator, the red ones; the swipe tray keeps its order (no separator where there are only red ones, or none).
- R3-8.2 [B,2] = R3-4.3: scroll bar beside Item's menu while the glass is still a drop (slow machine): glass-popup:449 never sets data-glass-arriving when morphs/grows; let the bar wait also while the last row's --glass-in is under 1, or a second mark; do not reuse data-glass-arriving (scroll-bar:169 cuts the list with it).
- R3-8.3 [B,1] demo progress-circle-sizes: ring 2/5 beside "Step 3 of 5": `${packed} of ${steps.length} packed` (TR if the demo has it).
## R3-10 the real site (hunt/r3-10)
- R3-10.1 [A,T] = R3-4.3/R3-8.2: bar in short menus: m3.
- R3-10.2 [A,T] Sortable List with max-w-80: panel jumps 298->284 when a row is taken: lead.
- R3-10.3 [B] demo tabs-vertical in Turkish on a phone 342 in 322: lead.
## Found by the fixers, open for round 4
- A GlassSheet in a GlassPopover opened by an own button (no GlassSheetTrigger) shuts the popover and never appears.
- useGoesAlong not wired: Message's reactions, Filters, Event Calendar's popover, Navigation Menu, Search, Prompt Input's lists, Rich Text bubble.
