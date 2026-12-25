---
name: liquid-glass
description: Adds liquid glass UI to a React app with Liquid Glass UI (bilalgursen/liquid-glass). Copy-paste components drawn in WebGL2, one verb each, installed as the real files instead of re-implemented. Use when the user asks for liquid glass, glassmorphism with real refraction or Apple-style glass, on anything a screen is made of: buttons, cards, tabs, toolbars, navbars and sidebars, menus, command palettes, dialogs, sheets, popovers, tooltips, toasts and banners, forms and every kind of field (selects, comboboxes, date and time pickers, uploads, sliders, switches), tables, charts, calendars, kanban boards, chat and assistant messages, players, galleries, tours and loading states; for gooey or droplet buttons, slide to confirm / slide to pay / slide to unlock, a whole screen built from glass controls; or mentions Liquid Glass UI.
---

# Liquid Glass UI

This skill installs the kit's components, picks the right one for a need and puts them together in a screen. Each component does one thing, named by a verb, and is drawn by an engine whose look depends on exact constants.

Docs: https://liquidglass.onemorethink.dev. Every page also exists as Markdown (`/docs/<page>.md`), and `/llms-full.txt` holds all of them.

Writing a shader, restyling the glass or changing how a component moves is not this skill's: the files are installed as they are. Motion and visual polish of the page around the glass belong to the project's own conventions.

## Hard rules

1. **Install, never re-implement.** Use the shadcn command below, or copy the files from https://github.com/bilalgursen/liquid-glass/tree/main/src/components/liquid-glass byte for byte. Do not write your own shader, port the engine to another library, "simplify" it or translate identifiers.
2. **Do not edit files in `components/liquid-glass/`.** Customise only through documented props, `className` (`bg-*`, `text-*`, sizes, position) and the `--glass-tint` CSS variable.
3. **Copy how the examples call a component, not what they say.** The code in `references/components/<item>.md` is the exact source of each live demo: keep its imports, props and composition. Its headings, labels, sample data and links are placeholders: write the user's own, and never carry a demo's URL into their app.
4. **Check the stack first.** React 19, Tailwind CSS 4.1 or newer and an `@/` import alias to the source folder. The files already start with `"use client"`.

## Pick by the verb

One need, one component. They never overlap.

| Verb | Need | Use | Item |
| --- | --- | --- | --- |
| Press | One glass button, or a router link styled as one | `GlassButton` | `button` |
| Merge | One async action whose result shows on the button (Deploy → Deploying… → Deployed ✓) | `GlassActionButton` | `action-button` |
| Travel | Tabs or a segmented control with a sliding glass lens | `GlassTabs` | `tabs` |
| Navigate | A floating tab bar for the main sections of an app | `GlassTabBar` | `tab-bar` |
| Flow | A one-word "New" badge with its text flowing through glass | `GlassBadge` | `badge` |
| Drag | A deliberate action a stray tap must not trigger (Slide to send $240 → Sending… → Sent ✓) | `GlassSlideToConfirm` | `slide-to-confirm` |
| Hold | A small card of content over colour, imagery or motion (a weather widget, a now-playing card) | `GlassCard` | `card` |
| Share | Two to five related actions in one body of glass (what can be done with a message, map controls) | `GlassButtonGroup` | `button-group` |
| Slide | Picking a value on a range (volume, brightness) | `RangeSlider` | `slider` |
| Flip | An on/off setting that takes effect at once | `Switch` | `switch` |
| Tick | Choosing items in a list or a form | `Checkbox` | `checkbox` |
| Choose | One answer out of two to six, all in view, in a form | `RadioGroup` | `radio-group` |
| Fill | How far a piece of work has come (an upload, an export), or that it is under way | `Progress` | `progress` |
| Stretch | Picking one option from a list that opens out of its button | `GlassSelect` | `select` |
| Open | A few plain actions out of a button, or out of a button group's three dots | `GlassDropdownMenu` | `dropdown-menu` |
| Unfold | A little more about one control, or a few choices for it, out of the button itself | `GlassPopover` | `popover` |
| Grow | A full menu on any side: checkable options, one choice among a few, groups, shortcuts, submenus | `GlassMenu` | `menu` |
| Whisper | The name of an icon button, or a few words about a control, while the pointer rests on it | `GlassTooltip` | `tooltip` |
| Find | One field that searches several kinds of things, from sources that answer at different speeds | `GlassSearch` | `search` |
| Type | Short text in a form (a name, an email address, a code), with a clear button and a message when the value fails its check | `GlassInput` | `input` |
| Write | Text over several lines in a form (a note, a message), or a message box that grows | `GlassTextarea` | `textarea` |
| Rise | A task the whole page waits for: a short form, a rename, a question before something is deleted | `GlassDialog` | `dialog` |
| Pull | Something done beside the page and put away (filters, a cart, the details of a row), from an edge of the screen | `GlassSheet` | `sheet` |
| Expand | A short list looked at one item at a time (pills that open into cards), or questions and answers (`variant="tiles"`) | `GlassAccordion` | `accordion` |
| Arrive | News that asks nothing, or offers one way back (saved, sent, Undo), and the outcome of something that took a moment | `GlassToaster` | `toast` |
| Spin | A date or a time that is near and roughly known (send later, a reminder, a booking in the next weeks), on wheels | `GlassDateReel` | `date-reel` |
| Turn | The one step that changes the whole screen (sign in, pay, open the product): the page turns behind a band of colour | `sweepPage` | `sweep` |
| Trace | Where a page is among pages inside each other (folders, a shop, documentation) | `GlassBreadcrumb` | `breadcrumb` |
| Page | The pages of a long list or table | `GlassPagination` | `pagination` |
| Advance | A task in a few parts done in order (a checkout, a setup), or how far an order has come | `GlassStepper` | `stepper` |
| Wait | Work that cannot say how far it has come: beside a word, in a row, or one large wait | `GlassSpinner` | `spinner` |
| Meet | A person, a team or an app as a small picture, beside a name or at the head of a page | `GlassAvatar` | `avatar` |
| Gather | Several people of one thing where there is no room for a list: a table cell, the head of a card | `GlassAvatarGroup` | `avatar-group` |
| Tag | A state in a list, filters that can be on together, chosen things that can be taken off | `GlassChip` | `chip` |
| Part | A line between two parts, between facts in a row, or "or" between two choices | `GlassSeparator` | `separator` |
| Key | A shortcut or a key, beside what it does or in a line of text | `GlassKbd` | `kbd` |
| Ask | A label, a hint or an error for any control, a row of settings, a group of fields under one name | `GlassField` | `field` |
| Submit | A whole form: checks, a wait while it is sent, messages from the server under their fields | `GlassForm` | `form` |
| Join | A field with something to press in it (copy, show, a unit), or a textarea with a bar of controls | `GlassInputGroup` | `input-group` |
| Step | An amount changed by steps or typed: guests, a quantity, a price, a weight | `GlassNumberInput` | `number-input` |
| Stand in | Content whose shape is known before it is there: a card, a profile, table rows | `GlassSkeleton` | `skeleton` |
| Warn | Something to know on the page itself: a failed payment, a state that lasts | `GlassAlert` | `alert` |
| Announce | News for everybody across the page: a launch, an outage, a trial that ends | `GlassBanner` | `banner` |
| Invite | A page, a table or a search with nothing in it | `GlassEmptyState` | `empty-state` |
| Pick | One value out of a long list, found by typing; options from a server | `GlassCombobox` | `combobox` |
| Collect | Several values out of a list, kept in one field | `GlassMultiSelect` | `multi-select` |
| List | A choice that stays in view: folders in a sidebar, a two-pane picker | `GlassListbox` | `listbox` |
| Date | Choosing days where a month is in view: one, several, a range, with marks under them | `GlassCalendar` | `calendar` |
| Set | A date in a form (typed or picked), with a time or without | `GlassDatePicker` | `date-picker` |
| Span | From one day to another: a stay, a trip, the period of a report | `GlassDateRangePicker` | `date-range-picker` |
| Tabulate | Figures or facts to read in rows and columns | `GlassTable` | `table` |
| Sort | Rows to sort, filter, choose, open or page through | `GlassDataTable` | `data-table` |
| Mix | Any colour, chosen by hand or pasted: a label, a brand, a drawing | `GlassColorPicker` | `color-picker` |
| Rate | How good something was, asked or shown | `GlassRating` | `rating` |
| Branch | Things inside things: files in folders, an outline, groups to tick | `GlassTreeView` | `tree-view` |
| Drop | Files or one picture from the visitor, sent at once or with a form | `GlassFileUpload` | `file-upload` |
| Crop | The part of a picture that shows: an avatar, a cover | `GlassImageCropper` | `image-cropper` |
| Plot | Numbers over time, sizes to compare, parts of a whole, or a trend beside a figure | `GlassLineChart`, `GlassAreaChart`, `GlassBarChart`, `GlassDonutChart`, `GlassSparkline` | `chart` |
| Summon | Everything the app can do, from the keyboard, under ⌘K | `GlassCommand` | `command` |
| Point | What can be done with the thing under the pointer, on a right click or a long press | `GlassContextMenu` | `context-menu` |
| Preside | All the commands of an app by kind, along its top: File, Edit, View | `GlassMenubar` | `menubar` |
| Reorder | An order the visitor decides, or things that go from one list to another | `GlassSortableList` | `sortable-list` |
| Board | Work that goes through stages: tasks, orders, applications | `GlassKanban` | `kanban` |
| Pin | The state of a tool or of the thing beside it, on or off: mute, pin, favourite | `GlassToggle` | `toggle` |
| Mode | How something is set: bold and italic together, or left, centre, right or none | `GlassToggleGroup` | `toggle-group` |
| Split | One usual action with a few variations of the same: send, send later | `GlassSplitButton` | `split-button` |
| Float | The one thing people come to a screen to do, always in reach at a corner, or two to five ways of it | `GlassFloatingActionButton` | `floating-action-button` |
| Copy | A link, a code or an address to copy, with the result shown where it was pressed | `GlassCopyButton` | `copy-button` |
| Compose | A text with form: a post, a report, a comment with links | `GlassRichTextEditor` | `rich-text-editor` |
| React | An emoji for a text, a thing or a message | `GlassEmojiPicker`, `GlassReactionBar` | `emoji-picker` |
| Hide | A password: signing in, or choosing a new one | `GlassPasswordInput` | `password-input` |
| Call | A telephone number, of any country or of a few | `GlassPhoneInput` | `phone-input` |
| Verify | A one-time code, a PIN, a short number of fixed length | `GlassOtpInput` | `otp-input` |
| Label | Several words of the visitor's own: tags, names, addresses | `GlassTagsInput` | `tags-input` |
| Defer | A long list on phones, a form without script, or many selects on one page | `GlassNativeSelect` | `native-select` |
| Clock | A time in a form (typed or picked), from the hours you offer or to the minute | `GlassTimePicker` | `time-picker` |
| Compare | A few choices weighed against each other: plans, deliveries, layouts, extras | `GlassChoiceCard` | `choice-card` |
| Dial | Many values side by side, or one that is turned in life too (a volume, an oven) | `GlassKnob` | `knob` |
| Narrow | A list or a table narrowed by conditions the visitor builds (field, operator, value) | `GlassFilters` | `filters` |
| Rename | A title, a name or a note that is read, and changed in place | `GlassEditableText` | `editable-text` |
| Sign | A signature written by hand, for a form or to keep | `GlassSignaturePad` | `signature-pad` |
| Peek | A look at a person, a place or a document behind a link | `GlassHoverCard` | `hover-card` |
| Make sure | A small question before something that is hard to take back: delete a row, send | `GlassPopconfirm` | `popconfirm` |
| Guide | Showing a new screen on the first visit, step by step | `GlassTour` | `tour` |
| Enlarge | A closer look at pictures: a gallery, a product, a video over the page | `GlassLightbox` | `lightbox` |
| Hover | Something kept at hand, or going on, while the page is used: an inspector, a call | `GlassFloatingWindow` | `floating-window` |
| Reveal | Before and after: two versions of one picture, or of one screen | `GlassCompareSlider` | `compare-slider` |
| Lead | The top of a site: its name, its sections, the one thing to do | `GlassNavbar` | `navbar` |
| Dock | The navigation of an app with many places to go, down its side | `GlassSidebar` | `sidebar` |
| Explore | A site's sections with more pages behind them than a bar has room for (Products ▾) | `GlassNavigationMenu` | `navigation-menu` |
| Equip | Many tools in groups, in a row that has to fit any width: a text editor, a board, a message | `GlassToolbar` | `toolbar` |
| Act on | Actions on several chosen things, or on changes not saved yet, while there are any | `GlassActionBar` | `action-bar` |
| Follow | The headings of a long text and which one is being read | `GlassTableOfContents` | `table-of-contents` |
| Ring | How far something has come where a bar has no room, or a goal and how much of it is done | `GlassProgressCircle` | `progress-circle` |
| Rush | Going from page to page, or anything else the whole page waits for | `GlassTopLoadingBar` | `top-loading-bar` |
| Signal | The state of a thing in a row, a table or a header (a service, a deploy) | `GlassStatusDot` | `status-dot` |
| Measure | The few figures a page is opened for, with how they have changed | `GlassStat`, `GlassStatGroup` | `stat` |
| Count | A number that makes a show of itself on a landing page, or the time left to a day | `GlassNumberTicker` | `number-ticker` |
| Fold | One thing to show or put away: details, more settings, the rest of a long text | `GlassCollapsible` | `collapsible` |
| Scroll | A list or a text longer than its place, a strip of cards that goes on past the side | `GlassScrollArea` | `scroll-area` |
| Divide | A list beside its detail, an editor's panes: places whose sizes are the visitor's | `GlassResizablePanels` | `resizable-panels` |
| Frame | A picture, a video or a map whose place must not jump while it loads | `GlassAspectRatio` | `aspect-ratio` |
| Present | A row for a setting, a file, a person or a message, alone or in a list | `GlassItem` | `item` |
| Recount | What happened and when: an order on its way, a history, a plan | `GlassTimeline` | `timeline` |
| Detail | The facts about one thing: an order, a booking, a profile | `GlassDescriptionList` | `description-list` |
| Read | An article from Markdown or a CMS, or the headings, quotes, marks and links of a page | `GlassTypography` | `typography` |
| Quote | Code, a command or a change to show and to copy | `GlassCodeBlock` | `code-block` |
| Plan | Appointments with a time and a length, to look at or to move by hand | `GlassEventCalendar` | `event-calendar` |
| Scan | A link, a ticket or a Wi-Fi network for a phone's camera, on the screen or on paper | `GlassQrCode` | `qr-code` |
| Stream | Logos, quotes or news that pass by without end | `GlassMarquee` | `marquee` |
| Watch | A video to be watched, with captions and full screen; or a live picture | `GlassVideoPlayer` | `video-player` |
| Listen | A voice message, a recording, a song | `GlassAudioPlayer` | `audio-player` |
| Speak | A voice message, or speaking into a field | `GlassVoiceInput` | `voice-input` |
| Say | A chat message, an assistant's answer as it is written, a typing indicator, a comment | `GlassMessage` | `message` |
| Keep up | The scrolling box of a chat or an assistant, with older messages to load and new ones to jump to | `GlassMessageScroller` | `message-scroller` |
| Mark | A day between messages, where the unread ones begin, somebody who joined | `GlassMarker` | `marker` |
| Attach | Files and pictures in a message, or over the field one is writing in | `GlassAttachment` | `attachment` |
| Prompt | The message box of an assistant or a chat with files, tools or models | `GlassPromptInput` | `prompt-input` |
| Inquire | A few questions one at a time: an assistant that has to know, an onboarding | `GlassQuestionnaire` | `questionnaire` |
| Explain | An assistant's reasoning, tool calls and sources, and citations in its answer | `GlassTrace` | `trace` |
| — | All of them, the controls included | — | `liquid-glass` |

