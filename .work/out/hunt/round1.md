# Round 1, collected (K = src/components/liquid-glass; T tried, N not tried)
## H2 pressed things (N all)
- H2.1 Timeline Load more, Stepper Next: while a promise runs GlassButton dims to 40% as if off. Keep `busy`: GlassSpinner sm over the faded word (popconfirm:182), `aria-busy:opacity-100! aria-busy:cursor-progress!`. glass-timeline.tsx:297, glass-stepper.tsx:414
- H2.2 Stepper Next: tinted, TONE.blue.solid by default unless material/bg given (rule in glass-form.tsx:312). glass-stepper.tsx:414
- H2.3 GlassButton aria-disabled: cursor pointer -> not-allowed. glass-button.tsx:98
- H2.4 Read more: md size with Code Block's turning chevron. glass-collapsible.tsx:210 as glass-code-block.tsx:335
- H2.5 File Upload avatar cross 12px pen 2 -> 10px pen 2.75 as Attachment/Toast. glass-file-upload.tsx:674
- H2.6 Voice Input cancel cross: grey disc -> bare, 16 px. glass-voice-input.tsx:636
- H2.7 pen weight 2.4/2.2 -> Glyph's own: glass-scroll-area:231, lightbox:1039, marquee:442, tree-view:618, data-table:383, floating-window:727
- H2.8 busy cursor progress: glass-form:321, questionnaire:677, split-button:154
## H3 fields (pictures and run.cjs in hunt/3; real autofill needs CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome)
- H3.1 [5, T on Input/InputGroup/Combobox] autofill paints a hard ground. One exported constant (Password's `autofill:[transition:background-color_999999s_step-end,color_999999s_step-end]`, password-input:332) in INPUT_TEXT (input-group:122), input:333, textarea:121, number-input:228, native-select ~182, otp's input, phone, tags, multi, color/other native fields; Password uses it too.
- H3.2 [4,N] words vanish on glass of another tone: Checkbox:210, Switch:213, glass-select ~175: `in-data-[glass-tone]:text-inherit!` as RangeSlider:237; descriptions Checkbox:211, Switch:214 -> QUIET as RadioGroup; glass-knob:445 `${INK}` -> `text-neutral-900 dark:text-white` (its dome follows the page, :223).
- H3.3 [4,N] a form's reset leaves Checkbox, Switch, RadioGroup, RangeSlider: controls/shared.ts:10 useSyncedState: keep first value, hear `reset` of the control's form (useReset in glass-date-picker). Then drop content.ts:6754's sentence ("give them a new key", EN+TR).
- H3.4 [3,N] read-only: what can do nothing is off, as Time/Number: date-picker:334, date-range:319 `disabled={disabled||readOnly}`; phone:288 `disabled={off||readOnly}`; FieldChevron combobox:79 takes readOnly -> disabled + opacity-40, pass at :188 and multi-select:252.
- H3.5 [3,N] `disabled` on the control itself: words do not dim: Checkbox:209, Switch:212 as RadioGroup:91; Knob's Field ~458 disabled; RadioGroup FieldLabel:122 and Select's label opacity-40.
- H3.6 [3,N] required Rating and Choice Card do not shake: useInputShake(host,true) on the roots.
- H3.7 Select's placeholder looks like a value (original): NOT DECIDED, leave; ask the owner.
- H3.8 [2,N] Native Select's chevron 2-4 px nearer the edge: ENDS end-2.5/3/3.5 -> end-3/4/4.5 and pe-* as much.
- H3.9 [1] chevron 16 px in sm fields: native-select, phone `size-3.5` -> 16.
- H3.10 [2,N] Date/Range/Time empty hints 500@60% -> 400@50%: DateSegments date-picker ~134, also the unseen hint's weight.
- H3.11 [1] questionnaire:244 `font-medium placeholder:font-normal`, :366 `placeholder:font-normal placeholder:text-current/60`; rich-text:423 the same.
- H3.12 [2] `required` for Checkbox, Switch, RadioGroup, Select, if UI SDK's part takes it (check), with props table EN+TR.
## H1 scrolling (hunt/1)
- H1.1, H1.3 done by the lead (scroll-bar finds the wrong box; x bar in rtl).
- H1.2 [5,T] wheel over listbox/tree/sortable(kanban)/rich text/event calendar/sidebar does not move the page though nothing scrolls: drop `overscroll-contain` of the vertical box on the page: listbox:208, tree-view:709, sortable-list:409 (keep x), rich-text:727, event-calendar:1354, sidebar:351. Keep in what opens over the page.
- H1.4 [4,N] Menu, Split Button (Dropdown Menu), submenus, Data Table Columns, Item, Breadcrumb, Prompt Input's menu run off a small window: MENU_SCROLLS as GlassMenuContent's default (menu ~155), drop from five callers; GlassMenuSubContent :261 the same with data-glass-list and a GlassScrollBar; GlassDropdownMenuContent too. Nothing may change while there is room.
- H1.5 [4,N] Color Picker pane in a 420 px window: as Date Picker's (max-h, INSIDE, bar). color-picker:540
- H1.6 [4,N] Navigation Menu bar too narrow: words cut with no sign: useSideFade(list, !inBar) navigation-menu:189
- H1.7 [3,N] bar lies on the last letters: Tour:532 (-mx-[22px] px-[22px]), Textarea:71-74,117 and InputGroup textarea:182, Prompt Input: the scrolling box reaches the edge and holds the room; text stays in place.
- H1.8 [3,N] Timeline row: bar through the second line: `p-1.5 pb-4` when across, margin to match. :441
- H1.9 [2,N] very long label makes a menu wider than the window: `max-w-[calc(100vw-1rem)]` on SURFACE in menu:104, dropdown-menu, select; bare text truncates.
- H1.10 [2,N] Select/Combobox groups: arrow back to the first row leaves the group's name hidden: scroll-mt-7 on the option after a name.
- H1.11 originals, plain faults: Select and Popover no max height in a very low window; Search's chips cut hard at 390 px (fade).
## H4 popups and lists (pictures in hunt/4)
- H4.1 [4,N] Event Calendar: details card off the left of the window for a multi-day bar (760-834 px): side 'bottom' when the pressed event has < 304 px free on both sides. event-calendar:1155
- H4.2 [3,T styles on Menu] = H1.4. dropdown-menu:112 with its `stretch` and `over` motions checked.
- H4.3 = H1.5 (Color Picker).
- H4.4 [3,N] Filters' several values: chosen = grey fill as hover's; as Multi Select: check at the end, semibold, no fill (LIST_ROW/ListCheck of glass-field-list). filters:326
- H4.5 [3,N] Time Picker columns and Color Picker panes: `align="start"` (time-picker ~487, color-picker:540).
- H4.6 [2,N] Filters pane title `ps-3.5`, `text-base font-semibold tracking-tight`. :506-507
- H4.7 [2,N] Toolbar plain: menu 4 px from the body: `sideOffset={8 + pad} alignOffset={-pad}`; check sm, lg, vertical. toolbar:710
- H4.8 [2] second line in opened rows 60%: command:366, navigation-menu:356,:386.
- H4.9 [1] Command's hairline under the search `bg-current/10` :442.
- H4.10 [1-2] the row one is on is semibold (Listbox, Tree, Select): Sidebar:499 `aria-[current]:font-semibold`; Item chosen, Navbar's sheet the same; names must not start to cut.
- H4.11 [2] demo glass-input-group-menu: a radio group in the menu marks the unit.
## H6 colour and type (pictures in hunt/6)
- H6.1, H6.5 -> with H3.2 (fields fixer): Checkbox:210, Switch:213 `${INK}`; descriptions `${QUIET}`; RangeSlider:238 value neutral-600/400 as QUIET.
- H6.2 [4,T by CSS] Tabs, Pagination: words follow the glass: tabs:106,108,109; pagination:131,133,134 `[[data-glass-tone=dark]_&]:text-white [[data-glass-tone=light]_&]:text-neutral-900`, the rest 400/600; on `liquid` the chosen pill's ground (pagination:142, and Tabs' own) follows the tone too.
- H6.3 [4,N] Voice Input `soft`: disc #1e6ef4 beside Send. voice-input:678
- H6.4 [4,N] Tab Bar's chosen tab #0055b3 on dark glass of a light page: tab-bar:481,490 the tone's twin (#7ac0ff / #0055b3), accent var kept.
- H6.6 NOT: blue-300 for today is on purpose (4.07 with 400 over yellow).
- H6.7 [2] Message's own reaction count in dark 3.75:1: blue-300. message:393
- H6.8 [2] Toolbar destructive red-300 -> red-400 as in menus. toolbar:525
- H6.9 [2] OTP wrong digits red-400 -> red-300 (TONE.red). otp:122
- H6.10 [2] Menu, Dropdown, Split Button: Delete without glass in dark: `dark:` red-400 (menu:180, dropdown:131, split:86) with the tone's twins.
- H6.11 [1-2] Typography marks' pens follow the glass. typography:258
- H6.12 NOT: opened lists' second line stays 60% (the original's Search).
## H5 motion (logs, pictures in hunt/5; all repairs N)
- H5.0 root: GlassSoftButton wraps its label in GlassSwap as Button does; callers that already do lose theirs (Read more, Color Picker's format, Signature Pad, Banner, Questionnaire, Copy Button). Covers 5, 7, 8. asChild and the softButton() classes: not touched. No motion on first appearance; reduced motion fades.
- H5.1 [4] Alert demo basic: 134->70 px in one frame: two alerts, open={!moved}/open={moved}. Better if GlassAlert itself carries its height when its content changes.
- H5.2 [4] Item's selected ground jumps from row to row: slides as Tree View's useHighlight (tree-view:195). useSwipe writes inline transition: mind it. item:446
- H5.3 [3] Chart: scale lines and labels jump while bars glide: transition top,left,opacity on EASE, starting:opacity-0; pictureAgain after. chart:1066
- H5.4 [3] Message reactions leave/arrive hard: useComings on the row; no double fade; row stays mounted while the last goes. message:603,390
- H5.5 Code Block Show all / less -> by H5.0. code-block:334
- H5.6 [3] CheckboxPlain's check appears before the blue: transition-opacity duration-150 on its svg. controls/Checkbox:258
- H5.7 [3] Calendar's title swaps hard and jumps: GlassSwap (calendar:517), Event Calendar's h2 (aria-live must read whole).
- H5.8 [3] Audio Player's speed: min-w-[50px] + swap. audio-player:303
- H5.9 [2] Data Table: rows from another page fade in 150 ms (not with stickyColumn).
- H5.10 [2] Kanban/Sortable List: an added row fades in, not on first render nor a drop.
- H5.11 [2] Message Retry -> Sending: data-glass-in. message:613
- H5.12 [2] File Upload's Retry and Attachment's ring `starting:opacity-0`. file-upload:463, attachment:149
- H5.13 [2] Signature Pad's name field fades. H5.14 [2] Image Cropper's grips fade (:815). H5.15 [1] useComings under reduced motion: leaving chip fades too.
## H7 geometry (hunt/7): 1 = H4.5; 4, 5 = H2.7
- H7.2 Color Picker: `align={showValue ? 'start' : 'center'}` (bare swatch stays centred). H7.3 demo event-calendar-details:39 field bg-current/10 -> /5 (FIELD_BOX's). H7.7 Calendar: 17 px under the last week, 13 at the sides: 4 px off under tbody (calendar:341), pickers too, pages still slide right. H7.8 Color Picker's HEX chevrons 14 -> 16 px (:395). [popups fixer]
- H7.6 the plus: drop strokeWidth at prompt-input:607, file-upload:545. [buttons fixer]
- H7.9 NOT (CheckboxPlain without WebGL2).
## H9 real machines (hunt/9). 1 = H3.1 (also FIELD_TEXT glass-parts:96); 3 = H1.5 (also 700x300); 4 = H1.4; 9 = H1.9
- H9.2 [4,T by CSS] bars always visible: a bright 15 px strip at the right stays undimmed behind Lightbox, Dialog, Alert, Sheet, Command dialog (UI SDK locks with `scrollbar-gutter: stable`). Tried: `html[style*=gutter]{scrollbar-gutter:auto!important}` + `html[style*=gutter] body{padding-inline-end:15px}`; use UI SDK's var(--scrollbar-width); one shared sheet; RTL, fixed headers at the right, nested dialogs, the page must not move by a pixel on open or close.
- H9.5 [3] Edge's own eye: password-input:332 `[&::-ms-reveal]:hidden [&::-ms-clear]:hidden`.
- H9.6 [2/5] forced colours: engine draws nothing while matchMedia('(forced-colors: active)'), CSS fallback stays; marks of what is chosen take Highlight/HighlightText (PICKED glass-parts:169, listbox:210, tree-view:610, sidebar:494, Tabs/Pagination highlight, Calendar, Toggle Group, Progress' fill).
- H9.7 [3] `title` boxes: Timeline's times (:411) and file names (glass-file:80): one shared GlassTooltip beside the list as Attachment (:216), only where the name is cut.
- H9.8 [2] Number Ticker prints 00,000 before it was seen: the final number in print (:~86).
- H9.10 [2] Data Table's filter: autoComplete off, spellCheck false, enterKeyHint search (:671).
- H9.11 [1] Avatar's picture draggable={false} (:203); GlassImage left. H9.12 [1] Accordion trigger select-none.
## H8 keyboard, focus, names (hunt/8; K = src/components/liquid-glass)
- H8.1 [4,T] Navigation Menu's link with a picture: ring under the picture: K/glass-navigation-menu:380 FOCUS_INSIDE -> a ring drawn over the content by after: (inset-0, rounded-[inherit], outline 2 solid #3291FF, offset -2, pointer-events-none, content '').
- H8.2 [4,N] Message: Copy has no tooltip between React and Reply: GlassMessageAction (:329) takes asChild and hands the TooltipTrigger's props on; demos message-basic:44, message-answer:63 wrap GlassCopyButton in it; comment :97; props table EN+TR.
- H8.3 [4,T] Emoji Picker: grid is a tab stop where Enter does nothing: tabIndex={-1} :615. Look for the same in every other box that scrolls and holds one tab stop already.
- H8.4 [3,N] Native Select: a mouse press leaves the ring: hold it back while the pointer brought it (Knob's data-by-hand). :205
- H8.5 [3] demos without any ring: resizable-panels-rail:27, floating-action-button-extended:25 (`outline-solid` missing), toolbar-basic:50; dead classes out of dialog-basic:49, event-calendar-details:39.
- H8.6 [3] demo action-bar-photos:44: focus ring looks like "chosen": FOCUS for focus, the choice inside or by its check.
- H8.7 [3,N] Prompt Input's / and @: English status words fixed: TriggerMenuStatus with our words, `labels`, docs EN+TR. :634,:119
- H8.8 [2] avatar beside its own name aria-hidden: demos command-fetched:15, native-select-rows:39, sidebar-basic:67, sidebar-glass:58, item-basic:32, rich-text-editor-comment:32, comment K/glass-item:12.
- H8.9 [2,N] Time Picker columns: typing 9 finds 09 (label without the leading 0; 09 still finds it) ~:278.
- H8.10 [2] Floating Action Button's menu: a letter goes to the next item that begins with it. :258
- H8.11 [2] tooltips: Video Player's Options (:758 as Control :161), Image Cropper's Rotate and Flip (:777, one shared).
- H8.12 [1] Event Calendar month that cannot create: two buttons of one name: aria-hidden on the inner. :1454
- H8.13 [1] File Upload: `${retryLabel}: ${file.name}` as Attachment. :467
- H8.14 originals: Toast's cross label from `labels.close` (:743, default Close, docs); Carousel's window named and with the kit's ring; Tab Bar demo's sr-only panels tabIndex -1.
open: Select required does not shake; group labels of Radio, Slider, Select in a disabled fieldset stay full
## H10 names, defaults, demos, docs (hunt/10). (Our 98 components have never been released: rename without an alias. The original's keep their API.)
- H10.1 [5,T] useScrolledDown (glass-parts:287): the page's scroll counts for a navbar in a scroll box of its own: after `if (!el || !box || el.contains(box)) return` add: `if (box === page) for (let own = el.parentElement; own && own !== page; own = own.parentElement) if (own.scrollHeight > own.clientHeight && /auto|scroll/.test(getComputedStyle(own).overflowY)) return`.
- H10.2 [4,N] Floating Action Button `extended` folded on arrival by the page's scroll: it stands BESIDE its box (absolute in one offsetParent with it): the same.
- H10.3 [3,N] Progress writes 64% on a Turkish page, Progress Circle and Stat %64: `locale`, usePageLocale, GlassCounter locales; docs row EN+TR. RangeSlider:238 (original) formats without the page's language: the same if its English page does not change.
- H10.4 [3] defaults that are demo words, OURS only: Progress value 64 -> 0, label 'Uploading' -> ''; RadioGroup label 'Appearance' -> '', defaultOptions out; docs rows; the demos then say their own words. Checkbox, Switch, Slider: NOT (the original's; ask the owner).
- H10.5 [3] GlassSoftButton and what is made of it: variant `danger` -> `destructive` (glass-parts:51,66,74; soft-button:21; popconfirm:181; attachment:285; demos; content.ts:1475,13834).
- H10.6 [2] GlassDatePicker, GlassDateRangePicker, GlassTimePicker, GlassKnob drop id, data-*, onBlur, title: rest props on the root, types too.
- H10.7 [2] options of Combobox, Multi Select, Phone: `end` -> `trailing` as Listbox, Tree, Sortable, Choice Card.
- H10.8 [2] demo "again" buttons one size: size="sm": skeleton-basic:80, spinner-basic:38, top-loading-bar-known:37, message-scroller-answer:50, both number-ticker demos.
- H10.9 [1] Prompt Input's own mic sentences out (:568). H10.10 [1] tree-view:466 'Nothing here'; form:344 'That did not work. Try again.'; docs defaults.
- H10.11 [1] failedLabel -> errorLabel in File Upload and Attachment.
- H10.12 [1] docs rows EN+TR: Textarea inputClassName, optics; GlassSheetDescription (as :12081); GlassSidebarMenuButton disabled, target, rel.
- extra: Select `required` does not shake; group labels of Radio, Slider, Select in a disabled fieldset stay at full strength.
evidence: shoot.cjs + pair.py; add parts after each merge
- X1 [4] glass controls in a GlassPanel on a ground of the other tone take the wrong tone (OTP cells, Toolbar): surfaceColorOf glass-layer ~935 reads the panel's CSS frost before its glass is ready? To trace after the merges.
