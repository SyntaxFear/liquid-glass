# Liquid Glass UI

**Docs:** https://liquidglass.onemorethink.dev · [Türkçe](https://liquidglass.onemorethink.dev/tr) · **For AI:** [llms.txt](https://liquidglass.onemorethink.dev/llms.txt)

Glass components for React, drawn in WebGL2, with behaviour from UI SDK. Each is named for the one thing it does: **press**, **merge**, **travel**, **flow**, **drag**, **hold**. Copy a file, get exactly what the demo shows. MIT.

## Install

```sh
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json
```

or copy `src/components/liquid-glass/` into your project as `components/liquid-glass/` and add what it takes its behaviour from (UI SDK is in beta: keep the exact versions):

```sh
npm install --save-exact @ui-sdk/core@0.1.0-beta.13 @ui-sdk/react@0.1.0-beta.13
```

Requirements: React 19, Tailwind CSS 4.1 or newer with its reset, an `@/` alias. Keep your own rules for plain elements in `@layer base`; [Installation](https://liquidglass.onemorethink.dev/docs/installation) has the rest. Vue, Svelte, Solid and Angular are coming soon.

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'

<GlassButton>Get started</GlassButton>
<GlassButton material="tinted" className="bg-sky-500 text-white">Save</GlassButton>
<GlassButton asChild><Link href="/docs">Read the docs</Link></GlassButton>
```

## The set

One verb each. Nothing overlaps, so picking one takes a second.

### Buttons and tools

| Verb | Component | What it does |
| --- | --- | --- |
| Press | `GlassButton` | Clear or tinted glass button that swells under the pointer. `asChild` puts it on your own `<Link>`. `GlassSoftButton` comes along, the button for on glass. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Merge | `GlassActionButton` | Async action button: its arrow is a separate droplet that melts into the body when pressed and stays merged through Deploying… → Deployed ✓. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Drag | `GlassSlideToConfirm` | Slide-to-confirm track: drag the glass thumb to the end to run one deliberate action (Sending… → Sent ✓); let go early and it springs back. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Share | `GlassButtonGroup` | Related actions in one body of glass, side by side or stacked, with separators and text. The whole body swells under the pointer. A toolbar: one tab stop, arrow keys between its items. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Pin | `GlassToggle` | A button that stays down. Coloured glass floods it from where the press landed and runs back out where it is pressed again; its icon changes with it. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Mode | `GlassToggleGroup` | Toggles that belong together in one body of glass: one of them or none, or several with `multiple`. Two pressed side by side are one shape. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Split | `GlassSplitButton` | The usual action, and its variations behind a chevron, in one body of glass: the list swells out of all of it. Busy while your promise runs; with `remember` the chosen variation takes the button's place. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Copy | `GlassCopyButton` | Copies a text and says so on itself: a check draws in where the two sheets were, or it says that it could not. Glass, a soft fill inside another surface, or the text itself. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Float | `GlassFloatingActionButton` | The one main action of a screen, over it at a corner. Several `actions` bud off it as droplets, one after another, and open into their words; an `extended` label folds away while the page is scrolled down. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Equip | `GlassToolbar` | The tools of an editor in one row: groups of buttons, toggles, a select, menus, with one tab stop and one tooltip; it folds what has no room into a menu, by `priority`. One floating body of glass, or a body for each group; across or down a side. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Act on | `GlassActionBar` | What can be done with the chosen things: a pill of glass that comes up from the foot of the window while there are any, with the count, the actions (`GlassToolbar`'s parts) and a cross. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### Finding one's way

| Verb | Component | What it does |
| --- | --- | --- |
| Lead | `GlassNavbar` | The bar at the top of a site: name, links and actions in one floating pill of glass (or a strip from side to side) that the page scrolls under; it goes from 56 to 48 px and frosts more once scrolled, can go out of the way, and keeps its links in a sheet where they have no room. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Explore | `GlassNavigationMenu` | A site's links with panels behind some of them: one surface of glass slides from panel to panel along the bar and takes each one's size, with icon links, a line of text and a featured card. Alone it is a bar of its own; in a `GlassNavbar` it stands in place of the links, and in its sheet on a phone. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Dock | `GlassSidebar` | The navigation of an app down its side: groups that fold, counts, sub-links, a highlight that slides, a user row. It folds to 64 px of icons that keep their place (⌘B, a rail to press or drag), remembers it without a flash, and is a sheet on a phone; its parts are named after shadcn/ui's. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Navigate | `GlassTabBar` | Floating tab bar for the main sections of an app. The selection lifts into a lens, and dragging past an end stretches the whole bar. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Travel | `GlassTabs` | Segmented control whose selection travels as a lens. Ships `GlassLens` for your own Radix Tabs. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Trace | `GlassBreadcrumb` | Where a page is: a link for each level above it, the page itself last. Levels that do not fit fold into three dots whose glass grows into a menu. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Follow | `GlassTableOfContents` | The headings of a long page, found or given, with a bar of blue over every one in view, a smooth jump that takes the focus along, and a ring of progress; on phones a floating pill of glass that opens into the list. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Page | `GlassPagination` | The pages of a list in one body of glass, the current one under a lens that travels to the next, with a round button at each side. The row keeps its width; on a phone it is "4 of 12" between the arrows. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Advance | `GlassStepper` | The steps of a longer task: round wells joined by a tube that fills as they are done, with a check that draws itself. Side by side, or vertical with a panel under each. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Summon | `GlassCommand` | The command palette: `GlassCommandDialog` falls in under ⌘K with a field over the commands, `GlassCommand` stands in the page. Groups, shortcuts, the ones run last, pages that slide in and can be fetched. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Find | `GlassSearch` | Search field that looks in several layers at once: left empty, its layers bud off its end as droplets; typed in, it grows down into its results. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### Forms and fields

| Verb | Component | What it does |
| --- | --- | --- |
| Submit | `GlassForm` | A form that goes to the first field that is wrong, holds still while it is sent and puts what the server answers under the field it is about. Its button says how it goes. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Ask | `GlassField` | The words around one control: its label, a hint and the message when its check fails, over it or, in a row of settings, beside it. The message stays until the value is right and makes its own room. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Type | `GlassInput` | Text field of frosted glass whose clear button pinches off its end as a droplet while there is text and melts back in when there is none. A value that fails its check shakes the field, and its message rises in under it. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Join | `GlassInputGroup` | One field of the input's glass that holds an input and the controls that belong to it: a Copy button, a unit to choose, a count. Around a textarea they stand in a bar under the text. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Write | `GlassTextarea` | The input's glass for more than one line: it stretches down as lines are written, and scrolls past the last it has room for. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Step | `GlassNumberInput` | A number with a minus and a plus at its two ends in one field of glass. The figure rolls to its new value, and is a plain field while it is written in; currencies, units and percents. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Hide | `GlassPasswordInput` | A password with an eye that opens: the dots turn into letters, one after another. Says when Caps Lock is on; a strength meter and a list of rules for a new one. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Call | `GlassPhoneInput` | A telephone number from any country: a button with the flag and the code opens a list to search in, the number is grouped as it is written there, and you get `+995555123456`. Checks the length, not whether the number exists. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Verify | `GlassOtpInput` | A one-time code in cells of glass over one input: a digit drops in, the lit rim moves on, a paste or the phone fills them all; a wrong code shakes, a right one sends a light across. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Label | `GlassTagsInput` | A field that turns words into chips as they are written or pasted. A press on a chip writes in it where it stands, a word that is there already nods; a limit, a check of your own, suggestions. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Rename | `GlassEditableText` | Text on the page that becomes a field where it stands: Input's glass comes in round the very same letters, Enter saves, Escape puts back. A Promise from `onSave` shows a spinner, and one that fails brings the old text back with a shake and a message. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Compose | `GlassRichTextEditor` | A text with headings, lists, quotes, links and marks, in Textarea's glass or on the page itself: a toolbar of glass, a bubble of tools over the selected words, Markdown as it is typed, clean HTML in and out; `GlassRichText` shows it. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Drop | `GlassFileUpload` | Files into the page: a well of frosted glass that swells and leans after a file carried over it, and rows with progress, retry, cancel and remove. Also a button alone, or a round well for one picture. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Crop | `GlassImageCropper` | A picture moved, zoomed, turned and mirrored under a frame of clear glass, free or in a fixed shape; what is in the frame comes out as a file. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Sign | `GlassSignaturePad` | A sheet of frosted glass to sign on: ink that follows the speed of the hand and the pressure of a pen, Undo and Clear that run it backwards, a typed name for whoever cannot draw; the form gets a black PNG cut to the ink (`signatureToPng`, `signatureToSvg`). Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### Choosing

| Verb | Component | What it does |
| --- | --- | --- |
| Flip | `Switch` | On/off switch whose knob swells into clear glass as it crosses the track. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Tick | `Checkbox` | Checkbox under a cap of clear glass, at rest too. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Choose | `RadioGroup` | One answer out of a few, each a round well under the checkbox's cap of clear glass. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Compare | `GlassChoiceCard` | A choice that needs explaining, as a card with a title, a price, a picture and a radio or checkbox in the corner; the blue edge goes over from the last chosen card. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Stretch | `GlassSelect` | Select whose list swells out of its button as one body of glass, on a neck that stretches and snaps. Ships `GlassPopup` for your own menu or popover. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Defer | `GlassNativeSelect` | The browser's own select in the kit's glass: the wheel of a phone, the list of the system, and a form that works before hydration; `variant="soft"` for one in every row. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Pick | `GlassCombobox` | A field you type in to find one value in a long list, which swells out of the field and narrows as you write; options can be fetched as you type. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Collect | `GlassMultiSelect` | A field that collects several values out of a list: each becomes a chip, the glass grows line by line, and the list stays open while you choose. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| List | `GlassListbox` | A list of choices that is always in view, one or several, whose flat highlight slides to the row you choose; `variant="glass"` over a map or a picture. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Branch | `GlassTreeView` | Folders or an outline: rows that open by height, a highlight that slides as Listbox's, one or several chosen or boxes to tick, items fetched as a folder opens, rows to drag and to rename in place. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Slide | `RangeSlider` | Range slider whose glass pill opens into a wide lens that bends the track while it is held. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Dial | `GlassKnob` | A value that is turned: a disc of clear glass in a ring that fills as it goes round, with marks it clicks into, a fine hand with Shift and the value rolling in the middle. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Mix | `GlassColorPicker` | A colour chosen by hand: an area, a hue and an opacity track whose thumbs are drops of clear glass, a field in hex, rgb or hsl, the browser's pipette and your own swatches, in a pane that swells out of a button; `GlassColorPanel` is the pane alone. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Rate | `GlassRating` | A row of stars to give, whole or half, that fill up to the pointer and swell when pressed; `readOnly` shows any score exactly, with `4.3 (128)` beside it. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| React | `GlassEmojiPicker` | Every emoji by kind, search, skin tone and what is taken most, in a pane that swells out of a button; `GlassEmojiPanel` is the pane alone and `GlassReactionBar` six emoji in one pill of glass that swell under the pointer as in a dock. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### Dates and times

| Verb | Component | What it does |
| --- | --- | --- |
| Date | `GlassCalendar` | A month of days on a pane of glass: one, several or a range of them, on a blue disc that travels to the next day. The months slide by, and the title opens the months and the years. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Set | `GlassDatePicker` | A date in a form: typed part by part in the order of the language, or chosen in the calendar that swells out of the field. With a time, presets, limits and days that cannot be chosen. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Span | `GlassDateRangePicker` | From one day to another in one field, typed or chosen in two months side by side; a band stretches from the first day to the pointer. Presets, limits, a count of nights, and a sheet on a phone. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Clock | `GlassTimePicker` | A time in a form: typed part by part, or chosen from the list that swells out of the field, open at the next time to come; or in columns of hours and minutes. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Spin | `GlassDateReel` | Date and time picker of wheels that turn like a drum: flick one and it glides on and lands on an entry; drag one past its end and it stretches and comes back. Every wheel is a segment of UI SDK's Date Input, so the keyboard, typing and the form work as in any date field. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Plan | `GlassEventCalendar` | Appointments over a day, a week or a month, or in a list. A held one is a pane of glass while the others make room; its lower edge makes it longer, and an empty hour makes a new one. By mouse, touch and keyboard. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### What opens

| Verb | Component | What it does |
| --- | --- | --- |
| Open | `GlassDropdownMenu` | Menu of actions that swells out of its button, or out of a whole `GlassButtonGroup`, as one body of glass. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Grow | `GlassMenu` | Menu its button grows into, on any side, with submenus, checkbox and radio items, groups and shortcuts. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Point | `GlassContextMenu` | Menu's list where the right button was pressed (a long press, Shift+F10): the glass grows out of that very point and shrinks back into it, with a soft wash on what it is about. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Preside | `GlassMenubar` | File, Edit, View along the top of an app in one body of glass; the glass of the open menu travels along the bar with the pointer and takes each menu's size, and the bar folds into one menu where its words do not fit. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Unfold | `GlassPopover` | Small surface its button unfolds into, right where the button is. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Whisper | `GlassTooltip` | A few words on a small pane of glass that grows out of the control under the pointer, with its shortcut. Along a row the next ones are there at once. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Peek | `GlassHoverCard` | What is behind a link before you follow it: rest the pointer on it and a card of glass grows out, stays while you are on it, and travels to the next link that shares it. On a touch screen the link just works. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Make sure | `GlassPopconfirm` | "Delete this row?", asked where the button was pressed: the button unfolds into a small question with two answers. Busy while your promise runs, still there when it fails; `asChild` puts it on your own button. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Rise | `GlassDialog` | Pane of frosted glass that rises over the whole page while the page dims and waits. Forms, `inline` for a frame, a controller to open it from anywhere, `alert` for a question that must be answered. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Pull | `GlassSheet` | Pane of the dialog's glass pulled in from any edge of the screen while the page dims and waits. It follows the finger, goes when it is thrown, and can rest on the way (`snapPoints`). Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Hover | `GlassFloatingWindow` | A small window that stays over the page while it is in use: dragged, thrown to a corner, sized by its edges, folded into a pill, its place remembered. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Enlarge | `GlassLightbox` | Pictures looked at closely: the thumbnail itself flies up while the page goes dark, swipe, zoom, pull down to put it back; captions, a strip of thumbnails, room for a download and a video. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Guide | `GlassTour` | A walk through a new screen: the page dims except for a window that travels from thing to thing, scrolling each into view, and a card of the dialog's glass beside it says what it is for. `storageKey` shows it once. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### News and waiting

| Verb | Component | What it does |
| --- | --- | --- |
| Arrive | `GlassToaster` | Toasts of frosted glass. The page leans in towards the place where one is about to stand, it comes up out of it, and a ripple runs out as the page lets go. They pile up behind the newest; a press opens the pile into a list under a header of glass buttons that shows less or clears it, and each is swiped away. `toast()` from anywhere, types, promises, actions. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Warn | `GlassAlert` | A message that stays on the page where it matters, in one of five tones with its mark and its actions. Closed, it folds away and what is under it moves up. `variant="glass"` is for over a picture. |
| Announce | `GlassBanner` | One line for everybody across the top or the foot of the page, in frosted glass or one flat colour. It takes its own 44 px, stays as the page scrolls, remembers being closed (`storageKey`) and lets several `messages` take turns. |
| Invite | `GlassEmptyState` | Nothing here yet, and what to do about it: a mark on a disc of frosted glass that floats, a few words, a main button and a quiet one. `size="sm"` is plain, for a table or a list. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Fill | `Progress` | Progress bar in a clear glass tube, whose fill springs to each new value; `indeterminate` runs a stretch of colour through it. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Ring | `GlassProgressCircle` | Progress in the round: a ring that springs to its value in a tube of clear glass, 20 to 96 px, with the value rolling in the middle. Indeterminate, in steps (`segments`), several rings one in another (`rings`), and a check once it is full (`celebrate`). Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Rush | `GlassTopLoadingBar` | The thin line along the top of the window while a page is on its way, with a bead of clear glass at its head. `createLoadingBar()` starts and ends it from any router, counts work that overlaps and tracks promises. |
| Wait | `GlassSpinner` | Work of unknown length: eight strokes that fade round in the colour of the text beside them, 12 to 32 px. `variant="drop"` is a droplet of glass that runs round a ring, for one large wait. |
| Stand in | `GlassSkeleton` | The shape of what is on its way: lines as tall as the text around them, circles, blocks. One light crosses all of them together, and with `loading` what comes fades in where the skeleton stood. |
| Signal | `GlassStatusDot` | How something is, in a dot and a word. `pulse` for what goes on right now, `shapes` gives each tone a form besides its colour, `count` puts a number in its place. |
| Flow | `GlassBadge` | One-word badge with its text flowing through the glass. |

### Lists and figures

| Verb | Component | What it does |
| --- | --- | --- |
| Tabulate | `GlassTable` | Figures in rows and columns on a pane of glass: a header of frosted glass the rows go under, a first column that stays, fades where there is more at the side, and rows that become cards in a narrow place. No packages. |
| Sort | `GlassDataTable` | A table that works, from a list of columns and your rows: sorting (Shift for several columns) with rows that slide to their places, a filter, a column menu, rows to choose with a bar of actions, pages, rows that open, columns to resize, loading and empty; `manual` for a server. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Narrow | `GlassFilters` | Conditions built into a row of chips that reads as a sentence (“Status is Open and Total is over $50”), each part of which can be pressed to change it; the pane fits the field: a text, a number, options, a date, yes or no. `applyFilters` does the work for rows you have. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Present | `GlassItem` | One row of anything: media, title, description, meta and actions, as a link, a button or plain, in a list with hairlines that start at the text; a swipe uncovers what can be done with it, and a menu has the same. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Detail | `GlassDescriptionList` | Names and their values: a `<dl>` in one, two or three columns by the room there is, with hairlines, values to copy or to write in, and a dash for nothing. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Recount | `GlassTimeline` | Events in order along a hairline, with dots, icons or avatars and times in words that keep up; the line is drawn to the active one as it comes into view; in a column, on both sides, in a row or by day, with a button for more. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Reorder | `GlassSortableList` | Rows put in order by hand, in a list, a row or a grid, and from one list to another: the one that is lifted rises as a pane of glass while the others make room. Mouse, touch and keyboard. No packages. |
| Board | `GlassKanban` | Cards in columns, moved from one to the next by hand: the one that is lifted is glass and leans as it goes. Counts with a limit, columns that fold and move, one column at a time on a phone. No packages. |
| Plot | `GlassChart` | Line, area, bar and donut charts and a sparkline, drawn in SVG with no chart library: round scales, dates by the page's language, gaps, six colours checked for colour blindness, a table for screen readers, and a clear lens that rides along the line with its values on a pane beside it. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Measure | `GlassStat` | One figure that matters: its digits roll to a new value, an arrow and a tone say how it changed (`goodWhen="down"` where fewer is better), with a note, an icon and a sparkline. `GlassStatGroup` puts one to four across by its own width, plain or on one glass card. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Count | `GlassNumberTicker` | A number that counts up on rolling drums as it comes into view, in the room of its final width; or down to a time (`until`), in cells of days, hours, minutes and seconds. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

### Content and layout

| Verb | Component | What it does |
| --- | --- | --- |
| Hold | `GlassCard` | A glass card, frosted or clear, that holds your content and adapts to what is behind it. `live` for moving backdrops. `GlassPanel` comes along, the quiet glass a table, a list or a whole part of a page rests on. |
| Meet | `GlassAvatar` | A person or a team as a round picture, 20 to 80 px: initials on a colour of their own until it is there, a status dot or a badge in a notch cut out of the edge, and a rim of glass for one large one. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Gather | `GlassAvatarGroup` | Several avatars in one row, each in a notch cut out of the next. Point at one and the row spreads apart around it, with its name in a tooltip; past `max` they are a number. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Tag | `GlassChip` | A short word in a capsule that marks, filters or can be taken away. A filter fills with blue as its check draws in and keeps its width; in a `GlassChipGroup` the others slide into the place of one that goes. |
| Key | `GlassKbd` | The keys of a shortcut as small caps, with the signs of the visitor's own keyboard from the first paint. With `listen` a cap goes down while the real key is held. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Part | `GlassSeparator` | A hairline between two things, across or upright, with a word or an icon in its middle; `variant="glass"` is a thin rod of clear glass for over a picture. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Read | `GlassTypography` | Text as it should read: `GlassProse` sets plain HTML or Markdown on one rhythm, 65 letters wide; `GlassHeading`, `GlassText`, `GlassBlockquote`, `GlassMark` (a stroke drawn when it is seen) and `GlassLink` (a line that draws itself in) by themselves. No packages. |
| Quote | `GlassCodeBlock` | Code to read and to copy: coloured by a small reader of the kit's own or by yours, with a title or tabs, line numbers, marked lines, changes, commands whose prompt is not copied and a fold; `GlassInlineCode` for a word in a sentence. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Scan | `GlassQrCode` | A QR code by the kit's own encoder: squares that run together, a mark in the middle, colours that a camera can always tell apart, saved as PNG or SVG (`saveQrCode`). Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Stream | `GlassMarquee` | A row or a column that runs without end, at a speed in px a second: it slows into a pause under the pointer, with the keyboard or by its button, and can be taken by hand and thrown (`draggable`). Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Expand | `GlassAccordion` | Glass pills that each open into a card while the others make room; with `variant="tiles"`, a block of tiles that part to let one or several open, for questions and answers. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Fold | `GlassCollapsible` | One part of a page that is shown or put away: a plain row whose chevron turns, content that opens to its own height and is still found by the browser. `GlassReadMore` cuts a long text after a few lines. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Scroll | `GlassScrollArea` | A box that scrolls and looks the same in every browser: a slim thumb that grows under the pointer, edges that fade, blur or draw a line only where there is more; a strip can snap and have a glass button at each end. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Divide | `GlassResizablePanels` | Panels side by side or one over the other, with a line between them to drag by a small capsule of glass; they snap shut, hold other panels, and are remembered with `storageKey`. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Frame | `GlassAspectRatio` | A frame that keeps its shape for a picture, a video or a map before that is there, with a caption on a strip of frosted glass; `GlassImage` waits behind a skeleton, a colour or a tiny copy, and says when the picture does not come. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Reveal | `GlassCompareSlider` | Two versions of a picture under one another, parted by a line that a round lens of clear glass moves; drag anywhere or only point. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Turn | `sweepPage` | A whole page that turns behind a wave of colour: when the work is done the page is drawn a little towards where the wave will leave from, the wave crosses the screen, and the next page is there behind it. You choose where the band comes from and its four colours. A function, not a component; no packages. |

### Media and conversation

| Verb | Component | What it does |
| --- | --- | --- |
| Watch | `GlassVideoPlayer` | A video with its controls in one pill of clear glass that bends the moving picture: a play lens that melts away, a timeline, sound, captions, speed, picture in picture and full screen, with the usual keys. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Listen | `GlassAudioPlayer` | A voice note in one row or a song as a card: the sound is drawn as bars, read from the file, and a drop that swells into a lens moves along them; one is heard at a time. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Speak | `GlassVoiceInput` | A round glass button that swells into a pill while it records: a live level, the time, cancel and send; pressed, or held and slid away to cancel. Gives a Blob and, where the browser hears them, the words. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Keep up | `GlassMessageScroller` | The box a conversation lives in: follows the newest while you are at the end, holds its place to the pixel when you are not or older ones load, a glass button that counts the new ones, sticky days, `onReachStart`. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Say | `GlassMessage` | One turn of a conversation: a bubble or an assistant's plain answer, runs that join, words that fade in as they stream, typing dots, status with retry, reactions, attachments, actions. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Mark | `GlassMarker` | A line in a conversation or a list that is not one of its items: a day, 3 new messages, somebody who joined; between hairlines, alone, or a pill that stays at the top while its day goes by. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Attach | `GlassAttachment` | A file or a picture that goes with a message or a question: tile or row, a ring while it uploads, retry, remove; a group wraps or scrolls as a strip and opens its pictures in a Lightbox. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Prompt | `GlassPromptInput` | The box one talks to an assistant from: one body of glass that grows with the text and its files, tools and a menu of models under it, a microphone, commands at / and mentions at @, suggestions, a kept draft, and a send button that is Stop meanwhile. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Inquire | `GlassQuestionnaire` | A few questions one at a time on a card of glass that takes the size of each: one or several answers, one of your own words, a scale or a text; number keys, Back, Skip, and all the answers at the end. Needs `@ui-sdk/core` and `@ui-sdk/react`. |
| Explain | `GlassTrace` | What an assistant did on the way to its answer: steps that run, are done or failed, with their details and sources, folded into one line when it is done; numbers in the answer that open a card about the page behind them. Needs `@ui-sdk/core` and `@ui-sdk/react`. |

No npm dependencies, except the components marked "Needs …". Every component has its own docs page with live examples, the exact demo source, "use it for / not for", props and an install command.

## AI agents

Made to be used by coding agents: Claude Code, Codex, OpenCode, Grok Build (Cursor), GitHub Copilot, Antigravity and any other that takes a skill or an MCP server.

```sh
npx skills add SyntaxFear/liquid-glass                      # the skill, for the agents you have
npx -y https://liquidglass.onemorethink.dev/mcp.tgz         # the MCP server: what your agent starts
```

- [For AI agents](https://liquidglass.onemorethink.dev/docs/ai): the setup of each, how to ask, how an agent works with the kit.
- [MCP server](https://liquidglass.onemorethink.dev/docs/mcp): finds a component, reads its page, gives the install command, checks the code.
- [Prompts](https://liquidglass.onemorethink.dev/docs/prompts): whole screens to paste. Every component has one of its own on its page.
- [`llms.txt`](https://liquidglass.onemorethink.dev/llms.txt), and every page as Markdown.

The skill (`skills/liquid-glass/`) and the server (`mcp/`) tell an agent which component to use, how to install it, and to leave the installed files as they are instead of writing glass of its own.

## Develop

```sh
pnpm install
pnpm dev     # Vite dev server
pnpm build   # prerenders every page in English and Turkish, generates llms.txt, Markdown, the registry and the MCP server
pnpm mcp     # the MCP server alone, into mcp/dist
```

See `AGENTS.md` for the repo layout and rules. Deploys to Cloudflare Pages (`.output/public`).

## Sponsors

Liquid Glass is free and MIT licensed, built and maintained by one person. Sponsors pay for the time that goes into new components, fixes and the docs.

<!-- Sponsor logos go here, by tier (Platinum, Gold, Silver): one row per sponsor in src/site/sponsors.tsx, one cell here. -->

**Gold**

<a href="https://thriveondev.com/?utm_source=github.com/bilalgursen/liquid-glass"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/sponsors/thriveondev-dark.svg"><img src=".github/sponsors/thriveondev.svg" alt="ThriveOnDev" width="240" height="72"></picture></a>

**Individual sponsors**

<a href="https://github.com/f"><img src="https://github.com/f.png?size=96" alt="@f" width="48" height="48"></a>

[Become a sponsor](https://github.com/sponsors/bilalgursen) · [Where your logo appears](https://liquidglass.onemorethink.dev/sponsors)

## License

MIT — see `LICENSE`.
