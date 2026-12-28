---
name: liquid-glass
description: "Adds liquid glass UI to a React app with Liquid Glass UI (SyntaxFear/liquid-glass). Copy-paste components drawn in WebGL2, one verb each, installed as the real files instead of re-implemented. Use when the user asks for liquid glass, glassmorphism with real refraction or Apple-style glass, on anything a screen is made of: buttons, cards, tabs, toolbars, navbars and sidebars, menus, command palettes, dialogs, sheets, popovers, tooltips, toasts and banners, forms and every kind of field (selects, comboboxes, date and time pickers, uploads, sliders, switches), tables, charts, calendars, kanban boards, chat and assistant messages, players, galleries, tours and loading states; for gooey or droplet buttons, slide to confirm / slide to pay / slide to unlock, a whole screen built from glass controls; or mentions Liquid Glass UI."
---

# Liquid Glass UI

This skill installs the kit's components, picks the right one for a need and puts them together in a screen. Each component does one thing, named by a verb, and is drawn by an engine whose look depends on exact constants.

Docs: https://liquidglasskit.vercel.app. Every page also exists as Markdown (`/docs/<page>.md`), and `/llms-full.txt` holds all of them.

Writing a shader, restyling the glass or changing how a component moves is not this skill's: the files are installed as they are. Motion and visual polish of the page around the glass belong to the project's own conventions.

## Hard rules

1. **Install, never re-implement.** Use the shadcn command below, or copy the files from https://github.com/SyntaxFear/liquid-glass/tree/main/src/components/liquid-glass byte for byte. Do not write your own shader, port the engine to another library, "simplify" it or translate identifiers.
2. **Do not edit files in `components/liquid-glass/`.** Customise only through documented props, `className` (`bg-*`, `text-*`, sizes, position) and the `--glass-tint` CSS variable.
3. **Copy how the examples call a component, not what they say.** The code in `references/components/<item>.md` is the exact source of each live demo: keep its imports, props and composition. Its headings, labels, sample data and links are placeholders: write the user's own, and never carry a demo's URL into their app.
4. **Check the stack first.** React 19, Tailwind CSS 4.1 or newer and an `@/` import alias to the source folder. The files already start with `"use client"`.

## The way to work

1. **Find** the component in the table below, by what the visitor does with it. No component fits: use a plain element, and say so.
2. **Read** `references/components/<item>.md` before you write a line. Never guess a prop.
3. **Install** what is missing, all in one run.
4. **Write** it as the examples call it, with the user's own words, data and routes.
5. **Check** it against "Before you finish", then with the project's type check and build, then with the keyboard, in dark mode and on a narrow screen. Tell the user what you could not try.

