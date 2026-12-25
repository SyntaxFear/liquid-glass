# Round 2, collected (K = src/components/liquid-glass; T tried, N not)
## R6 data and lists (pictures hunt/r2-6)
- R6.1 [5,T] Table sticky header: sideways bar for 2 px: table:255 frost `w-[100cqi]` -> panel variant `w-[calc(100cqi-2px)]`. Also look at GlassScrollBar: 1-2 px of excess should never bring a bar anywhere.
- R6.2 [4,N] Progress: one NaN breaks the bar for good: controls/Progress:71 `saturate(value / max) || 0`; look for the same in Slider, Knob, Rating, Counter, Stat.
- R6.3 [4,T] Donut legend "10.0001%": chart:1321 `ps-2.5`.
- R6.4 [3,N] Data Table loading with selectable/detail: skeleton under the checkbox: :801-803 the same room as a row.
- R6.5 [3,T] Progress Circle long label widens the page: :305 max-w-full, :306 max-w-full text-pretty wrap-anywhere.
- R6.6 [3] Bar Chart's names cut mid word: :1126 wrap-break-word hyphens-auto AND `twice` (~:880) asks that the widest word fits, else thin out.
- R6.7 [2,N] pinned cell without WebGL2 not washed: table:98 35% -> var(--cover).
- R6.8 [2] demos sidebar-basic h-[34.5rem], resizable-panels-nested defaultSize 56.
- R6.9 [2] a missing value: "–" in Description List too (docs), Data Table's card a quiet dash.
- R6.10 [1] empty words: one: "Nothing here" also in Chart and Data Table (docs EN+TR).
## R8 buttons, surfaces, text (pictures hunt/r2-8, demos in its demos/)
- R8.1 [4,N] Alert (Form's summary too): with `open={error !== null}` and `{error}` inside, the words vanish before it closes (110 -> 48 px in one frame): keep the last { tone, icon, title, children, actions } given while open and draw those while it closes. alert ~:177. Look for the same in Banner, Action Bar, Toast, Field's messages, Sheet/Dialog/Popconfirm content.
- R8.2 [3,T] Alert's wash cut half way as it folds: alert:203 `absolute -z-1 ${glass ? 'inset-0' : 'inset-x-0 top-0 h-screen min-h-full'}`. Banner alike?
- R8.3 [3,T] Accordion tiles' focus ring (original, plain fault): accordion:745 `-mx-2.5 rounded-[10px] px-2.5`, `focus-visible:-outline-offset-2`; words stay in place.
- R8.4 [3,N] Code Block: changing the file jumps (104 -> 262 px): glide as Alert's useTurn (share it, do not write it twice).
- R8.5 [2,N] Action Button in rtl: action-button:336 `rtl:flex-row-reverse`; with WebGL2.
- R8.6 [2,N] Alert whose words change within 320 ms of opening: hitch: goal is now.height + root.offsetHeight - root.clientHeight, start from the height seen. alert:137
- R8.7 [2,N] Copy Button text in rtl: phone number backwards: <bdi>. copy-button:244. Other numbers, codes, file names in rtl (Attachment, File Upload, Kbd, Stat, QR's text)?
## R5 dates and planning (hunt/r2-5; tried repairs 1-5 in repairs.diff)
- R5.1 [4,T] Event Calendar: after a mouse drag, Space makes a new event elsewhere: event-calendar ~:590 `if (h.by === 'pointer' && !it.fresh) h.led = true`.
- R5.2 [4,T] Date Range: typing goes not on from the first date's last part to the last date: date-range ~:185, in a layout effect; also languages whose date ends in the day (zh, sv).
- R5.3 [3,T] Kanban's bar lies on the columns' feet: kanban:330 pb-4 unless given.
- R5.4 [3,T] Date Range with only the first date typed opens on today: effect on open: setMonth + focus.
- R5.5 [3,T] Time Picker list: `1430` lands on 03:30: useDigits ~:262 compare without \D.
- R5.6 [3, not solved] two-digit year: 1/5/27 becomes 0027: 20yy as the year part is left (30 years back/70... take: nearest century to today), with picker.setMonth; Date Picker, Date Range, Date Input everywhere.
- R5.7 [2] Time Picker cannot be cleared with the pointer: clearLabel button as the date pickers' FOOT where not required; docs EN+TR.
- also: skipped by the hunter, look once: calendar-basic, calendar-marks, sortable-list-grid, -group, kanban-cards, event-calendar-details; Kanban card by keyboard.
## R7 chat, files, media (hunt/r2-7)
- R7.1 [4,T] demo image-cropper-dialog:40 stage height `h-[min(26rem,calc(100dvh-11.75rem))]`; say it on the page (EN+TR). Better if the cropper in a dialog fits by itself.
- R7.2 [3,N] Attachment Retry by keyboard loses the focus or jumps to ANOTHER file's Retry: :214,:278 focus the frame first (tabIndex -1, FOCUS), as Message.
- R7.3 [3] Attachment failed row: default 'Not uploaded' (:160, docs); tooltip says why when cut (:246 `failed ?`).
- R7.4 [3,N] File Upload avatar: broken picture mark of the browser: `broken` state + ref complete/naturalWidth (:671,:681); try a HEIC-like file that cannot be shown.
- R7.5 [2] Attachment tile mark 8 px too high with no ending under it (:105,:194,:200).
- R7.6 [2] GlassImage without a height: failed state shows an arc: min-h-24 only when neither height nor aspect given (:153).
- R7.7 [2] File Upload error words select-none (:411). R7.8 [2] Audio Player: k from every control (:400), docs. R7.9 [2] Questionnaire "Other" by arrows: typing goes into its field (:316).
- R7.10 [3] a menu or list that opens cut exactly at a row's end gives no sign that there is more (Video Player's options 362 of 376 px): GlassScrollBar in what opens ([data-glass-popup]) shows for a moment (about 1.2 s) once its list is ready, as a Mac's own bars do; not on boxes of the page.
## R3 menus and navigation (hunt/r2-3)
- R3.1 [5,N] submenus run out of a phone's window (Menu demo 390 px: 76 px; Action Bar 330 px; rtl; Menubar squeezed): GlassMenuSubContent: no room on either side for submenu + 22 px: a virtual anchor as wide as max(row, submenu), moved in, so UI SDK lays it over the row. Covers all.
- R3.2 [3-4,N] theme changed by a menu's own row: a pale blob closes on a dark page; changed while opening it STAYS mid-grey: glass-popup paint ~1010: `again` also when recoloured (as glass-layer:1289). One picture per theme change, none more.
- R3.3 [3,N] Floating Action Button in a low window: furthest actions out of reach: a second column beside the first (flex-wrap, max-h); useBudding only moves along y: mind it, bottom-start, bottom-center.
- R3.4 [2-4,T for Navbar] Navbar bar and Banner without WebGL2 (and before the glass draws): page sharp through the bar: clip-path makes a backdrop root: navbar:269 drop it; banner:231 only while it folds; fallback frost 3 px -> popups' 16.
- R3.5 [2,N] Command's foot cut hard in a narrow window: a hint without room goes as a whole. command ~:500
- R3.6 [1-2,N] Breadcrumb unfolding with its menu open drops the focus to the page: as Toolbar's `held`.
## R2 choosing (hunt/r2-2)
- R2.1 [5,T] GlassScrollBar left too tall when nothing scrolls any more: counts as content of a scroll box around it (Filters: empty pane scrolls): scroll-bar:82 height/width of bar and thumb '0px' when far <= 1. -> data fixer d2
- R2.2 [4,N] Filters: looking at another operator deletes the condition on Escape: (a) :623 keep the last whole filter in the draft (`was`), (b) :459 put it back, (c) :232 valueFor: between begins as [day, day], (d) :443 focus the first EMPTY input.
- R2.3 [3,T] Select (original, plain fault): long chosen label breaks in 2-3 lines: select:195 SelectValue min-w-0 truncate, gap-2.
- R2.4 [2,N] Filters Clear all: :700 list.length > 1. R2.5 [2] Filters no match: GlassEmptyState kind="search" size="sm" (:327). R2.6 [2] demo filters-views: empty state.
- R2.7 [1] ring-offset-2 white band inside the focus ring without WebGL2 in dark (Select, Color Picker, Filters, Toggle; also the originals' Button...): FOCUS of glass-parts in OURS.
## R1 fields and forms (hunt/r2-1; `node fix.cjs <script>` there builds main with tried repairs)
- R1.1 [5,T] Combobox autofilled by the browser shows the value and sends nothing, and its list opens by itself: field-list:138 onQueryChange: an input-change whose target is not the active element: find the option whose label or value equals the text (case ignored), a tick later setValue, type(null), setOpen(false).
- R1.2 [3,N] Multi Select the same (adds to the array); Tags Input takes the text as a leaving blur.
- R1.3 = R3.2 (n2). R1.4 = R2.3: SelectValue `min-w-0 truncate text-start`, gap-2.
- R1.5 [3] DECIDED YES: Combobox, Multi Select: an option's exact name typed, then Tab or a click away: it is chosen (field-list:145 onOpenChange focus-out / outside-press). Anything else still goes.
- R1.6 [2,N] Rich Text Editor disabled: toolbar capsules keep bright rims: opacity-40 on the toolbar, items not dimmed twice (:738).
- R1.7 [2,T] its long placeholder past the right margin: :727 data-empty:before:[padding-inline-end:inherit].
- R1.8 [2] long placeholder in Number, Password: text-ellipsis (:228, :332; the eye's turn of letters).
## R10 the real website (hunt/r2-10; pictures ev/, pics/)
- R10.1 [4,T] Calendar's page on a phone: card wider than its stage: src/site/doc-page.tsx:168 Stage: `max-sm:[&_[class*='--day:']]:[--day:min(2.4rem,calc((100vw-9.6rem)/7))]`; grid's flat 2.4rem (component-grid:113) too wide for 360.
- R10.2 [4,T] /docs/components phone: whole-row tiles have no side room: component-grid:115 always `px-5 sm:px-6`.
- R10.3 [4,T] Command on the page holds the wheel: glass-command:449 overscroll-contain only in a dialog.
- R10.4 [3,T] demos that are a page in a box hold the docs page: drop overscroll-contain: table-of-contents-basic:21,-pill:19,-long:18, action-bar-basic:35,-photos:32, floating-action-button-extended:25, rich-text-editor-page:29.
- R10.5 [3,T] component-grid:178 ROOM += 'resizable-panels','table'; look at the order.
- R10.6 [2-3,N] Color, Date, Date Range, Time, Emoji Picker basic demos: 13 rows of grid over the whole stage as select-search:27.
- R10.7 [2] FAB basic demo: button on the last line's words. R10.8 [2] Event Calendar basic demo: at most one overlapping pair. R10.9 [1-2] number-ticker-basic: two kinds of number in one Turkish sentence.
- R10.10 [3] Image Cropper holds the wheel for zoom: DECIDED: zoom by wheel only with Ctrl/Cmd (pinch on a trackpad is that), or once the cropper has the focus (a press in it), else the page scrolls; in a dialog as now. Docs EN+TR.
- R10.11 [2] Navigation Menu on a phone: the fade falls into the gap: something of the hidden word must show or the fade must be seen (see how Tabs/Prompt Input do).
## R4 overlays (hunt/r2-4; exact strings in patches.cjs; `PATCH=1 node run.cjs main <script>`)
- R4.1 [4,T] long file name runs out of the glass: wrap-break-word in PANE_LAYOUT dialog:114, sheet:108, popover:124, floating-window:738; wrap-anywhere on GlassTooltipContent and toast:702 (:438 too); Alert is Dialog's alert (and check glass-alert).
- R4.2 [4,T on window] Escape with a Combobox/tooltip/hover card open inside closes Floating Window or Accordion too: floating-window:681 listener that comes later; accordion:679 the same; look for every other onKeyDown Escape in the kit.
- R4.3 = R3.2 (n2). R4.4 = R7.1 (c2).
- R4.5 [3,T] Popconfirm long text in a low window: question scrolls, answers stay (:86,:163,:164,:175,:207,:223).
- R4.6 [3,T] Dialog and Alert dialog long description: it scrolls, title and answers stay.
- R4.7 [2] double click on the trigger opens and shuts Dialog/Sheet: a press on the dim within Popconfirm's TOO_SOON of opening does nothing.
- R4.8 [2,N] Select without the engine: list 96 px under a 255 px control: select:205 `data-glass-off:w-(--anchor-width)` (min-w).
- R4.9 [2] phone: closing the last toast by its cross closes a Popover open under it. A toast taller than the window cannot be scrolled.
- R7.11 [2] GlassLightboxImage whose file is missing shows the browser's torn picture
## R9 the glass (hunt/r2-9; theme.patch)
- R9.1 [4,T] a page whose colours fade as the theme changes (body transition background-color): glass keeps the old theme for good: engine:4026: after a theme change invalidateAll again on `transitionend` of background-color outside glass within 2 s.
- R9.2 [3,T] popup half = R3.2 (n2). glass-layer:1289 `(page.stale || recoloured || (!holds && ((moved && !rides) || (aged && !carried))))`.
- R9.3 [3,T in part] Switch, Progress (measured), RangeSlider, Knob, Color Picker's wells, Audio Player's voice note widen a phone's page: canvas not in a box with contain:layout: Switch:189, Progress:152, RangeSlider:274, knob:212, color-picker:320, audio-player:282, Checkbox:114, stepper:185, progress-circle:229; runtime.ts:641,:669 glassHostOf(v.canvas).