### When two come close

- **A choice.** Two to five short words that switch a view → `GlassTabs`. An answer in a form → `RadioGroup`, or `GlassChoiceCard` where each needs a line, a price or a picture. Folded away → `GlassSelect`; found by typing or fetched → `GlassCombobox`; several → `GlassMultiSelect`; words in no list → `GlassTagsInput`. A long list on phones, or a select in every row → `GlassNativeSelect`. Always in view → `GlassListbox`; things inside things → `GlassTreeView`.
- **On or off.** A setting → `Switch`. An answer sent with a form → `Checkbox`. The state of a tool → `GlassToggle`, of several → `GlassToggleGroup`. A filter → a `GlassChip` that is `pressed`; conditions the visitor builds → `GlassFilters`.
- **Actions.** One → `GlassButton`. A few on one thing → `GlassButtonGroup`. One with variations → `GlassSplitButton`. Many tools, at any width → `GlassToolbar`. On what is chosen → `GlassActionBar`. The one a screen is for, wherever it is scrolled → `GlassFloatingActionButton`.
- **Places.** A site → `GlassNavbar`, with a `GlassNavigationMenu` in it where sections have pages behind them. An app → `GlassSidebar`, or `GlassTabBar` for three to five sections on a phone. What is above this page → `GlassBreadcrumb`; what is in it → `GlassTableOfContents`. Commands are not places: `GlassMenubar`, or `GlassCommand` under ⌘K. `GlassSearch` finds a thing, `GlassCommand` does one.
- **News.** It may go by itself → `toast()`. It stays beside what it is about → `GlassAlert`. It is for everybody, across the page → `GlassBanner`. It is about one field → `GlassFieldError`. There is nothing here → `GlassEmptyState`.
- **A wait.** On the button that was pressed → `GlassActionButton`, `GlassFormSubmit`. Its shape is known → `GlassSkeleton`. It says how far it is → `Progress`, or `GlassProgressCircle` where a bar has no room. The next page → `GlassTopLoadingBar`. None of these → `GlassSpinner`. One of them for one wait.
- **Many things.** To read → `GlassTable`. To sort, filter, choose → `GlassDataTable`. To open or act on → `GlassItem`s in a `GlassItemGroup`. In the visitor's order → `GlassSortableList`; through stages → `GlassKanban`. What happened → `GlassTimeline`; what is planned, by the hour → `GlassEventCalendar`. The facts about one thing → `GlassDescriptionList`.
- **A date.** In a form → `GlassDatePicker`, `GlassDateRangePicker`, `GlassTimePicker`. Always in view → `GlassCalendar`. Near and roughly known, on a phone → `GlassDateReel`.
- **A number.** Typed or stepped → `GlassNumberInput`. Roughly, on a range → `RangeSlider`; many side by side → `GlassKnob`. Shown → `GlassStat`; over time → `GlassLineChart`; to be proud of on a landing page → `GlassNumberTicker`.
- **Text.** One line → `GlassInput`; with something to press in it → `GlassInputGroup`. Several lines → `GlassTextarea`; with headings and links → `GlassRichTextEditor`. Read, and changed where it stands → `GlassEditableText`.
- **Put away.** One thing → `GlassCollapsible`. A set, opened one at a time → `GlassAccordion`.
- **A conversation.** `GlassMessageScroller` holds `GlassMessage`s, with a `GlassMarker` for a day and `GlassAttachment`s for files.

## Install

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/<item>.json
```

Keep the CLI's version as written here, never `@latest`.

You have no terminal to answer it in, and unanswered it stops without adding anything. So in a project without a `components.json` run `npx shadcn@4.24.1 init -d` first, and end every `add` with `--overwrite`, also when you add a component later: items share files, and all of the kit's have to be of one version. They are never edited here, so nothing is lost.

Most take their behaviour from UI SDK and need `@ui-sdk/core` and `@ui-sdk/react`, which the install adds. UI SDK is in beta: keep the exact versions it adds. The rest have no npm dependencies, `badge`, `card`, `chip`, `table`, `alert`, `skeleton`, `kanban` and `typography` among them; the component's page says which.

The project needs React 19, Tailwind CSS 4.1 or newer with its reset (Preflight) and no prefix, and an `@/` alias. In a JavaScript project set `"tsx": true` in `components.json` first: the files are TypeScript. Its own rules for plain elements (`button`, `p`, `svg`) belong in `@layer base`: outside a layer they win over the kit's classes. Under a Content Security Policy it needs `style-src 'unsafe-inline'` and `img-src data: blob:`. In Next.js with Cache Components, `GlassDatePicker`, `GlassDateRangePicker` and `GlassDateReel` go in a `<Suspense>`, and so does whatever of yours reads the clock as it renders (`Date.now()`, as in Number Ticker's `until` example).

The files come under two lines, `/* eslint-disable */` and `// @ts-nocheck`, so that the project's linter and compiler options leave them alone: keep both. Files copied by hand have neither: leave the folder out in the linter's configuration (ESLint: `globalIgnores(['components/liquid-glass/**'])`). The project's own code is still checked against their props.

An item brings every file it is made of (Data Table brings Input, Menu and Pagination), and items share files. After an update, add every item the app has again.

An example may use more than its own component: another one, or an icon set. Its page then says so, with the command, under the install command ("The code on this page also uses…") or under the example itself. Run that too when you copy the example.

## Import from the component's own file

Each comes from the file named here: `import { GlassButton } from '@/components/liquid-glass/glass-button'`. The index (`@/components/liquid-glass`) ships with the whole kit only (`liquid-glass.json`): in a project that has single components it is not there.

