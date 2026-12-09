> From the night the 93 were built. For the consistency pass `CONSISTENCY.md` comes first; what is said here about handoffs, trees and letters is over, the rest holds.

# Building a component for Liquid Glass UI

You are one of three builders working at the same time on one kit. Someone who puts your component next to the ones that were here before must not be able to tell who made which. Consistency beats cleverness: when you wonder how something should look, move or be named, find the component that already answers it and do the same.

The owner is asleep; nobody answers questions. Decide as the kit would, and say what you decided in your report.

## Where things are

- Your tree: `.work/trees/<a|b|c>` (the brief says which). A git worktree of the repo, already installed. Work only there, in `handoff/<your slugs>/` and `out/<your tree>/`. Never touch `~/Desktop/liquid-glass` or another tree. **No git commands that change anything** (no commit, stash, checkout, reset), no `pnpm add`, no dev servers.
- Kit: `src/components/liquid-glass/`. Demos: `src/docs/demos/`. Behaviour: `node_modules/@ui-sdk/react/dist/<name>.d.ts` (read the types and their comments; the `.js` beside it when they leave a question).
- Read first, whole: this file; the repo's `AGENTS.md` (Rules); `glass-parts.tsx`; `glass-tooltip.tsx`, `glass-textarea.tsx`, `glass-sheet.tsx`, `glass-card.tsx`, `glass-button.tsx`; and of `src/docs/content.ts` the pages `tooltip` and `textarea` (search `slug: 'tooltip'`). Then whichever existing component is nearest to yours. Do not read all of `engine.ts` or `content.ts`: search them.
- Shared files you must NOT edit: `src/docs/content.ts`, `README.md`, `AGENTS.md`, `skills/**`, `scripts/**`, `perf/**`, `glass-parts.tsx`, `engine.ts`, `glass-layer.tsx`, `dom-snapshot.ts`, `index.ts`. In another existing component you may only add an `export` or an optional prop that changes nothing for those who do not use it; name every such change in your report.

## What is glass and what is not