If the `liquid-glass` MCP server is connected, let it do the looking up: `find_component` for 1, `get_component` for 2, `get_install` for 3, `check_code` for 5. It says the same as these files; do not read both.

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
| Launch | icons one goes back to all day, at the foot of a window | `GlassDock` | `dock` |
| Swell | what is going on right now, at the top of every page | `GlassDynamicIsland` | `dynamic-island` |
| Control | switches and levels one reaches for all day, as tiles | `GlassControlCenter` | `control-center` |
| Remember | news kept until it is read or cleared, with a bell | `GlassNotificationCenter` | `notification-center` |
| Roll | One of a list whose order people know (sizes, minutes, amounts), on a wheel, or several wheels side by side | `GlassWheelPicker` | `wheel-picker` |
| Greet | Who is signed in, with settings, accounts and signing out behind their picture | `GlassUserMenu` | `user-menu` |
| Gauge | a measured value on a scale, with zones | `GlassGauge` | `gauge` |
| Shade | many numbers on two axes, or a year of days | `GlassHeatmap` | `heatmap` |
| Pay | A payment card: number, date and code in one field | `GlassCardInput` | `card-input` |
| Flick | things read one at a time, flicked away | `GlassCardStack` | `card-stack` |
| Return | The way back up a long page | `GlassBackToTop` | `back-to-top` |
| Trade | a price with where it opened, closed and how far it went | `GlassCandlestickChart` | `candlestick-chart` |
| Settle | One country out of all of them, with flags, found by name, code or nickname | `GlassCountryPicker` | `country-picker` |
| Fetch | Downloading a file with its progress, a stop and a retry | `GlassDownloadButton` | `download-button` |
| Allot | How long something takes, in hours and minutes or other units | `GlassDurationPicker` | `duration-picker` |
| Flip Card | a card with something on its back | `GlassFlipCard` | `flip-card` |
| Typeset | One font out of many, each name in its own letters, fetched as it is seen | `GlassFontPicker` | `font-picker` |
| End | all the places of a site and the small print, last in the page | `GlassFooter` | `footer` |
| Sift | how many are left after each step | `GlassFunnelChart` | `funnel-chart` |
| Confirm | One button for what cannot be undone, held until its colour is full | `GlassHoldButton` | `hold-button` |
| Symbolize | One icon out of your own set, held as a value | `GlassIconPicker`, `GlassIconPanel` | `icon-picker` |
| Translate | The language the page is in, and the way to the others | `GlassLanguageSwitcher` | `language-switcher` |
| Like | A press that joins everybody else's: like, star, save, helpful, with the number | `GlassLikeButton` | `like-button` |
| Shape | A text of a fixed shape: a plate, a serial number, a postcode | `GlassMaskedInput` | `masked-input` |
| Settle | A whole month as a value: a billing month, a statement, the start of a contract | `GlassMonthPicker` | `month-picker` |
| Tap | A PIN, an amount or a number on large keys | `GlassNumberKeypad` | `number-keypad` |
| Head | the name of one page, the way back and its actions | `GlassPageHeader` | `page-header` |
| Weigh | several measures of one thing on one scale, as a shape | `GlassRadarChart` | `radar-chart` |
| Conclude | how something went that was just paid, booked or sent | `GlassResultPage` | `result-page` |
| Relate | whether two numbers go together, over many things | `GlassScatterPlot` | `scatter-plot` |
| Track | how much of a long text has gone by | `GlassScrollProgress` | `scroll-progress` |
| Enter | several ways to sign in, one at a time | `GlassSignInButtons` | `sign-in-buttons` |
| Time | How long something takes, started and stopped by hand, with laps | `GlassStopwatch` | `stopwatch` |
| Tilt Card | one card that may show off, leaning under the pointer | `GlassTiltCard` | `tilt-card` |
| Sync | One time zone, found by city, country, letters or offset, the visitor's own first | `GlassTimeZonePicker` | `time-zone-picker` |
| Pack | many parts of one whole, in groups | `GlassTreemap` | `treemap` |
| Spell | A keyboard on a screen that has none | `GlassVirtualKeyboard` | `virtual-keyboard` |
| Tell | What time it is in several places at once, now or at a moment of yours | `GlassWorldClock` | `world-clock` |
| Book | One time out of the free ones (a visit, a table, a class), by day | `GlassBookingSlots` | `booking-slots` |
| Reckon | A sum somebody does on the page | `GlassCalculator` | `calculator` |
| Subscribe | Following a person, a team or a topic; join and leave, subscribe and unsubscribe | `GlassFollowButton` | `follow-button` |
| Welcome | the first things to do in an app, in any order | `GlassOnboardingChecklist` | `onboarding-checklist` |
| Bind | A shortcut somebody chooses | `GlassShortcutRecorder` | `shortcut-recorder` |
| Spotlight Card | a few feature cards with one light under the pointer | `GlassSpotlightCard` in a `GlassSpotlightGroup` | `spotlight-card` |
| Bento Grid | a few different things, the main one larger | `GlassBentoGrid`, `GlassBentoTile` | `bento-grid` |
| Masonry Grid | things of one width and any height | `GlassMasonryGrid` | `masonry-grid` |
| Go round | What time it is, on a face with hands | `GlassAnalogClock` | `analog-clock` |
| Visit | from one app of a suite to another | `GlassAppSwitcher` | `app-switcher` |
| Charge | how much charge a device has left | `GlassBattery` | `battery` |
| Line up | pages or files people open and close as they work | `GlassBrowserTabs` | `browser-tabs` |
| Talk | The buttons of a voice or video call | `GlassCallControls` | `call-controls` |
| Celebrate | something rare that went well | `GlassConfetti` | `confetti` |
| Tune | several levels read together, as bass to treble | `GlassEqualizer` | `equalizer` |
| Fall | What time it is, in large digits that fall over | `GlassFlipClock` | `flip-clock` |
| Blend | a gradient made by hand, as CSS | `GlassGradientPicker`, `GlassGradientPanel` | `gradient-picker` |
| Steer | a push in any direction for as long as it is held | `GlassJoystick` | `joystick` |
| Unlock | A page put away behind the time, slid open again (a look, no protection) | `GlassLockScreen` | `lock-screen` |
| Queue | Songs or recordings one after another | `GlassPlaylist` | `playlist` |
| Sell | a thing for sale, with its price and Add to cart | `GlassProductCard` | `product-card` |
| Glance | Looking at a file of any kind without opening it | `GlassQuickLook` | `quick-look` |
| Channel | where amounts come from and go to | `GlassSankeyChart` | `sankey-chart` |
| Reserve | seats on a plan of a hall, a train or a plane | `GlassSeatPicker` | `seat-picker` |
| Hand on | Sharing a page, a file or a picture with people and apps | `GlassShareSheet` | `share-sheet` |
| Check out | what is bought, how many, and the total | `GlassShoppingCart` | `shopping-cart` |
| Store | what takes the room there is, and how much is left | `GlassStorageMeter` | `storage-meter` |
| Allocate | Take a good number from many, and see what was taken by itself | `GlassTransferList` | `transfer-list` |
| Nest | Rows that hold rows, with figures in columns | `GlassTreeTable` | `tree-table` |
| Skim | A list of thousands, or one that goes on | `GlassVirtualList` | `virtual-list` |
| Switch | from one workspace, team or project to another | `GlassWorkspaceSwitcher` | `workspace-switcher` |
| Place | two values set in one move | `GlassXYPad` | `xy-pad` |
| Redeem | a discount, its code and its last day | `GlassCoupon` | `coupon` |
| Route | steps with questions, and the ways between them | `GlassFlowDiagram` | `flow-diagram` |
| Sing along | Words that follow a song, a talk or a film | `GlassLyrics` | `lyrics` |
| Report | who leads whom | `GlassOrgChart` | `org-chart` |
| Print | what was paid, thing by thing | `GlassReceipt` | `receipt` |
| Pinpoint | Points on a picture that say more when pressed | `GlassHotspot` | `hotspot` |
| Descend | One choice that lies in lists in lists: a place, a category, a folder | `GlassCascader` | `cascader` |
| Forecast | the weather of one place | `GlassWeatherCard` | `weather-card` |
| Fan out | a few actions by direction, on a canvas or a map | `GlassRadialMenu` | `radial-menu` |
| Admit | a ticket with the code for the door | `GlassTicket` | `ticket` |
| Price | plans side by side with their prices | `GlassPricingTable` | `pricing-table` |
| Inspect | Raw data to look through: a server's answer, a log | `GlassJsonViewer` | `json-viewer` |
| Consent | Asks once what may be kept, and remembers | `GlassCookieConsent` + `useCookieConsent` | `cookie-consent` |
| Dim | between light, dark and the system's theme | `GlassThemeSwitcher` | `theme-switcher` |
| Flick | Pictures of people that go on by themselves | `GlassStoryViewer` | `story-viewer` |
| Schedule | tasks on their days, and what waits for what | `GlassGanttChart` | `gantt-chart` |
| Draw | A sketch, or marks on a picture | `GlassDrawingCanvas` | `drawing-canvas` |
| Code | A setting, a query or a style, written in the page | `GlassCodeEditor` | `code-editor` |
| Capture | A code that is printed on something | `GlassBarcodeScanner` | `barcode-scanner` |
| Vouch | words of a customer | `GlassTestimonial` | `testimonial` |
| Vote | one question to many people | `GlassPoll` | `poll` |
| Echo | which words are said most | `GlassWordCloud` | `word-cloud` |
| Locate | A postal address whose fields follow the country, with suggestions under the street | `GlassAddressInput` | `address-input` |
| Discuss | Comments with answers to each other, written, liked, changed and deleted in place | `GlassCommentThread` | `comment-thread` |
| Recap | Who did what, by day, with many doing the same told once | `GlassActivityFeed` | `activity-feed` |
| Outrun | Names ranked by their scores, moving past each other | `GlassLeaderboard` | `leaderboard` |
| Magnify | a part of a picture, larger, under a lens | `GlassMagnifier` | `magnifier` |
| Rotate | a thing from every side, from photos all round | `GlassViewer360` | `viewer-360` |
| Roam | places, ways and areas on a map | `GlassMap` | `map` |
| Leaf | a PDF to read on the page | `GlassPdfViewer` | `pdf-viewer` |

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
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/<item>.json
```

Keep the CLI's version as written here, never `@latest`.

You have no terminal to answer it in, and unanswered it stops without adding anything. So in a project without a `components.json` run `npx shadcn@4.24.1 init -d` first, and end every `add` with `--overwrite`, also when you add a component later: items share files, and all of the kit's have to be of one version. They are never edited here, so nothing is lost.

Most take their behaviour from UI SDK and need `@ui-sdk/core` and `@ui-sdk/react`, which the install adds. UI SDK is in beta: keep the exact versions it adds. The rest have no npm dependencies, `badge`, `card`, `chip`, `table`, `alert`, `skeleton`, `kanban` and `typography` among them; the component's page says which.

The project needs React 19, Tailwind CSS 4.1 or newer with its reset (Preflight) and no prefix, and an `@/` alias. In a JavaScript project set `"tsx": true` in `components.json` first: the files are TypeScript. Its own rules for plain elements (`button`, `p`, `svg`) belong in `@layer base`: outside a layer they win over the kit's classes. Under a Content Security Policy it needs `style-src 'unsafe-inline'` and `img-src data: blob:`. In Next.js with Cache Components, `GlassDatePicker`, `GlassDateRangePicker` and `GlassDateReel` go in a `<Suspense>`, and so does whatever of yours reads the clock as it renders (`Date.now()`, as in Number Ticker's `until` example).

The files come under two lines, `/* eslint-disable */` and `// @ts-nocheck`, so that the project's linter and compiler options leave them alone: keep both. Files copied by hand have neither: leave the folder out in the linter's configuration (ESLint: `globalIgnores(['components/liquid-glass/**'])`). The project's own code is still checked against their props.

An item brings every file it is made of (Data Table brings Input, Menu and Pagination), and items share files. After an update, add every item the app has again.

An example may use more than its own component: another one, or an icon set. Its page then says so, with the command, under the install command ("The code on this page also uses…") or under the example itself. Run that too when you copy the example.

## Import from the component's own file

Each comes from a file of its own: `import { GlassButton } from '@/components/liquid-glass/glass-button'`. The index (`@/components/liquid-glass`) ships with the whole kit only (`liquid-glass.json`): in a project that has single components it is not there.

Which file each component is in, with its parts and main props: `references/imports.md`; search it for the component's name instead of reading it whole. Every prop, with its default, is in `references/components/<item>.md`, a file per component with the name of its item in the table above (`references/components/date-picker.md`). Read the files of the components you use, not all of them.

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
- `references/imports.md` — the file each component is imported from, its parts and main props.
- `references/components.md` — the components by kind, one line each, with the file of each.
- `references/components/<item>.md` — one component: live example source (how to call it; its copy is placeholder), props table, accessibility.