| Component | Import from | Parts and main props |
| --- | --- | --- |
| `GlassButton` | `glass-button` | `material` (`clear` \| `tinted`), `size`, `icon`, `iconPosition`, `tint`, `asChild` |
| `GlassActionButton` | `glass-action-button` | `onAction`, `pendingLabel`, `successLabel`, `resetAfter`, `size`, `sweep` (`true` or `{ change, from, colors }`: its success turns the whole page, as `sweepPage` does) |
| `GlassTabs` | `glass-tabs` | `options`, `value`, `onValueChange`, `aria-label`, `size` |
| `GlassTabBar` | `glass-tab-bar` | `items` (`value`, `label`, `icon`, `disabled`), `aria-label`, `value` / `defaultValue`, `onValueChange`, and a `GlassTabBarPanel` for each value as `children` |
| `GlassSlideToConfirm` | `glass-slide-to-confirm` | `children` (the instruction, a string), `onConfirm`, `pendingLabel`, `successLabel`, `errorLabel`, `fillClassName`, `size` |
| `GlassCard` | `glass-card` | `surface` (`frosted`, or `clear` for sharp glass), `tintAmount` (`clear` `default` `tinted`, 0–1), `tintColor` (its opacity is the strength), `adaptive`, `live` when something moves behind it, `material` |
| `GlassButtonGroup` | `glass-button-group` | `GlassButtonGroupItem`, `GlassButtonGroupSeparator`, `GlassButtonGroupText`; `orientation`, `size`, `material`, `disabled` |
| `RangeSlider` | `controls/RangeSlider` | `value`, `onChange`, `min`, `max`, `step`, `label`, `size` |
| `Switch` | `controls/Switch` | `checked`, `onChange`, `label`, `size` |
| `Checkbox` | `controls/Checkbox` | `checked`, `onChange`, `label`, `size` |
| `RadioGroup` | `controls/RadioGroup` | `options` (`value`, `label`, `description`, `disabled`), `value`, `onChange`, `label`, `direction`, `size`, `color` |
| `Progress` | `controls/Progress` | `value`, `max`, `label`, `indeterminate`, `showValue`, `size`, `color` |
| `GlassSelect` | `glass-select` | `label`, `options` (`group`), `value`, `onValueChange`, `placeholder`, `search`, `empty` |
| `GlassDropdownMenu` | `glass-dropdown-menu` | `GlassDropdownMenuTrigger` (`asChild`), `GlassDropdownMenuContent`, `GlassDropdownMenuItem` (`onSelect`, `destructive`), `GlassDropdownMenuSeparator` |
| `GlassPopover` | `glass-popover` | `GlassPopoverTrigger`, `GlassPopoverContent` (`over`, `align`), `GlassPopoverTitle`, `GlassPopoverDescription`, `GlassPopoverClose` (`variant="solid"`, `onClick`) |
| `GlassMenu` | `glass-menu` | `GlassMenuTrigger`, `GlassMenuContent` (`side`, `align`), `GlassMenuItem` (`onSelect`, `destructive`, `shortcut`), `GlassMenuCheckboxItem` (`value`, `checked`, `onCheckedChange`), `GlassMenuRadioGroup` + `GlassMenuRadioItem`, `GlassMenuGroup` + `GlassMenuLabel`, `GlassMenuShortcut`, `GlassMenuSeparator`, `GlassMenuSub` + `GlassMenuSubTrigger` + `GlassMenuSubContent` |
| `GlassTooltip` | `glass-tooltip` | `delay`, `type`, `shortcut`, `toggleable`; `GlassTooltipTrigger` (a `GlassButton`; `asChild`), `GlassTooltipContent` (`side`, `align`), `GlassTooltipShortcut` |
| `GlassSearch` | `glass-search` | `label`, `layers` (`{ value, label, icon, items?, search? }[]`), `onAction(item, layer)`, `placeholder`, `layersAfter` |
| `GlassInput` | `glass-input` | UI SDK's `Field` and `FieldLabel` around it; `size`, `start`, `end`, `clearable`, `clearLabel`, `shake`, `value` / `defaultValue` / `onValueChange`, `controller`, `material`; `GlassInputError` (`match`, `hideAfter`, `onShownChange`) right after it, one per message |
| `GlassTextarea` | `glass-textarea` | As `GlassInput`, `GlassInputError` included, without `start`, `end` and the clear button; `rows`, `maxRows`, `submitShortcut` (`enter`, `mod+enter`), `onSubmit` |
| `GlassDialog` | `glass-dialog` | `GlassDialogTrigger` (a `GlassButton`; `asChild`), `GlassDialogContent` (`dim`, `inline`), `GlassDialogIcon`, `GlassDialogTitle`, `GlassDialogDescription`, `GlassDialogFooter` (`stack`), `GlassDialogClose` (`variant="solid"` or `"destructive"`, `value`, `onClick`, `type="submit"`); `alert`, `createDialogController()`, `createAlertDialogController()`, `createConfirm()` |
| `GlassSheet` | `glass-sheet` | `side`, `snapPoints`, `modal`; `GlassSheetTrigger` (a `GlassButton`; `asChild`), `GlassSheetContent` (`grabber`, `dim`), `GlassSheetTitle`, `GlassSheetDescription`, `GlassSheetBody` (what scrolls), `GlassSheetFooter`, `GlassSheetClose` (`variant="solid"` or `"destructive"`) |
| `GlassAccordion` | `glass-accordion` | `GlassAccordionList`, `GlassAccordionItem` (`value`), `GlassAccordionTrigger`, `GlassAccordionContent`, `GlassAccordionPrevious`, `GlassAccordionNext`, `GlassAccordionClose`; `variant`, `defaultValue` / `value` (lists), `multiple`, `collapsible`, `hiddenUntilFound` |
| `GlassToaster` | `glass-toast` | `GlassToaster` once near the root (`side`, `align`, `maxVisible`, `gather`, `title`, `labels`, `expanded`, `toaster`), then `toast()`, `toast.success` / `.info` / `.warning` / `.error` / `.loading`, `toast.promise()`, `toast.update()`, `toast.dismiss()`; `createToaster()`; for a toast of your own: `GlassToast` (`icon`), `GlassToastTitle`, `GlassToastDescription`, `GlassToastAction`, `GlassToastClose` |
| `GlassDateReel` | `glass-date-reel` | `mode` (`datetime`, `date`, `time`), `value` / `defaultValue` / `onValueChange` (ISO strings), `min`, `max`, `minuteStep`, `hourCycle`, `locale`, `unavailable`, `controller`, `name`; a Field's label or `aria-label` names it |
| `sweepPage` | `glass-sweep` | A function: `sweepPage({ ...sweepFrom(control), work, change })` returns `false` when nothing can play (then call `change` yourself); `from` (`top`, `bottom`, `left`, `right`, `center`), `colors` (four hex from the back of the band's wake to its front: deep, vivid, light, pale; or `null`, the kit's palette); `pullPage(slider)` before a Slide to Confirm's sweep; defaults on `SWEEP` |
| `GlassBreadcrumb` | `glass-breadcrumb` | `maxItems`, `variant` (`plain`, `glass`), `size`, `moreLabel`; `GlassBreadcrumbItem` (`href`, `icon`, `asChild` for a router's link); the last item is the page itself |
| `GlassPagination` | `glass-pagination` | `pages` or `total` and `pageSize`, `page`, `defaultPage`, `onPageChange`, `getHref` (real links), `siblings`, `size`, `summary`, `pageLabel` |
| `GlassStepper` | `glass-stepper` | `steps` (`value`, `label`, `description`, `done`, `error`, `disabled`), `value`, `onValueChange`, `orientation`, `linear`, `size`, `color`; `GlassStepperPanel` (`value`, `keepMounted`), `GlassStepperNext` (`onClick` may return `false` to stay) and `GlassStepperPrevious` (GlassButtons) |
| `GlassSpinner` | `glass-spinner` | `variant` (`strokes`, `drop`), `size` (`xs` to `xl`), `label`, `showLabel`, `delay` |
| `GlassAvatar` | `glass-avatar` | `name`, `src`, `size` (`xs` to `2xl`), `shape` (`circle`, `rounded`), `status`, `statusLabel`, `badge`, `badgeLabel`, `color`, `variant` (`plain`, or `glass` for one large one), `imageProps`; `aria-hidden` beside the name in print |
| `GlassAvatarGroup` | `glass-avatar-group` | `max`, `total`, `size`, `shape`, `spread`, `onMoreClick`, `moreLabel`; its children are `GlassAvatar`s, or links around one with an `aria-label`; give it an `aria-label` |
| `GlassChip` | `glass-chip` | `tone`, `size`, `dot`, `icon` (or a `GlassAvatar`), `pressed` / `defaultPressed` / `onPressedChange` (filters), `onRemove`, `removeLabel`, `disabled`; `GlassChipGroup` (`size`, an `aria-label`) wraps them, moves the focus with the arrow keys and slides the rest when one goes |
| `GlassSeparator` | `glass-separator` | `orientation`, `variant` (`plain`, `glass`), `inset`, `decorative`; its children are the word or the icon in the middle |
| `GlassKbd` | `glass-kbd` | `keys` (`mod+shift+k`, as `useShortcut` takes them), `size` (`sm`, `md`), `listen`, `label`; children for one cap of your own |
| `GlassField` | `glass-field` | `GlassFieldLabel` (`optional`), `GlassFieldHint`, `GlassFieldError` (`match`), `GlassFieldset` + `GlassFieldsetLegend`, `GlassFieldRow`; `name`, `orientation="horizontal"`, `invalid`, `disabled`. Inside it: `label=""` on Switch and Checkbox, `label={null}` on RadioGroup and RangeSlider |
| `GlassForm` | `glass-form` | `onSubmit(values, event)` (a Promise keeps it pending; return or reject with `{ name: message }`), `onSubmitError`, `summary`; `GlassFormSubmit` (`pendingLabel`, `successLabel`), `GlassFormReset`, `GlassFormMessage` (`sent`, `failed`) |
| `GlassInputGroup` | `glass-input-group` | `GlassInputGroupInput`, `GlassInputGroupTextarea` (`rows`, `maxRows`), `GlassInputGroupText`, `GlassInputGroupButton` (`px-0` for an icon, `asChild`), `GlassInputGroupSeparator`; `size`, `disabled`, `shake`; inside a `GlassDropdownMenu` the list swells out of the field |
| `GlassNumberInput` | `glass-number-input` | `value` / `defaultValue` / `onValueChange` (number or null), `min`, `max`, `step`, `format` (Intl options), `layout` (`split`, `stacked`), `size`, `decrementLabel`, `incrementLabel`, `name` |
| `GlassSkeleton` | `glass-skeleton` | `shape` (`text`, `circle`, `block`), `lines`, `loading` with children (they take its place), `fallback` (a skeleton of your own, made of others), `label` (said once; `""` in a table that says so itself) |
| `GlassAlert` | `glass-alert` | `tone`, `variant` (`plain`, `glass`), `title`, children (the text), `actions` (`GlassAlertAction`, with `asChild` for a link), `icon`, `dismissible`, `open` / `defaultOpen` / `onOpenChange`, `closeLabel` |
| `GlassBanner` | `glass-banner` | children, `action` (`GlassBannerAction`, with `asChild` for a link), `messages` and `interval` (they take turns), `tone` (flat colour in place of glass), `side`, `sticky`, `dismissible`, `storageKey`, `open` / `defaultOpen` / `onOpenChange`; first in the page, or last with `side="bottom"` |
| `GlassEmptyState` | `glass-empty-state` | `kind` (`empty`, `search`, `error`, `offline`, `done`: the mark and the role), `size` (`sm` in a card, a table or an open list, plain, also on glass), `title`, children (the text), `actions` (`GlassEmptyStateAction`, `variant` `solid` or `quiet`, `asChild`), `icon`, `art`; it has no words of its own |
| `GlassCombobox` | `glass-combobox` | `options` (`value`, `label`, `description`, `icon`, `group`, `keywords`, `disabled`) or `loadOptions(query, signal)`, `value` / `onValueChange` (`null` for none), `allowCustom`, `empty`, `clearLabel`, `size`; name it with `GlassField` or `aria-label`. A field of your own with a list: `GlassFieldList` and `useFieldOptions` (`glass-field-list`) |
| `GlassMultiSelect` | `glass-multi-select` | `options` or `loadOptions` as `GlassCombobox`, `value` / `onValueChange` (an array), `selectAll`, `max` (`maxLabel`), `summary` (a count in place of the chips), `size`; name it with `GlassField` or `aria-label` |
| `GlassListbox` | `glass-listbox` | `options` (`value`, `label`, `description`, `icon`, `trailing`, `group`, `disabled`), `value` / `onValueChange` (`null` for none, an array with `multiple`), `activation="manual"` for a list to tick, `size`, `variant="glass"`; name it with `aria-label`; its height is a class (`h-80`) |
| `GlassCalendar` | `glass-calendar` | `mode` (`single`, `multiple`, `range`), `value` as `"2026-10-16"` strings, `months`, `min`, `max`, `unavailable`, `minDays`, `marks` (`{ date, tone, label }`), `weekNumbers`, `variant="plain"` inside another surface; date helpers in `glass-dates` and `@ui-sdk/react/date` |
| `GlassDatePicker` | `glass-date-picker` | `value` (`"2026-10-16"`, or `"2026-10-16T09:00"` with `withTime`), `presets` (`{ label, value: (today) => day }`), `min`, `max`, `unavailable`, `name`, `size`, Calendar's `marks` and `weekNumbers`; label and errors by `GlassField` |
| `GlassDateRangePicker` | `glass-date-range-picker` | `value` (`["2026-10-16", "2026-10-20"]` or `null`), `presets` (`{ label, value: (today) => [first, last] }`), `minDays`, `maxDays`, `min`, `max`, `unavailable`, `nights`, `startName` and `endName`, `months` |
| `GlassTable` | `glass-table` | `GlassTableHeader`, `Body`, `Footer`, `Row` (`selected`), `Head` (`numeric`, `scope`), `Cell` (`numeric`, `label`), `Caption`; on the table `density` (`compact` 36, `default` 44, `relaxed` 52 px), `variant` (`panel`, `bare`), `stickyHeader` (give it a height: `max-h-96`), `stickyColumn`, `stack` (cards under 520 px, give each cell a `label`) |
| `GlassDataTable` | `glass-data-table` | `columns` (`accessor`, `header`, `cell`, `sortable`, `align`, `width`, `hideable`, `id`; keep the array the same between renders), `data`, `rowId`; one prop each: `filterable`, `selectable` with `selectionActions(ids, clear)` (GlassButtonGroupItems), `pageSize`, `resizable`, `detail(row)`; state yours or its own: `sort`, `filter`, `page`, `selected`, `hiddenColumns` (`default…`, `on…Change`); `loading`, `empty`, `manual` + `total`, `toolbar`, `labels`, `locale`; and GlassTable's `density`, `stickyHeader`, `stickyColumn`, `stack` |
| `GlassColorPicker` | `glass-color-picker` | `value` (any CSS colour) / `onValueChange` (hex, while it moves) / `onValueCommit` (once, to save), `alpha={false}` for opaque colours only, `swatches`, `format`, `size`, `showValue={false}` for a bare disc; `GlassColorPanel` is the pane without its button. In a GlassField, or with an `aria-label` |
| `GlassRating` | `glass-rating` | `value` / `defaultValue` / `onValueChange` (number, `null` for none), `max`, `allowHalf`, `clearable`, `readOnly` with `count`, `size`, `icon`, `tone`, `required`, `name`; named by `aria-label` or a GlassField |
| `GlassTreeView` | `glass-tree-view` | `items` (`value`, `label`, `icon`, `openIcon`, `trailing`, `children`, `disabled`), `value` / `onValueChange` (`null` for none, an array with `multiple`), `checkboxes` with `multiple`, `defaultExpanded`, `loadChildren`, `onMove` with `moveTreeItem`, `onRename` with `renameTreeItem`, `renaming`, `size` (`sm` by default), `variant="glass"`; name it with `aria-label`; its height is a class (`h-80`) |
| `GlassFileUpload` | `glass-file-upload` | `upload(file, { signal, onProgress })` returns a promise (leave it out and give `name`: the form sends the files), `onUploaded`, `accept`, `multiple`, `maxFiles`, `maxSize`, `validate`, `variant` (`well`, `button`, `avatar` with `src`), `size`, `hint`, `list`, `pasteTarget`, `dropTarget`, `value` / `onValueChange` (`File[]`); for rows of your own `GlassFileThumb`, `GlassFileName`, `formatFileSize`, `fileKind` of `glass-file` |
| `GlassImageCropper` | `glass-image-cropper` | `src` (a File or an address), `aspect` (`free` or a number), `shape` (`rect`, `round`), `ref` with `getCropped({ type, quality, width })` (a promise of a File), `maxZoom`, `minWidth`, `crop` / `onCropChange`, `controls`, `controller`, `stageClassName` |
| `GlassChart` | `glass-chart` | `GlassLineChart`, `GlassAreaChart`, `GlassBarChart` (all GlassChart with its `mark`): `data`, `series` (`key`, `label`, `tone` or `color`), `x` (a field or a function: a name, a number, `2026-10-16` or a Date), `stacked`, `horizontal`, `curve`, `format` (Intl options or a function), `xFormat`, `min`, `max`, `height`, `legend`, `totalLabel`, `xLabel`, `empty`, `active` / `defaultActive` / `onActiveChange`, `children(plot)` for SVG of your own; `GlassDonutChart`: `data` (`label`, `value`, `tone`, `color`), `totalLabel`; `GlassSparkline`: `data`, `tone`, `area`, `dot`, `min`, `max`, a size in `className`. Always an `aria-label`; six series or parts at most, the rest together in `neutral` |
| `GlassCommand` | `glass-command` | `items` (`value`, `label`, `description`, `icon`, `group`, `keywords`, `shortcut`, `onSelect`, `disabled`; `items` or `loadItems(query, signal)` for a page), `onAction`, `recent` (values), `loadItems`, `label`, `placeholder`, `controller`; over the page: `GlassCommandDialog` with `shortcut` (`mod+k` by default) and a `GlassDialogTrigger` inside for a phone |
| `GlassContextMenu` | `glass-context-menu` | `GlassContextMenuTrigger` (an area, or your own element with `asChild`; `disabled`), `GlassContextMenuContent` (`aria-label`), and in it the parts of `glass-menu`: `GlassMenuItem`, `GlassMenuCheckboxItem`, `GlassMenuRadioGroup`, `GlassMenuSub`…; give what it holds another way in too |
| `GlassMenubar` | `glass-menubar` | `size`, `menuLabel`, `disabled`, `controller`; in it `GlassMenubarMenu` with a `GlassMenubarTrigger` (the word) and a `GlassMenubarContent`, which holds the parts of `glass-menu`; shortcuts are only written there, bind them with `useShortcut`; it folds by itself, so give it the width it may take |
| `GlassSortableList` | `glass-sortable-list` | `items` (`value`, `label`, `description`, `icon`, `trailing`, `disabled`) / `defaultItems` / `onItemsChange(items, move)`, `layout` (`vertical`, `horizontal`, `grid`), `handle` (`start`, `end`, `own` with a `GlassSortableHandle` in the row, `false`: the whole row), `renderItem`, `itemClassName` (a row's corners and ground), `listClassName` (`grid-cols-3`, `gap-*`), `variant="bare"`, `announce`; several lists: `GlassSortableGroup` with `lists` / `onListsChange` round lists that say their `name`; name each with `aria-label` |
| `GlassKanban` | `glass-kanban` | `columns` (`value`, `label`, `limit`), `cards` (`value`, `label`, `column`, `description`, `icon`, `trailing`) / `defaultCards` / `onCardsChange`, `onMove(value, { column, index }, from)` for a server, `renderCard`, `onAdd(column)`, `defaultColumns` or `onColumnsChange` to let columns move, `defaultCollapsed`, `className` (its height, `h-[30rem]` by default), `listClassName` (`px-6`); name it with `aria-label` |
| `GlassToggle` | `glass-toggle` | `pressed` / `defaultPressed` / `onPressedChange`, `icon`, `pressedIcon`, `iconPosition`, `tone`, `size`, `disabled`, `surface`, `tint`, `pull`; without children it is a square and needs an `aria-label`; keep one name for both states |
| `GlassToggleGroup` | `glass-toggle-group` | `multiple` (the value is then an array; else one value or `null`), `value` / `defaultValue` / `onValueChange`, `deselectable`, `tone`, `size`, `orientation`, `disabled`, an `aria-label`; `GlassToggleGroupItem` (`value`, `icon`, `pressedIcon`, `disabled`; an icon alone needs an `aria-label`) |
| `GlassSplitButton` | `glass-split-button` | `actions` (`{ value, label, icon?, description?, destructive?, disabled? }[]`, the usual one first), `onAction` (return a promise: busy meanwhile), `pendingLabel`, `menuLabel`, `remember` with `value` / `defaultValue` / `onValueChange` (the list then only chooses), `size`, `material`, `side`, `align`, an `aria-label` |
| `GlassFloatingActionButton` | `glass-floating-action-button` | `label`, `icon`, `onClick`, or `actions` (`{ label, icon, onSelect?, disabled? }[]`) with `open` / `defaultOpen` / `onOpenChange`; `extended`, `foldOnScroll`, `size`, `position`, `material`; `className` is its place (`bottom-24`, `absolute`), `buttonClassName` its colour; one to a screen |
| `GlassCopyButton` | `glass-copy-button` | `value` (a string, or a function that may return a promise), `variant` (`glass`, `soft` inside another surface, `text` in a sentence, with `children` to show it another way), `label`, `copiedLabel`, `errorLabel`, `iconOnly`, `size`, `resetAfter`, `onCopied`, `onCopyError` |
| `GlassRichTextEditor` | `glass-rich-text-editor` | `value` / `defaultValue` / `onValueChange` (HTML, `''` when empty), `variant="plain"` for a page without glass under the text, `toolbar` (`false`, or your own row of `GlassRichTextEditorTool` in a GlassButtonGroup; `useGlassRichTextEditor()` for your own button: `insertText`, `run`), `bubble`, `maxLength` (with a count), `rows` / `maxRows`, `size`, `readOnly`, `labels`; in a GlassField or with an `aria-label`. Show saved HTML with `<GlassRichText html>`, which cleans it: never with `dangerouslySetInnerHTML` |
| `GlassEmojiPicker` | `glass-emoji-picker` | `onEmojiSelect(emoji, { name })`, children (what the button shows) or `asChild` (your own button), `closeOnSelect`, `skinTone` / `defaultSkinTone` / `onSkinToneChange` (0 to 5), `storageKey` (`null` keeps nothing), `frequent`, `finalFocus`, `size`, `labels`; `GlassEmojiPanel` is the pane without its button; `GlassReactionBar`: `value` / `onValueChange` (`string` or `null`), `emojis`, `more={false}`, `size` |
| `GlassPasswordInput` | `glass-password-input` | `value` / `defaultValue` / `onValueChange`, `strength` (`score`, `strengthLabels`), `rules` (`{ label, test }[]`), `visible` / `onVisibleChange`, `toggleLabel`, `capsLockLabel`, `autoComplete`, `size`; name it with `GlassField` or `aria-label` |
| `GlassPhoneInput` | `glass-phone-input` | `value` / `onValueChange` (E.164 text, then `{ country, complete }`), `defaultCountry`, `countries`, `onCountryChange`, `locale`, `countryLabel`, `searchLabel`, `size`; its error is `match="customError"`; checks length only |
| `GlassOtpInput` | `glass-otp-input` | `length` or `groups` (`[3, 3]`), `onComplete`, `value` / `onValueChange`, `invalid`, `success`, `mask`, `pattern` (`digits`, `letters`, `alphanumeric`, a RegExp), `size`; name it with `GlassField` or `aria-label` |
| `GlassTagsInput` | `glass-tags-input` | `value` / `onValueChange` (an array of words), `validate` (returns what is wrong), `max` (`maxLabel`), `suggestions`, `placeholder`, `size`; its error is `match="customError"`; name it with `GlassField` or `aria-label` |
| `GlassNativeSelect` | `glass-native-select` | `<option>` / `<optgroup>` children or `options` (`{ value, label, disabled, group }`), `value` / `defaultValue` / `onValueChange` (`null` for none), `placeholder`, `size`, `variant` (`soft` inside another surface), native select props; label and errors by `GlassField` |
| `GlassTimePicker` | `glass-time-picker` | `value` (`"14:30"`, or `"14:30:15"` with `withSeconds`), `variant` (`list`, `columns`), `step`, `min`, `max`, `hourCycle`, `presets` (`{ label, value: (now) => time }`), `name`, `size`; label and errors by `GlassField` |
| `GlassChoiceCardGroup`, `GlassChoiceCard` | `glass-choice-card` | Group: `value` / `defaultValue` / `onValueChange` (an array with `multiple`), `variant` (`glass` over a picture), `name`, `required`, `className` for its columns. Card: `value`, `title`, `description`, `trailing`, `media`, `children`, `disabled` |
| `GlassKnob` | `glass-knob` | `value` / `defaultValue` / `onValueChange` / `onValueCommit`, `min`, `max`, `step`, `marks` (values it clicks into), `gesture` (`vertical`, `around`), `size`, `format`, `label` or `aria-label`, `color`, `showValue`, `name` |
| `GlassFilters` | `glass-filters` | `fields` (`id`, `label`, `type`: `text`, `number`, `options`, `date`, `boolean`; `icon`, `operators`, `accessor`, `options`, `format`, `step`, `min`, `max`), `value` / `onValueChange` (`{ field, operator, value }[]`, plain data, only whole conditions), `match` / `onMatchChange` (`all`, `any`), `results`, `total`, `size`, `labels`, `locale`; rows with `applyFilters(rows, value, fields, match)`, over a `GlassDataTable` as its `data` |
| `GlassEditableText` | `glass-editable-text` | `value` / `defaultValue` / `onValueChange`, `onSave(text)` (may return a promise), `as` (`h1` to `h6`, `p`, `div`, `span`), `multiline`, `submitOnBlur`, `required`, `placeholder`, `editing` / `onEditingChange` (Rename in a menu), `label` (what the text is), `errorLabel`; the font, size and colour are your classes |
| `GlassSignaturePad` | `glass-signature-pad` | `name` (a PNG data URL in the form), `required`, `value` / `onValueChange` (`GlassSignature`: `{ width, height, strokes }` or `{ text }`, plain data), `readOnly` (to show one), `typing`, `labels`; `signatureToPng(signature, { scale, color, background })`, `signatureToSvg(signature)`; in a `GlassField` for a label and errors |
| `GlassHoverCard` | `glass-hover-card` | `GlassHoverCardTrigger` (a link: `href`, or `asChild` on yours), `GlassHoverCardContent` (`side`, `align`, `w-*`). One card for several links: `payload` on each trigger and the content as a function `{(person: Person) => …}`. `delay`, `closeDelay`. Never the only place of anything: touch and screen readers do not get it |
| `GlassPopconfirm` | `glass-popconfirm` | `title` (the question), `description`, `confirmLabel` (a verb), `cancelLabel`, `onConfirm` (return a promise: busy meanwhile, `errorLabel` if it fails), `tone="red"` where something is destroyed, `asChild` around your own button (in rows: nothing is drawn until it is asked), `side`, `align`, `size` |
| `GlassTour` | `glass-tour` | `steps` (`{ target?, title, content?, side?, align?, interactive?, padding? }[]`; `target` is a selector, a ref or a function, left out: the middle of the screen; one that is not on the page is passed over), `storageKey` (by itself, once), or `open` / `onOpenChange`; `step` / `onStepChange` to go on when the target was pressed; `onFinish`; `nextLabel`, `previousLabel`, `skipLabel`, `doneLabel`, `countLabel` |
| `GlassLightbox` | `glass-lightbox` | around your own layout of `GlassLightboxImage` (`src`, `alt`, `thumbnail`, `caption`, `width`, `height`, `video`, `children`), `actions` with `GlassLightboxAction` (`label`, `asChild`), `strip`, `maxZoom`, `dim`, `index` / `onIndexChange`, `open` / `onOpenChange`, `countLabel` |
| `GlassFloatingWindow` | `glass-floating-window` | `title`, `icon`, `corner`, `snap`, `resizable`, `width` / `height`, `minimized` / `onMinimizedChange`, `open` / `onOpenChange` (open by default), `storageKey`, `inline` (inside the box around it), `bodyClassName` |
| `GlassCompareSlider` | `glass-compare-slider` | `before`, `after` (nodes), `value` / `defaultValue` / `onValueChange` / `onValueCommit` (how much of `before` shows, 0–100), `orientation`, `follow`, `live` (videos), `nudge`, `beforeLabel` / `afterLabel`, `label` |
| `GlassNavbar` | `glass-navbar` | `variant` (`pill`, `bar`), `hideOnScroll`, `skipTo` / `skipLabel`; in it `GlassNavbarBrand`, `GlassNavbarLinks` (`menuLabel`, `closeLabel`) with a `GlassNavbarLink` each (`current`), `GlassNavbarActions` with `GlassNavbarAction` (`variant`: `quiet`, `solid`); `asChild` on each for a router's link; first in the page, before `<main id="main">`; links written once, the sheet on a phone is its own; never put a GlassButton on it |
| `GlassSidebar` | `glass-sidebar` | in a `GlassSidebarProvider` (`open` / `defaultOpen` / `onOpenChange`, `storageKey`, `shortcut`) beside a `GlassSidebarInset`; `side`, `variant` (`plain`, `glass`); parts as shadcn/ui's with `Glass` before them: `Header`, `Content`, `Footer`, `Group` / `GroupLabel` / `GroupContent`, `Menu` / `MenuItem` / `MenuButton` (`current`, `size`, `tooltip`, `asChild`, `href`) / `MenuBadge`, `MenuSub` / `MenuSubItem` / `MenuSubButton`, `Trigger`, `Rail`; `collapsible` folds a group or an item; begin every row with an icon; `useGlassSidebar()` for the state |
| `GlassNavigationMenu` | `glass-navigation-menu` | `size`, `value` / `defaultValue` / `onValueChange`, `delay`, `openOnHover`, `controller`; a `GlassNavigationMenuItem` each, holding a `GlassNavigationMenuLink` (`current`), or a `GlassNavigationMenuTrigger` and a `GlassNavigationMenuContent` (a grid: width and columns by `className`) with `GlassNavigationMenuLink` (`icon`, `description`) and `GlassNavigationMenuCard` (`media`, `description`); `asChild` for a router's link; put it straight into a `GlassNavbar` in place of `GlassNavbarLinks`; places only, commands are a `GlassMenubar`'s |
| `GlassToolbar` | `glass-toolbar` | `variant` (`glass`, `plain`), `size`, `orientation`, `tone`, `moreLabel`, `slack`; in it `GlassToolbarGroup`, `GlassToolbarButton`, `GlassToolbarToggle`, `GlassToolbarToggleGroup`, `GlassToolbarSelect`, `GlassToolbarMenu`, each with `label` and (directly in the bar) `priority`; `label`, `icon`, `shortcut`, `onSelect` on a tool; shortcuts are only shown, bind them with `useShortcut`; it folds by itself, so give it the width it may take |
| `GlassActionBar` | `glass-action-bar` | `count`, `onClear`, `open`, `selectedLabel`, `size`; the actions are `GlassToolbarButton`, `GlassToolbarMenu`, `GlassToolbarGroup` of `glass-toolbar` with `priority`; write it last in what scrolls and leave it mounted (`count` says when it shows), or `className="fixed inset-x-0"` |
| `GlassTableOfContents` | `glass-table-of-contents` | `from` (a selector or a ref, default `article`), `levels` or your own `items`, `variant` (`rail`, `pill`), `label`, `progress`, `hash`, `size`; `sticky` by itself: give it `top-*` and a width; the headings' `scroll-mt-*` is where a jump stops |
| `GlassProgressCircle` | `glass-progress-circle` | `value`, `max`, `indeterminate`, `rings` (`label`, `value`, `max`, `color`; up to four, in place of `value`), `segments`, `size` (`xs`, `sm` plain; `md`, `lg` in glass), `label` or `aria-label`, `children` (in the middle), `format`, `celebrate`, `color`, `tube` |
| `GlassTopLoadingBar` | `glass-top-loading-bar` | `controller` (`createLoadingBar()`: `start`, `done`, `set`, `track(promise)`) or `loading`, `delay`, `color`, `label`, `className` (`absolute` for the top of a box). One per page, near the root |
| `GlassStatusDot` | `glass-status-dot` | `tone`, `label` (always: it is never colour alone), `showLabel`, `pulse`, `shapes`, `count`, `max`, `size` |
| `GlassStat` | `glass-stat` | `label`, `value` (or `null`), `format`, `change` (a share: 0.12), `changeFormat`, `goodWhen` (`up`, `down`), `note`, `icon`, `chart` (a `GlassSparkline`), `size`, `variant` (`plain`, `glass`), `upLabel`, `downLabel`, `sameLabel`, `emptyLabel`; `GlassStatGroup`: `columns`, `size`, `variant`, an `aria-label` |
| `GlassNumberTicker` | `glass-number-ticker` | `value`, `from`, `duration`, `format`, `compact`, `prefix`, `suffix`, `onEnd`; or `until`, `units`, `size`, `variant` (`plain`, `glass`), `onEnd`. A new `key` has it count again |
| `GlassCollapsible` | `glass-collapsible` | `GlassCollapsibleTrigger` (`asChild`) and `GlassCollapsibleContent` (`p-*` replaces its room); `open` / `defaultOpen` / `onOpenChange`, `disabled`, `controller`; `GlassReadMore` (`lines`, `moreLabel`, `lessLabel`; give it the size of the text) |
| `GlassScrollArea` | `glass-scroll-area` | `orientation` (`vertical`, `horizontal`, `both`), `edges` (`fade`, `blur`, `line`, `none`), `snap` (`start`, `center`), `arrows`, `type`, `stickToEnd`, `controller`; `className` is the box (`h-72`), `contentClassName` what is scrolled (`p-4`, `gap-3`); name it with `aria-label` |
| `GlassResizablePanels` | `glass-resizable-panels` | `orientation`, `storageKey`, `layout` / `defaultLayout` / `onLayoutChange` / `onLayoutCommit`, `controller`; in it, one after another, `GlassResizablePanel` (`defaultSize`, `minSize`, `maxSize` as `30` for 30% or `"240px"`, `collapsible`, `collapsedSize`; `data-collapsed` when shut) and `GlassResizableHandle` (`label`, `grabber`, `disabled`); give the whole a height |
| `GlassAspectRatio` | `glass-aspect-ratio` | `ratio` (`16 / 9`, `"4 / 5"`), `fit`, `position`, `caption` (a glass each: for a picture or two); its one child fills it; `GlassImage` (`src`, `alt`, `placeholder` as a colour or a tiny data URL, `errorLabel`, and every `<img>` prop) |
| `GlassItem` | `glass-item` | `title`, `description`, `media`, `meta`, `actions` (`GlassItemAction`), `href` or `onClick` or `asChild` with an empty link, `selected`, `disabled`, `size`, `swipeActions` (`label`, `icon`, `onSelect`, `tone`, `removes`; take the row out of your list in `onSelect`); `GlassItemGroup` with an `aria-label`, `variant="bare"` in a GlassCard |
| `GlassTimeline` | `glass-timeline` | `items` (`id`, `title`, `time` as ISO, ms or Date, `timeLabel`, `icon`, `tone`, `active`, `body`), `reversed` (newest first), `groupByDay`, `alternate` (from 640 px), `orientation`, `size`, `onLoadMore` (return a Promise; leave it out when there is no more), `locale`, `aria-label` |
| `GlassDescriptionList` | `glass-description-list` | `columns` (the most: 2 from 480 px, 3 from 720), `layout` (`beside`, `above`), `variant="bare"` in a GlassCard, `size`, `empty`; `GlassDescriptionItem` with `label`, `copy` (`true` or the text), `action`, `wide`; its children are the value, a `GlassEditableText` for one that is written in |
| `GlassTypography` | `glass-typography` | `GlassProse` (`size`, `asChild` on an `<article>`, `max-w-*` in place of 65ch; `not-prose` on what it should leave alone), `GlassHeading` (`level`, `size`), `GlassText` (`size`, `tone="quiet"`, `truncate`, `lines`), `GlassBlockquote` (`by`, `cite`), `GlassMark` (`tone`), `GlassLink` (`tone`, `asChild`). HTML your visitors wrote goes through `GlassRichText` |
| `GlassCodeBlock` | `glass-code-block` | `code`, `lang` (`tsx`, `ts`, `js`, `json`, `css`, `html`, `bash`, `diff`), `title`, `files` (`name`, `code`, `lang`; `value` / `onValueChange`), `lineNumbers`, `marks="2,5-7"`, `diff`, `wrap`, `maxLines`, `highlight` (a reader of yours, kept the same between renders), `variant="bare"` in a GlassCard; in `bash` begin a command with `$ `; `GlassInlineCode` |
| `GlassEventCalendar` | `glass-event-calendar` | `events` (`{ value, label, start, end, tone, description, locked }`, local strings `"2026-10-14T09:00"`, or `"2026-10-14"` for whole days; no time zones), `onEventsChange`, `onEventChange(event, was)`, `onCreate(slot)` (return the event to add it), `renderEvent`, `view`, `views`, `date`, `from`, `to`, `step`, `weekStartsOn`, `hourCycle`, `now`, `readOnly`, `labels`; its height by `className` |
| `GlassQrCode` | `glass-qr-code` | `value`, `label` (say what it leads to), `size` or a `w-*`, `mark` (an icon or a small picture; the level is then `H`), `color`, `background` (kept dark on light), `level`, `download` (a file name: a button that saves it), `errorLabel`; `saveQrCode(element, 'name.png' or 'name.svg')` from a button of your own; `encodeQr`, `drawQr` in `glass-qr-encoder`. Write the link beside it too |
| `GlassMarquee` | `glass-marquee` | each thing once as `children`; `speed` (px a second), `direction` (`start`, `end`), `orientation`, `draggable`, `edges`, `paused` / `onPausedChange`, `pauseLabel` (`null` leaves the button out: bring your own), `playLabel`; `className` is the box (`h-96` for a column), `contentClassName` what runs (`gap-10`, `items-stretch`); name it with `aria-label`; no glass in the row |
| `GlassVideoPlayer` | `glass-video-player` | `label` (always), `src` or `<source>` / `<track>` children, `poster`, `speeds`, `color`, `labels`, `className` (`aspect-*`, `max-w-*`), every `<video>` prop, `ref` (the `<video>`: give it a stream); a file from another address needs `crossOrigin` and CORS for the glass |
| `GlassAudioPlayer` | `glass-audio-player` | `src`, `label`, `variant` (`compact`, `card` with `title`, `artist`, `cover`, `onPrevious`, `onNext`), `peaks` (0 to 1; else read from the file), `duration` (known before the file is), `speeds`, `tone` (`current` on a coloured bubble), `labels`, every `<audio>` prop |
| `GlassVoiceInput` | `glass-voice-input` | `onSend({ blob, duration, text })`, `mode` (`press`, `hold`), `transcribe` / `onTranscript(text, final)` / `lang`, `maxDuration`, `onOpenChange` (make way: `{!open && <GlassInput />}`), `onCancel`, `onProblem`, `size`, `labels`, `className` (its open width) |
| `GlassMessage` | `glass-message` | `from` (`me`, `them`), `variant` (`bubble`, `plain`), `name`, `avatar`, `time`, `status` (`sending`, `sent`, `read`, `failed`) with `onRetry`, `streaming` (empty: three dots), `attachments`, `reactions` with `onReact`, `actions` (`GlassMessageAction` with `label`), `joined`, `labels`, `bubbleClassName`; messages are siblings, or their runs do not join |
| `GlassMessageScroller` | `glass-message-scroller` | messages as children, the oldest first, with `GlassMarker sticky` between days; a height in `className`, `aria-label`, `onReachStart` (return a promise; leave it out when there is nothing older), `newLabel`, `jumpLabel`, `loadingLabel`, `edges`, `contentClassName`; `memo` your row in a long conversation |
| `GlassMarker` | `glass-marker` | the words as children, `variant` (`line`, `plain`), `sticky` (each day in a `<section>`, or flat in a `GlassMessageScroller`), `tone`, `icon`, `action` with `GlassMarkerAction` |
| `GlassAttachment` | `glass-attachment` | `file` (a `File` or `{ name, type, size }`), `src`, `alt`, `variant` (`tile`, `row`), `size`, `status` (`uploading`, `failed`), `progress` (0 to 1), `href` or `onClick`, `onRemove`, `onRetry`; in `GlassAttachmentGroup` (`layout="strip"` over a field, `size`, `lightbox`); one `GlassLightbox` around a conversation joins all its pictures |
| `GlassPromptInput` | `glass-prompt-input` | `onSend({ text, files, mentions })` (a Promise keeps it busy; if it fails the text comes back), `running` / `onStop`, `accept` (without it no files), `maxFiles`, `maxSize`, `upload(file, { signal, onProgress })`, `commands`, `mentions` (options or a function), `voice` (`true`, or a function from a recording to words), `suggestions`, `storageKey`, `value` / `defaultValue` / `onValueChange` / `controller`, `labels`; in it `GlassPromptTool` (`icon`, `pressed`) and `GlassPromptModel` (`models`, `value`); alone `GlassPromptSuggestions` (`onSelect`) |
| `GlassQuestionnaire` | `glass-questionnaire` | `questions` (`id`, `title`, `description`, `required`, `type`: `single` with `options` and `other`, `multiple`, `text`, `scale` with `min`, `max`, `minLabel`, `maxLabel`), `onComplete(answers)` (a Promise keeps it busy), `defaultAnswers`, `onAnswersChange`, `autoAdvance`, `summary`, `disabled`, `labels` |
| `GlassTrace` | `glass-trace` | `steps` (`id`, `title`, `kind`: `think`, `search`, `read`, `tool`, or `icon`, `status`: `running`, `done`, `failed`, `duration` in ms, `detail`, `sources`), `running`, `duration`, `open` / `defaultOpen` / `onOpenChange`, `labels`; around an answer `GlassCitations` (`sources`: `title`, `url`, `site`, `icon`, `excerpt`) with `GlassCitation` (`n`, from 1) in the text and `GlassTraceSources` (`sources`, `max`) under it |

Every prop, with its default, is in `references/components/<item>.md`, a file per component with the name of its item in the first table above (`references/components/date-picker.md`). Read the files of the components you use, not all of them.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import Link from 'next/link'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

// Clear glass bends whatever is behind it; tinted glass takes the background class.
<GlassButton icon={<HugeiconsIcon icon={ArrowRight02Icon} />}>Get started</GlassButton>
<GlassButton material="tinted" className="bg-orange-500 text-white">Continue</GlassButton>

// The glass on your own element (keeps its navigation).
<GlassButton asChild><Link href="/docs">Read the docs</Link></GlassButton>

// The arrow floats apart as a droplet; pressed, it melts in and stays merged.
<GlassActionButton material="tinted" className="bg-neutral-900 text-white"
  pendingLabel="Deploying" successLabel="Deployed" onAction={deploy}>
  Deploy
</GlassActionButton>

<GlassTabs aria-label="Range" value={v} onValueChange={setV}
  options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]} />