- **Glass is what is touched, and what opens over the page.** Buttons, fields, thumbs, bars that float, panes. What is read (a table, a list, text, a chart's lines) is plain: `INK`, `QUIET`, `LINE`, `PANEL` from `glass-parts.tsx`.
- **Never glass on glass.** Inside a glass body, controls are soft fills (`SOFT`, `ROW`), as Dialog's buttons and Menu's rows are.
- **Few hosts.** Each `GlassLayer` costs. A component that repeats (rows, cells, avatars, chips) has none per item.
- Field-like things use Input's glass (`INPUT_GLASS`, `useInputShake` of `glass-input.tsx`): 32 / 40 / 48 px for sm / md / lg, text 16px on phones. Buttons are `GlassButton` or `GlassButtonGroup`; put `asChild`/`render` on them, do not rebuild them. What opens beside a control: `useGlassPopup` (Select, Menu, Popover) or `<GlassCard {...SURFACE_CARD}>` with `POP` (Tooltip). What stands over the page: Dialog's pane (`usePaneGlass`, `PANE_GLASS`, `paneButton`).
- The `GlassLayer` is the host's first child; the host has `data-glass-host=""`; surfaces are `swell={false}`; overlays carry `data-glass-skip=""` so glass does not picture them. Never draw a light of your own.
- Round knobs and marks in a well (Checkbox, Switch, RadioGroup, RangeSlider, Progress) live in `controls/` on their own renderer: reuse their hooks (`useGlassCap`, `useGlassCanvas`) when yours is of that family.

## Motion

- The kit's motions: `POP` (small surfaces), Dialog's MOTION, `useGrow` (glass whose height follows its content), `SPRING` 0.6 s for something that lands, `EASE` 250 ms for a plain part that moves, 150 ms out. A close is always faster than an open. Do not invent curves.
- Size or place of a **glass host** written from script: `getGlassEngine().drive(step)` with `stepSpring`, and dispatch `glass-measure` (see `useGrow`) or `followGlass(root)`. Never your own `requestAnimationFrame` loop for it. If the engine is null (no WebGL2) it must still work: jump, or use CSS/Web Animations.
- Animate `transform`/`opacity` only (heights: `useGrow` or `interpolate-size`/grid rows for plain parts). Interruptible: opening while closing turns round from where it is.
- `prefers-reduced-motion`: opacity only, nothing travels. `motion-safe:` / `motion-reduce:` on every CSS move; `matchMedia` in script.

## Writing the component

- One file, named and exported as the brief says: `'use client'`, then the header comment (what it is, a small usage example, what each part is for, what UI SDK owns and what the kit owns, `Without WebGL2 …`, `COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass`), named exports and `export default`. Split a second file only for data or an algorithm.
- Imports: `react`, `@ui-sdk/react/<x>`, and relative ones inside the folder. No other package, no `@/`.
- Start from the UI SDK primitive when there is one: it owns keyboard, focus, forms, ARIA. If there is none, write the WAI-ARIA pattern in full.
- Props as the kit has them: `size` sm|md|lg, `className` on the root (your classes win; a `rounded-*` or a width of the user's replaces the default, as in Button and Input), `asChild` for a user's own element, `value` / `defaultValue` / `onValueChange` (or `open…`), `disabled`, `name`, `material`, `surface`, `tint` only where Input or Button have them. Extra native props are passed on. Every prop has a one-sentence JSDoc with its default. Works controlled and not (`useValue`).
- Words shown or read out that the component brings itself (Close, Next, Loading) are props with an English default (`closeLabel="Close"`), never fixed.
- Types: strict, no `any`, generics where the value is the user's.
- SSR: the first render on the server and in the browser are the same (no `Date.now()`, `navigator`, `localStorage` or `matchMedia` while rendering; `useSyncExternalStore` or an effect). Ids by `useId`. Effects clean up after themselves; survive StrictMode's double mount. Listeners passive where they can be.
- RTL: `ms/me/ps/pe/start/end`, arrow keys turned round. Touch: targets at least 24 px, 44 for the main ones on a phone; nothing only on hover. Safari and Firefox have everything you use, or a fallback.
- Colours: `INK`, `QUIET`, `TONE`, focus `FOCUS`. Accent is Apple's blue as `TONE.blue`; `color`/`tone` props take the kit's names. 4.5:1 for words, 3:1 for marks.
- Comments in the file's own voice: plain, short sentences on why, not what. English is simple and exact; no marketing words (seamless, elevate, beautiful, powerful…), no exclamation marks.
- Good code: the smallest thing that does all of the brief. No dead options, no copy of code that exists in the kit (export it from there).

## Demos

- `src/docs/demos/<file name without .tsx>-basic.tsx` (the hero: the thing itself, in use, nothing else) and one to three more that show what the props table cannot. `export default function Demo()`. Copy-ready user code: imports from `@/components/liquid-glass/<file>`, icons from Hugeicons (`@hugeicons/react`, `@hugeicons/core-free-icons`; check that the icon exists).
- They stand on a flat grey stage. Glass over nothing looks like nothing: where the hero is clear glass, put the Press demo's 13×7 grid behind it exactly as `glass-tooltip-basic.tsx` does. No gradients, no photos from the network; pictures are flat shapes in plain DOM or a small inline SVG data URL.
- Believable content (a trip, a team, an order), first names from many places, short. A comment above `Demo` says in two to four lines what to try and what you will see.
- It fits a phone (390 px) and is not wider than its stage. Give enough height for what opens.

## Handoff: `.work/handoff/<slug>/`

Object literals exactly as they stand in `content.ts` (open the pages `tooltip`, `textarea`, `sheet` and copy their shape, order and tone):

- `page.ts`: `{ slug, group: 'components', title: t(..), name, description: t(..), verb: t(EN, TR as in the brief), signature: t(..), hero, blocks: [ when (use 2–3, avoid 2–3 naming the right component), install, note (UI SDK, only if it uses it), h('Usage','Kullanım'), code, p, h('Examples','Örnekler'), demo + p …, h('API reference','API referansı'), props, h('Accessibility','Erişilebilirlik'), list ] },` starting with `{` and ending with `},`. Every string in English and natural, correct Turkish (sen-form, as the other pages). Component names stay English in Turkish. Escape `'`. Every prop you wrote is in the table, no prop you did not write.
- `item.ts`: `{ name: '<slug>', title: '<Export>', description: '<Verb>: …', entries: [liquid('<file>')], dependencies: ['@ui-sdk/core'] },` (`dependencies` only when it, or what it imports, uses UI SDK; any GlassButton does).
- `change.ts`: `{ kind: 'new', page: '<slug>', text: t('<Title> …', '…') },` one or two sentences.
- `meta.json`: `readme` (`| Verb | \`Export\` | what it does. Needs \`@ui-sdk/core\` and \`@ui-sdk/react\`. |`), `skillVerb` (`| Verb | the need | \`Export\` | \`slug\` |`), `skillProps` (`| \`Export\` | \`file-without-tsx\` | parts and main props |`), `agents` (one sentence for people who will change it: what it is built on, the numbers not to re-tune, what must stay), `uiSdk` (the UI SDK component it stands on, e.g. `"Tooltip"`, or `null` when the file imports none), `perf` (optional: a step line as in `perf/kit/pages.mjs`).

Never write how many components there are. Do not name Carousel (its author holds it back). You may name components of the plan (`.work/spec.cjs`) that are not built yet: they will be there.

## Checking (all of it, before you report)

From `.work/tools`:

1. `node check.cjs <tree> <slug>…` : rules and types. Must say `CHECK PASS`.
2. `node shoot.cjs <tree> <demo id>…` : each demo in light, dark, on a phone and without WebGL2, plus an audit (names, ids, overflow, small targets, contrast). Must pass; a warning you are sure is wrong goes in the report with why. **Then open every picture with Read and look at it as a designer would**: alignment, spacing on a 4 px scale, corners that run concentric, one height per row, text that wraps badly or touches, dark mode, an ugly no-WebGL look. Compare with the nearest old component (shoot its demo too). Fix, shoot again.
3. Behaviour tests you write in `out/<tree>/t-<slug>.cjs` (`module.exports = async ({ open, ok }) => { const p = await open('glass-x-basic', { phone, theme, reduced, nogl, dir }); … }`), run with `node try.cjs <tree> <file>`: mouse, every key of the pattern, touch, controlled and uncontrolled, disabled, form submission, Escape and focus return, fast repeated use, interrupted animation, empty and very long content, reduced motion (nothing travels), RTL, unmount while open. Sample the motion (positions over time) when the component moves: no jump, no frame where the glass and its content part. Run the main test in `firefox` too (third argument; `webkit` does not start on this machine: for Safari, avoid what it lacks and say in the report where you were unsure). Keep each run under a minute; run independent files side by side.
4. Screenshots of the open or moving states (`p.screenshot`), looked at with Read.

The machine is shared: at most two browsers at a time from you, close what you open, kill nothing you did not start. Never play audible sound.

## Your report (final message, under 60 lines)

Per component: files; props in one line; what you decided where the brief left room; what you changed in existing files; test results as numbers (`31 pass`); what does not work or was not verified, honestly; paths of the pictures worth looking at. No praise, no plan, no code.

## Learned on the way (from builders before you)

- White words under 15 px on blue: `PICKED` (`glass-parts.tsx`, #1e6ef4), not `TONE.blue.solid` (3.5:1). Large buttons keep the kit's blue.
- One tab stop for a row of your own controls: `useRoving` (`glass-roving.ts`). A toolbar of buttons: `GlassButtonGroup`.
- There are now: `GlassAvatar`, `GlassAvatarGroup`, `GlassChip`/`GlassChipGroup` (static, pressable, removable), `GlassSeparator`, `GlassKbd`, `GlassBreadcrumb`, `GlassPagination`, `GlassStepper`, `GlassSpinner` (`label=""` inside a control that already says it is busy). Use them instead of drawing the like again; look at the head of the file for how.
- `GlassLens` takes any options by selector (`options`); `GlassMenuItem` takes `asChild` for links; `BUTTON_FALLBACK` is Button's look before the glass draws.
- `PANEL`'s colour is solid on purpose: glass reads its tone from the colour under it, and does not see that a colour is half clear.
- Tailwind's `transition-transform` also animates `translate`: write `transition-[transform]` when `translate` follows a variable.
- In the lab, a picture of an open state is worth more than ten tests: take one of every state.
- Demos and fixtures only for your tests do not stay in `src/`.
- The form family is there: `GlassField` (Label, Hint, Error, Fieldset, Row; `orientation="horizontal"` for settings), `GlassForm`, `GlassInputGroup` (Input, Textarea, Text, Button, Separator: one body of Input's glass with controls in it), `GlassNumberInput`. A field of yours works inside GlassField with no code (UI SDK's Field context) and stands on Input Group where it holds controls. `INPUT_SIZES`, `TEXTAREA_SIZES` give the sizes.
- A list that opens out of a field: `useGlassPopup` with `<GlassPopupAnchor popup={popup} field />` as the group's glass (see `glass-input-group-menu.tsx`).
- `RadioGroup` and `RangeSlider` with `label={null}` are named by the GlassField around them.
- From the checker, bugs found so far (look for them in yours): container breakpoints come as a pair with one number (`@max-[420px]` with `@min-[420px]`, or both show between them); ids are built from the index, never from a user's `value` (spaces); never compare `child.type` (a server component's is a lazy reference); a part that closes hands its focus on; after an `await` look whether the user is still where they were, and whether you are still mounted; glass that keeps a picture of the page renews it after a scroll; a popup's anchor and its Menu mount together; `disabled` also stops dragging and dims the words; a component's own state survives its options arriving late.
- `useValue(value, initial, onChange)`: `null` is a value ("none"), `undefined` is "yours". White on `TONE.*.solid` is 2.2 to 3.6:1: marks only, no words under 24 px.
- There are now too: `GlassSkeleton` (`label=""` inside something with its own `aria-busy`), `GlassAlert`, `GlassBanner`, `GlassEmptyState` (`size="sm"` has no glass: for inside a card, a list, a table), `GlassCombobox`, `GlassMultiSelect`, `GlassListbox`, and `glass-field-list.tsx` (`GlassFieldList`, `useFieldOptions`): the list that opens out of a field, on Combobox', Select's or TriggerMenu's parts (`parts`). `useFold` of `glass-alert.tsx` folds a plain block away with its margins and the column's gap.
- A page rule that hides or changes something before the first paint from `localStorage` is an inline script that reads its key from the element (Banner's), never a flash.
- Dates: `GlassCalendar`, its inside `GlassCalendarMonths`, `GlassDatePicker`, `GlassDateRangePicker`, `glass-dates.ts` (language, today without a hydration change) and UI SDK's arithmetic (`@ui-sdk/react/date`).
- `Glyph` now has also: arrow-left, arrow-right, calendar, clock, pencil, trash, download, upload, file, retry (arrows and side chevrons turn by themselves under RTL). Draw a mark of your own only for what is not there, and say so in the report.
- Do not copy the kit from another place into your tree, and never `git checkout` a file; if you need something newer than your tree, say so in the report.
- Your own pointer handling looks at the element (`:disabled`, `data-disabled`), not only at the prop: a GlassField or a fieldset around it turns it off without the prop. Then the words dim too.
- A control that is not a native input tells the form of a change: `tellForm` in `controls/shared.ts` (UI SDK's Date Input does not).
- A glass canvas stands in a `GlassCanvas`; its host is `glassHostOf(canvas)`.
- A live message is read once: not in a live region and in a description too.
- `GlassTable`, `GlassDataTable`; `CheckboxPlain` of `controls/Checkbox.tsx` is Checkbox's look in plain DOM for rows by the hundred (`mixed` too).
- `GlassColorPicker`, `GlassRating`, `GlassTreeView` are there. Names for a value that is still moving and one that is let go: `onValueChange`, `onValueCommit`.
- `GlassFileUpload`, `GlassImageCropper`, and `glass-file.tsx` (`GlassFileThumb`, `GlassFileName`, `formatFileSize`, `fileKind`, `useFileUrl`) for whatever shows a file.
- The tools may now run side by side on one tree (each has a lab of its own).
- From the checker: an input of UI SDK's inside a GlassInputGroup is not React-controlled (`defaultValue`, see `typedInput` in `glass-field-list.tsx`), or a late render writes old text over a letter; never give UI SDK both `value` and `defaultValue` (it warns in a development build: look for `[ui-sdk]`); `--available-height` is not inherited, put it on the popup itself; try what opens inside a dialog at 375×667; day names, numbers and lists in Arabic, Persian and Thai.
- `GlassChart`, `GlassLineChart`, `GlassAreaChart`, `GlassBarChart`, `GlassDonutChart`, `GlassSparkline` (no hooks, no glass: use hundreds).
- `GlassCommand`, `GlassCommandDialog`, `GlassContextMenu`, `GlassMenubar`; `GlassPopupAnchor` takes `bare` for an anchor with no glass of its own; `matched` of `glass-field-list.tsx` marks the letters that match.
- From the checker: never `element.getAnimations()` in a loop (`document.getAnimations()` once); `group-data-*` matches an outer component of the same kind too, so where one can stand in another use `has-[>…]` or `has-[+…]`; React sends no `pointerleave` when the element under the pointer is removed; when you clone or re-render a user's element keep its `className`; two parts that each dim when disabled multiply (only the outer one dims); what is remembered under a key resets when the key changes; `{cond && 'word'}` as children is not a child.
- `GlassSortableList`, `GlassSortableGroup`, `GlassKanban`; the drag itself is `createSortable` in `glass-sortable.ts`.
- `GlassToggle`, `GlassToggleGroup` (`multiple`), `GlassSplitButton`, `GlassFloatingActionButton`, `GlassCopyButton` (`variant="soft"` inside another surface, `"text"` inline). `BUTTON_SQUARE` for an icon-only button.
- From the checker: after Escape ends a drag the click still comes when the button is let go (hold the click guard until `pointerup`; Firefox shows it); `disabled`, a new `src` or new data can arrive during a drag: end it; a form reset is not a user's change (no `tellForm`, no motion for UI SDK's reasons `reset`, `restore`, `imperative`); a `ref` in `{...rest}` is joined with your own; `NaN` is "none"; `locale` defaults to the page's (`usePageLocale` of `glass-dates.ts`); marks inside have a size of their own that an outer `[&_svg]:size-*` cannot change.
- `GlassRichTextEditor`, `GlassRichText` (shows saved HTML, cleaned), `GlassEmojiPicker`, `GlassEmojiPanel`, `GlassReactionBar`.
- `GlassPasswordInput`, `GlassPhoneInput`, `GlassOtpInput`, `GlassTagsInput`.
- `GlassNativeSelect` (`variant="soft"` for many on a page), `GlassTimePicker`, `GlassChoiceCard`, `GlassKnob`; `useRadioCap`, `useCheckCap` draw the wells.
- From the checker: UI SDK may draw a part by itself when it is given a prop (look at the DOM); a popup opened inside a row is in that row's DOM (`closest('[popover],dialog')` before a drag starts); what goes into the top layer loses its parent's scale; whatever ends a drag also tells the listeners (`null`); animated things go by key, not index; Enter in a field that is not a form's own must not submit the form around it.
- `GlassFilters` with `applyFilters`, `GlassEditableText`, `GlassSignaturePad`.
- `GlassHoverCard`, `GlassPopconfirm`, `GlassTour`; `BUTTON_SIZES` of `glass-button.tsx`.
- `GlassLightbox`, `GlassFloatingWindow`, `GlassCompareSlider`.
- From the checker: a list in a GlassPopup takes `ref={rowInSight}` (of `glass-select.tsx`) and `[overflow-anchor:none]`; when your code refuses a change the form's hidden field goes back too, and after a form reset it says what is shown; what recurses over a visitor's data has a depth limit; UI SDK's `onOpenChange` wants `details.cancel()` when `open` will stay false; a field may be off while its answer is awaited.
- `GlassNavbar`, `GlassSidebar`, `GlassNavigationMenu`; `useScrolledDown` of `glass-floating-action-button.tsx`.
- `GlassToolbar` (its tools are parts that fold into a menu), `GlassActionBar`, `GlassTableOfContents`; `FOLD` of `glass-alert.tsx` takes `content-end` when what it holds stays at the foot as it folds.
- `GlassProgressCircle`, `GlassTopLoadingBar`, `GlassStatusDot`, `GlassStat`, `GlassNumberTicker`; `GlassCounter` has `duration` and `onRest`.
- From the checker: clear glass has a 1 px line that is part of its padding (`GROUP_BODIES[size].pad`; `.tinted` where there is no line); test every control uncontrolled inside a form, its reset, and options that come late; a MutationObserver that watches children tells "other items" from "something changed inside one"; an inline-flex field in a plain block stands on a line of text and gets taller at `sm` (make the root `flex`); same prop, same meaning (`resetAfter={0}` stays).
- `GlassCollapsible`, `GlassReadMore`, `GlassScrollArea`, `GlassResizablePanels`, `GlassAspectRatio` with `GlassImage`. A half-clear background on any ancestor of a glass host is read as solid: put such a ground on a sibling.
- From the checker: remember what is open or chosen by key, never by index; try every controlled component with a parent that answers 80 ms late; Enter and Escape in a field ask `isComposing` of `@ui-sdk/core`, not the native flag alone (Safari); after a form reset write the hidden field again even if the value did not change; a one-time click guard after a drag also goes with the next press (touch sends no click); "seen" is stored only once something was shown. `isKept`, `keep` are in `glass-parts.tsx`.
- `GlassItem`, `GlassItemGroup` (swipe), `GlassTimeline`, `GlassDescriptionList`, `GlassTypography`/`GlassProse`/`GlassHeading`/`GlassText`…, `GlassCodeBlock`, `GlassInlineCode`; `glass-side-fade.ts` for what scrolls sideways with a fade.
- `GlassEventCalendar`; `GlassCalendar` takes `header={false}`.
- `GlassQrCode`, `GlassMarquee` (keep glass out of its row).
- From the checker: `disabled` with `asChild` on a link means `aria-disabled`, `tabIndex={-1}` and a prevented click, and `asChild` keeps the child's class, `onClick` and `aria-label`; `overflow-x: hidden` computes to `overflow-y: auto` (a scroll box must also be taller inside than out); an inline script that reads storage only where the state is the component's own; what is measured to fold is measured unfolded, and again when a child comes late; what is found in the browser keeps its place in the first render; a shortcut takes `layer`, or it is dead in a dialog. `usePageBody` is in `glass-parts.tsx`.
- `GlassVideoPlayer`, `GlassAudioPlayer`, `GlassVoiceInput`; `glass-media.ts` (play state, one heard at a time).
- `GlassMessage`, `GlassMessageScroller`, `GlassMarker`, `GlassAttachment`/`GlassAttachmentGroup` (`layout="strip"` in a prompt box). `:has(+ …)` on list items and an unscoped `::highlight()` restyle everything: keep them away from long lists.
- No dynamic `import()` in the kit: the site's bundler breaks on the cycle of chunks it makes.
- From the checker: run your tests once against a development build (StrictMode does nothing in the lab's production one); an element that starts hidden gets its `transition` only in the state where it comes in (Firefox plays it at mount); `onScroll` does not bubble; `getBoundingClientRect` is scaled inside a dialog that is opening (`offsetWidth` for px); `scrollIntoView` only for what was in sight.
- From the checker: `style={own} {...rest}` loses your variables when the user gives a `style` (merge them); on letting go write the change onto the newest version of the thing; edge scrolling starts from where the hand was taken and stops when the component is in sight; a local time becomes a moment with `new Date('2026-03-08T06:00')`; text that may be cut takes `dir="auto"`.
- Safari's engine can be tried here: `out/r/wk.cjs` (source `wk.swift`) opens a lab page in an off-screen WKWebView; `out/r/t-wkall.cjs`, `t-wk2.cjs` show how.
- Safari plays a keyframe set and its `reverse` out of step: write two sets.
