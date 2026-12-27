---
slug: notification-center
title: Notification Center
name: GlassNotificationCenter
file: glass-notification-center.tsx
kind: news
after: toast
sdk: Scroll Area
tempo: true
---
## decided
The news that has gone off the screen, kept until one has seen to it. Toast says it once and leaves, and its open pile lasts as long as the toasts do; Banner is one sentence over the page; Item is a row and knows nothing of news. This one keeps what Toast said, in groups, with what is unread.

| Piece | Part |
| --- | --- |
| the pane | GlassPanel, or GlassCard with `SURFACE_CARD`, or none |
| a row, its swipe and its menu | GlassItem in a bare GlassItemGroup |
| what scrolls | GlassScrollArea |
| a group's buttons, Clear | GlassSoftButton |
| folding | Alert's `FOLD_QUICK` and `useFold`, Item's own fold |
| nothing there | GlassEmptyState `sm` |
| the bell | GlassPopover, with Dock's count (GlassCounter on `PICKED_RED`) |
| what the toaster said | Toast's own queue (`subscribe`) |

Open and decided: it shows nothing as news arrives, a toast does that (one voice for a screen reader); it keeps nothing beyond the page (that is the user's server); a toast's action is not kept, since Undo is stale by then, but its link is; what is read or cleared here leaves the toaster, while a toast that is swiped away stays here, as on a phone.
## page
```ts
{
  slug: 'notification-center',
  group: 'components',
  title: 'Notification Center',
  name: 'GlassNotificationCenter',
  description: 'The news that has gone off the screen, kept until one has seen to it: newest first, in groups that fold behind their latest, on the page or behind a bell with a count.',
  verb: 'Remember',
  signature: 'A toast leaves, and its news waits here in its group.',
  hero: 'glass-notification-center-basic',
  blocks: [
    { type: 'when', use: ['What a toast said must be found again after it has gone', 'Many small events from several places that one goes through and clears: mail, builds, mentions'], avoid: ['News that is over once it is read: GlassToast alone', 'One thing that is going on right now: GlassDynamicIsland', 'The history of one record: GlassTimeline'] },
    { type: 'install', item: 'notification-center' },
    { type: 'note', text: 'The behaviour (the scrolling, the menus, the popover, the queue of toasts, focus and ARIA) comes from UI SDK\'s Scroll Area, Menu, Popover and Toast, so Notification Center needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.' },
    h('Usage'),
    { type: 'code', title: 'app.tsx', code: `import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'

export function Header() {
  const [news, setNews] = useToastNotifications()
  return (
    <header>
      <GlassNotificationBell items={news} onItemsChange={setNews} />
      <GlassToaster />
    </header>
  )
}` },
    { type: 'p', text: 'Now everything `toast()` says is kept. For news from a server, give `items` of your own; `onItemsChange` runs with what is left, or with one that is read now. Change your list at once and tell the server after it, or what was cleared shows again until the server has answered.' },
    h('Behaviour'),
    { type: 'p', text: 'Items are shown in the order you give them, newest first, and those with the same `group` stand together under its name, the group with the newest on top. A group shows `maxVisible` of them; the rest unfolds. While the pointer or the focus is in it, groups keep their places, so nothing moves away from under a hand.' },
    { type: 'p', text: 'Each one is cleared, marked as read or as unread from its menu, or drawn aside under a finger. A cross clears a group, and Clear everything. Pressing one that has an `href` or an `onSelect` reads it.' },
    { type: 'p', text: 'By itself it rests on the page. `variant="glass"` floats over what is behind it, and `variant="bare"` has no pane, for the inside of a GlassSheet. `GlassNotificationBell` is a button that opens into it: all of it is read once it closes.' },
    h('Examples'),
    { type: 'demo', id: 'glass-notification-center-toasts', title: 'With toasts' },
    { type: 'p', text: 'A toast tells the news, and the bell keeps it. One that is read or cleared in the bell leaves the screen too.' },
    h('API reference'),
    { type: 'props', rows: [
      { name: 'items', type: 'readonly GlassNotification[]', description: 'The notifications, newest first, when they are yours to keep.' },
      { name: 'defaultItems', type: 'readonly GlassNotification[]', default: '[]', description: 'The notifications at first, when it keeps them itself.' },
      { name: 'onItemsChange', type: '(items: readonly GlassNotification[]) => void', description: 'Runs with what is left, or with one that is read or unread now.' },
      { name: 'variant', type: "'panel' | 'glass' | 'bare'", default: "'panel'", description: 'Rests on the page, floats over it, or has no pane.' },
      { name: 'title', type: 'ReactNode', default: "'Notifications'", description: 'Its heading, and its name.' },
      { name: 'maxVisible', type: 'number', default: '3', description: 'How many of a group show before the rest folds behind them. Those without a group all show.' },
      { name: 'empty', type: 'ReactNode', default: 'a GlassEmptyState', description: 'What is there with nothing to show.' },
      { name: 'labels', type: 'Partial<GlassNotificationLabels>', default: 'English', description: 'Its words: `clear`, `clearGroup(group)`, `more(count)`, `less`, `unread(count)`, `isUnread`, `remove`, `markRead`, `markUnread`, `options`, `empty`.' },
      { name: 'locale', type: 'string', default: 'the page\'s', description: 'The language of the times.' },
      { name: 'className', type: 'string', description: 'On the whole of it: its width (22rem by default) and how tall it may be (32rem by default). Other attributes go to the same element.' },
      { name: 'GlassNotification id', type: 'string', description: 'Its own, among all of them. Required.' },
      { name: 'GlassNotification title', type: 'ReactNode', description: 'What happened, or who it is from. Required.' },
      { name: 'GlassNotification description', type: 'ReactNode', description: 'More of it, under the title.' },
      { name: 'GlassNotification group', type: 'string', description: 'What it belongs to: Mail, a project.' },
      { name: 'GlassNotification media', type: 'ReactNode', default: 'the mark of its `type`', description: 'Before the words: a GlassAvatar, an icon.' },
      { name: 'GlassNotification type', type: "'info' | 'success' | 'warning' | 'error'", description: 'What it is about, for its mark.' },
      { name: 'GlassNotification time', type: 'Date | number | string', description: 'When it was, told as long ago as it is.' },
      { name: 'GlassNotification read', type: 'boolean', default: 'false', description: 'Whether it has been seen.' },
      { name: 'GlassNotification actions', type: 'ReactNode', description: 'Buttons of its own at the end of the row: a GlassItemAction.' },
      { name: 'GlassNotification href', type: 'string', description: 'Where it leads: the row is a link.' },
      { name: 'GlassNotification onSelect', type: '(event) => void', description: 'Runs when it is pressed. `event.preventDefault()` keeps a link from being followed, for a router of yours.' },
      { name: 'GlassNotificationBell size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'The button: 32, 40 or 48 px.' },
      { name: 'GlassNotificationBell variant', type: "'glass' | 'plain'", default: "'glass'", description: '`plain`: no glass of its own, for a bar or a panel that is glass already, such as GlassNavbar.' },
      { name: 'GlassNotificationBell icon', type: 'ReactNode', default: 'a bell', description: 'An icon of yours in its place.' },
      { name: 'GlassNotificationBell label', type: 'string', default: "'Notifications'", description: 'What a screen reader says for the button, before how many are unread.' },
      { name: 'GlassNotificationBell readOnClose', type: 'boolean', default: 'true', description: 'Whether all of it is read once it closes.' },
      { name: 'GlassNotificationBell align', type: "'start' | 'center' | 'end'", default: "'end'", description: 'Which edge of the button it is in line with.' },
      { name: 'GlassNotificationBell className', type: 'string', description: 'On the button.' },
      { name: 'useToastNotifications({ toaster })', type: 'Toaster', default: '`toast`', description: 'The queue it listens to, for one of your own from `createToaster()`.' },
      { name: 'useToastNotifications({ defaultItems })', type: 'readonly GlassNotification[]', default: '[]', description: 'The notifications at first.' },
      { name: 'useToastNotifications({ limit })', type: 'number', default: '50', description: 'How many are kept; the oldest go.' },
      { name: 'useToastNotifications({ from })', type: '(toast) => Partial<GlassNotification> | null', description: 'What a toast does not say: its group, its picture, where it leads. `null` keeps none of that toast.' },
    ] },
    { type: 'p', text: 'GlassNotificationBell takes `items`, `defaultItems`, `onItemsChange`, `title`, `maxVisible`, `empty`, `labels` and `locale` as above, and `open`, `defaultOpen`, `onOpenChange`, `tempo` and `surface` as GlassPopover does.' },
    { type: 'p', text: '`useToastNotifications` gives the notifications and the function that changes them: `const [items, setItems] = useToastNotifications(options)`. Everything is optional. They last as long as the page is open; keep them on your server if they must last longer.' },
    h('Accessibility'),
    { type: 'list', items: ['Each group is a named list, and a row says its time and whether it is unread.', 'Everything a finger does by drawing a row aside is in the row\'s menu, for the keyboard and a screen reader.', 'The focus goes on to the next row, the next group or the whole as what had it is cleared.', 'Nothing is announced as it arrives here: a toast says it once.', 'The bell says how many are unread. It opens with the focus on the pane, so a second Enter clears nothing.', 'With reduced motion rows and groups only fade.'] },
  ],
},
```
## item
```ts
{ name: 'notification-center', title: 'GlassNotificationCenter', description: 'Remember: what toasts said, kept in groups that fold, on the page or behind a bell with a count of what is unread. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-notification-center.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'notification-center', text: 'Notification Center: what toasts said, kept in groups until it is read or cleared, with a bell that counts and opens into it.' },
```
## task
Keep what our toasts say in a Notification Center: a bell in the header with the count of unread ones, grouped by where they come from.
## also
inbox|notification bell|alerts list|unread count|activity inbox|notification drawer|notification list
## skill
| Remember | news kept until it is read or cleared, with a bell | `GlassNotificationCenter` | `notification-center` |
## imports
| `GlassNotificationCenter` | `glass-notification-center` | `items`, `defaultItems`, `onItemsChange`, `variant`, `maxVisible`, `labels`; `GlassNotificationBell` (`size`, `readOnClose`), `useToastNotifications(options)` |
## agents
- `glass-notification-center.tsx` (remember): GlassItem's rows on one pane, no host in a row. What comes and goes is `useKept` (what has left the list stays for FOLD's 250 ms, folded) for groups and rows alike, except a row that was asked to go from its own menu or under a finger (`gone`): GlassItem folds that itself, and kept here it would come back for a moment. A row that waits behind the fold opens as one before it goes, so the pane keeps its height. `useGroups` holds the order while the pointer or the focus is inside: moved in the page, a group would take an open menu along; put in order later, `Moves` slides them. What is shown is `useItems`: yours, but for the moment between a change made here and your answer (`useAnswers`), and `now` is what the next change starts from. The times share one clock (`useMinute`, null on the server). `useToastNotifications` tells an updated toast from a new one with the same id by the queue's `order`. The bell's count is placed from the icon and not from the button, because GlassPopover moves what holds the icon.
## index
export { GlassNotificationBell, GlassNotificationCenter, useToastNotifications, type GlassNotification, type GlassNotificationBellProps, type GlassNotificationCenterProps, type GlassNotificationLabels, type GlassToastNotificationsOptions } from './glass-notification-center'
## shared
none
## edges
- The items: refused, 700 ms late, set from outside, twelve changes in a row, two of one id, an empty id and title, there with its first news in one update (Kept, Refusing, Late, Twice, AtOnce).
- Data: none, two hundred, very long names, a long address, Arabic, an emoji (Many, Empty, Long); times now, ahead, yesterday, a week, a year ago, a wrong date, none (Times).
- News while somebody is at it: the open menu and the focus stay, groups keep their places, and set themselves right after.
- Clearing: one, the last of a group, a group, all; the pane's height on the way, and where the focus goes each time.
- Toasts: new, updated, at work and done, skipped, cleared here, the same id anew, over the limit (Toasts).
- The bell: count, 99+, sizes, Enter twice, Escape, chosen, opened and shut by you, read on close or not, 320 by 480 (InBell, BellKept).
- Pointer and finger: five quick presses, full swipe, part of one, tap; its own button is not a press on the row (Pressed). In a form nothing sends it (InForm).
- Where it stands: nine places and eight looks by machine; w-full, w-fit, max-w, own height, corners, words, ref and handlers (Wide, Own).
- Glass and theme: light, dark, no WebGL2, forced colours, coloured marks on the glass; one canvas.
- Motion: reduced motion; the width of the page while things unfold at 500, 390 and 320 px.
- React and the server: StrictMode, server and browser the same in another zone, twenty mounts.
- After what the judges found elsewhere: a parent that answers 80 ms late while two groups are cleared one after the other, and one cleared in the bell as it shuts (Soon); titles, pictures and actions made anew by a page that renders all the time, also with a menu open (Drawn). The two late ones failed before; a judge found the first one too.
## results
check.cjs PASS, consistent.cjs CONSISTENT, hooks PASS, tsc only the 2 known errors, shoot ALL PASS (2 demos, looked at in light and dark), edges.cjs ALL PASS (all parts), scenes.cjs ALL PASS (19 scenes). Six breaks made on purpose, each seen by a test. Not tried: Safari, Firefox, a real phone, a real screen reader, real smoothness.