```

## The same words everywhere

- **State is yours or its own.** `value` / `defaultValue` / `onValueChange`, `open` / `defaultOpen` / `onOpenChange`, and so on for `page`, `selected`, `expanded`, `pressed`. `null` is "none"; `undefined` says it is not yours. Only `RangeSlider`, `Switch`, `Checkbox` and `RadioGroup` say `onChange`. Where a value moves under the finger, save it in `onValueCommit`.
- **`size`** is `sm`, `md` or `lg`. **`variant`** is the form: `plain` or `glass`, and `panel` or `bare` for what may lie in a card of yours. **`tone`** is a colour of the kit (`neutral`, `blue`, `green`, `orange`, `red`), **`color`** any colour.
- **Dates and times are strings**, `2026-10-16`, `2026-10-16T09:00`, `09:00`, never a `Date`.
- **The words a component brings itself are English props** (`closeLabel`, `nextLabel`, `labels` where there are many). In an app in another language give them all, those only a screen reader says too. Numbers and dates follow `<html lang>`, or `locale`.

## Return the real promise

`GlassActionButton` (`onAction`) and `GlassSlideToConfirm` (`onConfirm`) show the work on the glass, so hand them the promise of the work itself, never a timer. A rejection springs the slide's thumb back and shows `errorLabel`. The action button stays merged after a success; `resetAfter` (ms) splits its droplet off again. For the one action that changes the whole screen (Publish, Pay, Sign in), give it `sweep={{ change }}`: the page leans in towards where the band will come from while `onAction` runs and a band of colour crosses the screen on the success, with what `change` did (a navigation, a state update) behind it. One such button in an app, not one per screen.

```tsx
<GlassSlideToConfirm pendingLabel="Sending" successLabel="Sent" onConfirm={send}>Slide to send $240</GlassSlideToConfirm>
```

## A form is fields in a form

Each control stands in a `GlassField` with its `GlassFieldLabel`, `GlassFieldHint` and `GlassFieldError`: they are tied to it by themselves, so write no `<label>`, `id` or red paragraph of your own. `GlassForm` checks, waits and answers: `onSubmit(values)` gets what the fields hold by their `name`, returns the promise of the work, and may answer `{ email: 'That address has an account.' }`, which stands under that field. Keep no state per field and disable nothing yourself.

```tsx
<GlassForm onSubmit={join}>
  <GlassField name="email">
    <GlassFieldLabel>Email</GlassFieldLabel>
    <GlassInput type="email" required className="w-full" />
    <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  </GlassField>
  <GlassFormMessage sent="You are in." />
  <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
</GlassForm>
```

## The group is the glass, its items are plain

`GlassButtonGroup` draws one body of glass and its items are plain buttons (`GlassButtonGroupItem`): never put a `GlassButton` inside it. It is clear glass by default; colour it with a `bg-*` class on the group, or pass `material="tinted"` for white. Nest groups to set some actions apart. It is a toolbar: give it an `aria-label`; Tab stops in it once and the arrow keys move between its items.

## The button becomes what it opens

A popover, a menu and a select's list are the same glass as the button that opened them, so let the component place them.

- **`GlassPopover`.** Its button is hidden while the popover is out, so always leave a way to close: `GlassPopoverClose`, or the press outside. It opens from its button's edge (`over="center"`: around the button). Add no `sideOffset` unless you mean to place it.
- **`GlassMenu`.** Its button is hidden while the menu is out; it closes on a press outside, a choice or Escape. Say where it lies with `side` and `align` on `GlassMenuContent`; never offset it over the button.
- **`GlassDropdownMenu`.** To open it from a button group, wrap that one `GlassButtonGroup` and the content in it, and put `GlassDropdownMenuTrigger asChild` around one `GlassButtonGroupItem`.
- **`GlassSelect`.** It is clear glass: give it something to bend.

## Let the search own its list

Give `GlassSearch` its `layers`: each has `items` (known up front, ranked as the user types), `search(query, signal)` (a promise whose results join the list when it settles), or both. Do not filter or debounce yourself, and add no results list of your own under it: the field grows into its own. Its layers bud off as droplets only after the empty field has been waited on (`layersAfter`, `2000ms`), so do not expect them on first paint. It is `48px` tall and clear glass: size its width with `className` and give it something to bend. It covers what is below it when it opens: leave it room, or let it cover.

## The dialog's pane never scrolls

Always give `GlassDialogContent` a `GlassDialogTitle`. Long content scrolls in a child with `min-h-0 overflow-y-auto`, never in the pane.

- **A form.** `<form method="dialog">` with `<GlassDialogClose type="submit" variant="solid">`: it closes only when the form is valid.
- **Inside a box.** `inline` on the content, with `modal="trap-focus"`, keeps it inside the nearest positioned box.
- **Another library's Select or menu inside.** The pane is in the browser's top layer, so what is drawn into `body` lies behind it, whatever its `z-index`: take the pane with `ref` and give it to that library's Portal as `container`. The same in a Sheet and a Popover. The kit's own need nothing.
- **A question that must be answered.** Pass `alert`: a press outside does not close it, the pane is narrower (`20rem`) and focus starts on the first Close part, so put Cancel first.
- **Asking from code.** `const ask = createConfirm()`, `controller={ask.controller}` on the dialog, `value="confirm"` on the confirming Close part, then `if (await ask()) …`. With more than two answers, `createAlertDialogController()` and read `returnValue` from `await controller.open()`. `createDialogController()` opens a dialog from anywhere.

Content that belongs to one button and should leave the page usable is a `GlassPopover`, not a dialog.

## Write the pane as Apple writes an alert

The pane is laid out as the Alerts page of Apple's Human Interface Guidelines draws an alert, so write what goes in it by the same rules. The layout is the component's: never set padding, corners, gaps or button heights on the pane or its parts.

- **Ask only when it matters.** A dialog is for what cannot be taken back. Something common and undoable (moving a file to the trash), news that asks nothing, or anything as the page loads is not a reason to stop the page: undo it, or say it with a `GlassToaster` toast.
- **The title says what happened**, in two lines at most, never just "Error". A whole sentence ends in its mark (`Empty the trash?`); a fragment takes a capital on each word and no mark (`Rename Board`).
- **The message only when it adds something**: short, whole sentences, never explaining the buttons.
- **Three answers at most**, each a verb or two for what it does, in title case (`Empty Trash`, `Don't Save`, `Copy Link`). Never `Yes` / `No`; `OK` only when the pane only informs. The way out is always `Cancel`, and it is never `solid`.
- **Write the answers in the order of a row: Cancel first, the main action (`solid`) last.** The footer places them: one or two share the row in one width, the main one trailing; three, or two that do not fit side by side, stack with the main action on top and Cancel at the bottom. Never reverse them yourself; `stack` forces a stack.
- **`destructive` is for a destruction the visitor did not choose.** "Don't Save" when they only closed a draft is `destructive` (Apple's red words on the soft button). When they did choose it (Empty Trash, Delete), the answer that confirms it is `solid`, the main action in Apple's blue. Beside a destructive answer there is always a Cancel.
- **An icon** (`GlassDialogIcon`) is your app's mark or a symbol of the subject. A caution sign only where something may be lost unexpectedly.
- **An alert that comes back every time** may offer to stop asking: a `Checkbox` labelled `Don't ask again` above the footer, read once the answer is in.

```tsx
<GlassDialog alert controller={close}>
  <GlassDialogContent>
    <GlassDialogTitle>Save the changes to “Spring launch”?</GlassDialogTitle>
    <GlassDialogDescription>If you don’t, they will be lost.</GlassDialogDescription>
    <GlassDialogFooter>
      <GlassDialogClose>Cancel</GlassDialogClose>
      <GlassDialogClose variant="destructive" value="discard">Don’t Save</GlassDialogClose>
      <GlassDialogClose variant="solid" value="save">Save</GlassDialogClose>
    </GlassDialogFooter>
  </GlassDialogContent>
</GlassDialog>
```

## The motion owns the accordion's size

`GlassAccordion` is pills that each open into a card: the items stand in a `GlassAccordionList`, and `GlassAccordionPrevious`, `GlassAccordionNext` and `GlassAccordionClose` are yours to place. With `variant="tiles"` the items are the accordion's own children, with no list and no buttons. Each `GlassAccordionItem` has a `value`; `defaultValue` and `value` are lists (`['shipping']`). Do not set a size, corners or vertical margins on an item. Its glass is frosted like the dialog's pane: put it over a picture, a coloured section or a page of text, never on a blank page.

## Bring your own markup with the building blocks

- **`GlassLens`** (ships with `GlassTabs`) puts the travelling lens on your own Radix Tabs or radio group.
- **`GlassPopup`** (`useGlassPopup`, `GlassPopupAnchor`, `GlassPopupSurface`; ships with `GlassSelect`) makes your own menu or popover one body with its control. The content must carry `data-open` / `data-ending-style` and stay mounted while it animates out, as UI SDK's popups do. `useGlassPopup({ opening: 'morph' })` is the popover's motion, with the content wrapped in a `data-glass-list` element and laid over its control; `{ opening: 'grow' }` is the menu's, with the content's children wrapped in a `data-glass-list` element.

## No fallbacks of your own

Without WebGL2, or before the first frame, a component shows its plain CSS look. Reduced motion freezes the glass. The glass reads its colours from CSS, so any theme system works, and clear glass picks its text colour from its own tone. Add no fallback, no dark-mode switch and no motion guard around a component.

## Building a whole screen

One control is the easy case. For an editor, a dashboard or a settings page the layout is yours: panels, grid and spacing are plain markup. Read `references/layout.md` before you write one; it has the recipes and the code. The heights and the 8 px between glass buttons below are the kit's and always hold. The gaps are starting points: where the project has a spacing scale, use its tokens.

General layout craft (hierarchy, responsive structure, right-to-left) is not this skill's: follow the project's conventions.

### Glass on the controls, one quiet panel under the content

What is touched is glass, and what opens over the page: buttons, fields, a toolbar, tabs, a slider, a menu. What is read rests on one quiet pane, `GlassPanel`: `GlassSidebar`, `GlassTable`, `GlassItemGroup`, `GlassListbox`, `GlassTreeView`, `GlassDescriptionList` and `GlassCodeBlock` bring it, and an inspector or a list of your own takes it, or a plain background of yours. Where one has a `variant="glass"` (`GlassSidebar`, `GlassListbox`, `GlassTreeView`, `GlassStat`, `GlassAlert`), it is for lying over a picture. Inside a surface that is glass, controls are soft fills: `GlassSoftButton`, `GlassCopyButton variant="soft"`, `GlassNativeSelect variant="soft"`. `GlassCard` is a small card over colour or motion, never a layout box. One `GlassActionButton` per screen.

### Give clear glass something to bend

Three surfaces: `hybrid` (default), frosted in the middle with a clear rim that bends and a light that follows the pointer; `liquid`, clear all through; and `frosted`, milky to its edge, the easiest to read text on over a busy page and what `GlassCard` is made of by default (it can also be `clear`). Set one for the whole app with `<GlassSurfaceProvider surface="liquid">` from `glass-surface`, or `surface` on `GlassButton`, `GlassActionButton`, `GlassButtonGroup` (clear), `GlassTabs`, `GlassTabBar`, `GlassCard`, `GlassSelect`, `GlassDropdownMenu`, `GlassPopover`, `GlassMenu`, `GlassSearch`, `GlassInput` and the controls made like them (the other fields and pickers, `GlassToggle`, `GlassToolbar`, `GlassMenubar`, `GlassPagination`). A `tint`, `blur` or `optics` of your own belongs to `liquid`, and a component that has one is `liquid` unless its `surface` or a provider says otherwise. Don't mix surfaces on one screen.

Clear glass over a flat, empty panel reads as a grey pill: there, use `material="tinted"` with a `bg-*` class. A mask that is one gradient (a fade at an edge) is seen too. The glass does not see shadows, `::before`/`::after`, conic gradients, other masks, rotation or CSS filters.

### One height per row

A row of controls is `40px` or `48px` tall and everything in it takes the `size` that gives that height. Never scale a control or override its height.

| Row | Buttons and fields | `GlassTabs` | `GlassFilters` | `GlassSlideToConfirm` | `GlassSelect`, `GlassSearch` |
| --- | --- | --- | --- | --- | --- |
| `32px` | `sm` | — (`sm` is `36px`) | `md` | — | — |
| `40px` | `md` | `md` | `lg` | `sm` | — |
| `48px` | `lg` | `lg` | — | `md` | always (no `size`) |

Buttons and fields are `GlassButton`, `GlassActionButton`, `GlassButtonGroup` and what is made like them (`GlassToggle`, `GlassToggleGroup`, `GlassSplitButton`, `GlassCopyButton`, `GlassToolbar`, `GlassMenubar`, `GlassPagination`), and `GlassInput` with every other field and picker. `GlassActionBar` and `GlassReactionBar` are `lg` unless you say otherwise. A select among `40px` fields is a `GlassNativeSelect` or a `GlassCombobox`.

`Switch` (`22`, `28`, `36px`), `Checkbox` and `RadioGroup` (`18`, `22`, `28px`), `GlassChip` (`24`, `28`, `32px`) and `GlassStatusDot` sit centred in the row. `GlassSelect` is `256px` wide unless `className` gives a width.

### Icons for actions, words for choices

The kit ships no icons: install a set before building a toolbar. The examples use Hugeicons (`@hugeicons/react` with `@hugeicons/core-free-icons`): `<HugeiconsIcon icon={PlayIcon} />`. Any inline SVG set works. Transport and editing actions (play, skip, undo, redo, split, zoom) are icons, each with an `aria-label`; tabs, options and the main call to action stay words. `GlassButton` takes `icon`; an icon alone is `className="w-10 !px-0"` at `md`. Never size the icon yourself.

### Group with space, on one scale

Without a project scale: `8px` between the controls of a row, `12px` between rows, `16px` of padding in a panel, `12px` between panels, and at least twice the inner gap between two groups. Two glass buttons closer than `6px` melt into one body, so separate buttons stay `8px` or more apart whatever the scale says; actions that belong together go into one `GlassButtonGroup`.

### Fill the screen

Columns stretch to the bottom and scroll inside themselves (`min-h-0`, `minmax(0, 1fr)`, `overflow-auto`). The top bar is full: the name at one end, the actions at the other, the screen's main control between them.

### One word in a badge

`GlassBadge` is `22` by `64px` and its text flows through it: one word that fits whole ("New", "Beta", about six letters). A status is a `GlassStatusDot` with its word, or a `GlassChip` with a `tone`.

### Pick what opens by what it holds

A field's value among several → `GlassSelect`, or `GlassCombobox` when there are many. A few plain actions → `GlassDropdownMenu`. Checkbox or radio items, groups, submenus or a set side → `GlassMenu`; the same under a right click → `GlassContextMenu`, beside a button that does it too. More about one control with the page still usable → `GlassPopover`. "Are you sure?" beside its button → `GlassPopconfirm`; where everything has to wait for it → `GlassDialog` with `alert`. The whole page waits → `GlassDialog`, or `GlassSheet` from an edge of the screen when it is long or beside the page. Kept at hand while the page is used → `GlassFloatingWindow`. A picture, larger → `GlassLightbox`. A look behind a link → `GlassHoverCard`. The name of an icon → `GlassTooltip`. What opens on hover holds nothing to press that is not elsewhere too: a touch screen has no pointer to rest.

## Before you finish

Look for each of these in what you wrote.

| Before | After | Why |
| --- | --- | --- |
| A shader, a `backdrop-filter` or a canvas of your own "like" the kit's | The installed component | The look depends on the engine's exact constants |
| An edit inside `components/liquid-glass/` | A documented prop, `className` or `--glass-tint` | The files are copied verbatim, never changed |
| `import { GlassSelect } from '@/components/liquid-glass'` | `from '@/components/liquid-glass/glass-select'` | The index ships with the whole kit only, and exports a few of the components |
| `onAction={() => setTimeout(done, 1000)}` | `onAction={() => deploy()}`, returning the promise | The glass shows the real work |
| `<GlassButton>` inside a `GlassButtonGroup` | `<GlassButtonGroupItem>` | The group is the glass; a button in it is glass on glass |
| A `GlassButtonGroup` with no `aria-label` | Name the toolbar | It is one tab stop and needs a name |
| `sideOffset` on a popover, or a menu offset over its button | `over`, `side` and `align` | The button becomes what it opens |
| A `GlassPopover` with no way to close | `GlassPopoverClose` | Its button is hidden while it is out |
| A results list under `GlassSearch`, or `filter` / debounce around it | `layers` with `items` or `search` | The field grows into its own list |
| `overflow-y-auto` on `GlassDialogContent`; no `GlassDialogTitle` | Scroll in a child with `min-h-0`; add the title | The pane never scrolls; a dialog needs a name |
| `variant="destructive"` on Delete after the visitor pressed Delete | `variant="solid"` | Red is for a destruction they did not choose; what they chose is the main action |
| `OK` / `Yes` / `No` as a dialog's answers, or four of them | One or two verbs each (`Empty Trash`, `Cancel`), three at most | The answers say what they do |
| The main action first, or `flex-col-reverse` / `p-*` / `rounded-*` on the pane or footer | Cancel first, the main action last, no layout classes | The footer orders and stacks them as Apple does |
| A dialog before an undoable action ("Move to Trash?") | Do it, with an Undo toast | Ask only before what cannot be taken back |
| `rounded-*`, `my-*` or `h-*` on a `GlassAccordionItem` | Leave them off | The motion owns them |
| `if (!webgl) …` or a `prefers-reduced-motion` branch around a component | Remove it | The component already falls back |
| `<GlassButtonGroupItem>Undo</GlassButtonGroupItem>` | `<GlassButtonGroupItem aria-label="Undo"><HugeiconsIcon icon={Undo02Icon} /></GlassButtonGroupItem>` | Toolbar actions are icons; an icon alone needs a name |
| `size="sm"` beside `size="lg"`, or `h-9` / `scale-90` on a glass control | One `size` for the row | A row has one height, `40px` or `48px` |
| `gap-1` between `GlassButton`s | `gap-2`, or one `GlassButtonGroup` | Under `6px` the buttons melt into one body |
| `<GlassBadge>draft · saved</GlassBadge>` | `<GlassStatusDot tone="green" label="Saved" />`, or a `GlassChip` | The badge holds one word that fits its `64px` |
| `className="opacity-40"` on a button that cannot be used | `disabled` | A faded button that still answers a press reads as broken |
| `<GlassCard>` around a sidebar, an inspector or the page | One `GlassPanel`, or a plain panel of your own | A card floats; content that is read rests on something quiet |
| Clear glass over one flat colour | `material="tinted"` and a `bg-*` class | Clear glass needs something to bend |
| A panel shorter than its column; `1fr` beside a long list | `min-h-0` on the panel, `minmax(0, 1fr)` on the track | A panel that ends with its content leaves a hole under it |
| An empty `flex-1` spacer across the top bar | The screen's main control, or close the bar up | No empty strip |
| `GlassSelect` and a `md` button in one row | The button takes `lg` | A row with a select is a `48px` row |
| A `<label>`, an `id` or a red paragraph of your own at a field | `GlassField` with `GlassFieldLabel` and `GlassFieldError` | They tie themselves to the control |
| `useState` for each field and a `disabled` while it is sent | `GlassForm`, with `onSubmit` returning the promise | The form collects, waits and shows the answer |
| `value={new Date()}` on a picker or a calendar | `"2026-10-16"` | Days are strings: a `Date` is another day in another time zone |
| Glass in every row of a list or a table | `GlassItem`, `GlassTable`, `variant="soft"` | Each glass is drawn; what repeats is plain |
| `variant="glass"` on a list, a stat or an alert on a flat page | Leave it out | There is nothing behind it to bend |
| A spinner, a skeleton and a bar for one wait | The one that says the most | One wait, one sign |
| A dialog to confirm deleting one row | `GlassPopconfirm`, or do it with an Undo toast | The question stays with its row |
| An action only in a `GlassContextMenu`, a `GlassCommand` or a swipe | The same action in sight, in a `GlassMenu` | Nobody sees that they are there |
| Buttons or links in a `GlassTooltip` | `GlassPopover` | A tooltip is words, and a touch screen has no pointer to rest |
| `GlassStatusDot` or a coloured `GlassChip` with no word | `label`, or a word in it | Colour alone is not seen by everybody |
| "Close", "Next" and "Loading" on a page in another language | `closeLabel`, `nextLabel`, `loadingLabel`, `labels` | The words a component brings are English |

## Reference

- `references/layout.md` — building a whole screen: the rules above with their recipes, a toolbar done well and done badly, and an editor shell.
- `references/components.md` — the components by kind, one line each, with the file of each.
- `references/components/<item>.md` — one component: live example source (how to call it; its copy is placeholder), props table, accessibility.
- Turkish docs: https://liquidglass.onemorethink.dev/tr/docs
