<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNotificationCenter

> The news that has gone off the screen, kept until one has seen to it: newest first, in groups that fold behind their latest, on the page or behind a bell with a count.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, GitBranchIcon, Mail01Icon } from '@hugeicons/core-free-icons'

import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const ago = (minutes: number) => Date.now() - minutes * 60_000
const mail = <HugeiconsIcon icon={Mail01Icon} />
const calendar = <HugeiconsIcon icon={Calendar03Icon} />
const branch = <HugeiconsIcon icon={GitBranchIcon} />

const NEWS = [
  { id: 'contract', group: 'Mail', title: 'Inès Moreau', description: 'The contract is signed. Thank you both!', media: mail, time: ago(2) },
  { id: 'photos', group: 'Mail', title: 'Hollis Grant', description: 'Photos from Saturday', media: mail, time: ago(48) },
  { id: 'invoice', group: 'Mail', title: 'Studio North', description: 'Invoice 214 is ready', media: mail, time: ago(180), read: true },
  { id: 'train', group: 'Mail', title: 'Rail Europe', description: 'Your seats to Lyon', media: mail, time: ago(1500), read: true },
  { id: 'review', group: 'Calendar', title: 'Design review', description: 'In ten minutes, Room 2', media: calendar, time: ago(5) },
  { id: 'build', group: 'Website', title: 'Preview is ready', description: 'branch new-header', media: branch, time: ago(260), read: true },
]

// Two of Mail show, the rest is behind them: "2 more" unfolds it. Clear one from its three dots, or draw it aside
// under a finger; clear a group with its cross, or everything at the top. The dot says what is unread, and the
// same menu turns it.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the pane:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[34rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <GlassNotificationCenter defaultItems={NEWS} maxVisible={2} />
    </div>
  )
}
```

**Use it for**

- What a toast said must be found again after it has gone
- Many small events from several places that one goes through and clears: mail, builds, mentions

**Not for**

- News that is over once it is read: GlassToast alone
- One thing that is going on right now: GlassDynamicIsland
- The history of one record: GlassTimeline

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/notification-center.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the scrolling, the menus, the popover, the queue of toasts, focus and ARIA) comes from UI SDK's Scroll Area, Menu, Popover and Toast, so Notification Center needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'

export function Header() {
  const [news, setNews] = useToastNotifications()
  return (
    <header>
      <GlassNotificationBell items={news} onItemsChange={setNews} />
      <GlassToaster side="bottom" />
    </header>
  )
}
```

Now everything `toast()` says is kept. To add your server's to them: `setNews((now) => [...now, ...theirs])`. For news that is all the server's, give `items` of your own; `onItemsChange` runs with what is left, or with one that is read now. Change your list at once and tell the server after it, or what was cleared shows again until the server has answered.

## Behaviour

Items are shown in the order you give them, newest first, and those with the same `group` stand together under its name, the group with the newest on top. A group shows `maxVisible` of them; the rest unfolds. While the pointer or the focus is in it, groups keep their places, so nothing moves away from under a hand.

Each one is cleared, marked as read or as unread from its menu, or drawn aside under a finger. A cross clears a group, and Clear everything. Pressing one that has an `href` or an `onSelect` reads it.

By itself it rests on the page. `variant="glass"` floats over what is behind it, and `variant="bare"` has no pane, for the inside of a GlassSheet. `GlassNotificationBell` is a button that opens into it: all of it is read once it closes.

## Examples

### With toasts

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { SentIcon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const NEWS = [
  { title: 'Preview is ready', description: 'branch new-header', type: 'success', data: 'Website' },
  { title: 'Inès Moreau', description: 'The contract is signed.', type: 'default', data: 'Mail' },
  { title: 'The backup did not finish', description: 'It will try again tonight', type: 'warning', data: 'Storage' },
  { title: 'Hollis Grant', description: 'Photos from Saturday', type: 'default', data: 'Mail' },
] as const

// Press Send: a toast tells the news and goes by itself, and the bell keeps it and counts. Press the bell: it opens into
// what was said, and what one has seen there is read once it closes. Clear one while its toast still shows, and
// that goes too.
// The toaster here is the demo's own (`createToaster`); in an app, `useToastNotifications()` listens to `toast`.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the buttons:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [toast] = useState(() => createToaster())
  const [news, setNews] = useToastNotifications({ toaster: toast, from: ({ data }) => ({ group: data as string }) })
  const count = useRef(0)
  // The toasts leave with the demo.
  useEffect(() => () => void toast.dismiss(), [toast])
  return (
    <div className="relative isolate flex h-[28rem] w-full max-w-xl items-start justify-center pt-20">
      <div aria-hidden className="absolute inset-x-0 top-26 -z-10 flex -translate-y-1/2 justify-center overflow-clip">
        <div className="grid shrink-0 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
              <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <GlassButton size="lg" icon={<HugeiconsIcon icon={SentIcon} />} iconPosition="start" onClick={() => toast(NEWS[count.current++ % NEWS.length])}>
          Send
        </GlassButton>
        <GlassNotificationBell size="lg" align="center" items={news} onItemsChange={setNews} />
      </div>
      <GlassToaster toaster={toast} />
    </div>
  )
}
```

A toast tells the news, and the bell keeps it. One that is read or cleared in the bell leaves the screen too.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly GlassNotification[]` | — | The notifications, newest first, when they are yours to keep. |
| `defaultItems` | `readonly GlassNotification[]` | `[]` | The notifications at first, when it keeps them itself. |
| `onItemsChange` | `(items: readonly GlassNotification[]) => void` | — | Runs with what is left, or with one that is read or unread now. |
| `variant` | `'panel' \| 'glass' \| 'bare'` | `'panel'` | Rests on the page, floats over it, or has no pane. |
| `title` | `ReactNode` | `'Notifications'` | Its heading, and its name. |
| `maxVisible` | `number` | `3` | How many of a group show before the rest folds behind them. Those without a group all show. |
| `empty` | `ReactNode` | `a GlassEmptyState` | What is there with nothing to show. |
| `labels` | `Partial<GlassNotificationLabels>` | `English` | Its words: `clear`, `clearGroup(group)`, `more(count)`, `less`, `unread(count)`, `isUnread`, `remove`, `markRead`, `markUnread`, `options`, `empty`. |
| `locale` | `string` | `the page's` | The language of the times. |
| `className` | `string` | — | On the whole of it: its width (22rem by default) and how tall it may be (32rem by default). Other attributes go to the same element. |
| `GlassNotification id` | `string` | — | Its own, among all of them. Required. |
| `GlassNotification title` | `ReactNode` | — | What happened, or who it is from. Required. |
| `GlassNotification description` | `ReactNode` | — | More of it, under the title. |
| `GlassNotification group` | `string` | — | What it belongs to: Mail, a project. |
| `GlassNotification media` | `ReactNode` | `the mark of its `type`` | Before the words: a GlassAvatar, an icon. |
| `GlassNotification type` | `'info' \| 'success' \| 'warning' \| 'error'` | — | What it is about, for its mark. |
| `GlassNotification time` | `Date \| number \| string` | — | When it was, told as long ago as it is. |
| `GlassNotification read` | `boolean` | `false` | Whether it has been seen. |
| `GlassNotification actions` | `ReactNode` | — | Buttons of its own at the end of the row: a GlassItemAction. |
| `GlassNotification href` | `string` | — | Where it leads: the row is a link. |
| `GlassNotification onSelect` | `(event) => void` | — | Runs when it is pressed. `event.preventDefault()` keeps a link from being followed, for a router of yours. |
| `GlassNotificationBell size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The button: 32, 40 or 48 px. |
| `GlassNotificationBell variant` | `'glass' \| 'plain'` | `'glass'` | `plain`: no glass of its own, for a bar or a panel that is glass already, such as GlassNavbar. |
| `GlassNotificationBell icon` | `ReactNode` | `a bell` | An icon of yours in its place. |
| `GlassNotificationBell label` | `string` | `'Notifications'` | What a screen reader says for the button, before how many are unread. |
| `GlassNotificationBell readOnClose` | `boolean` | `true` | Whether all of it is read once it closes. |
| `GlassNotificationBell align` | `'start' \| 'center' \| 'end'` | `'end'` | Which edge of the button it is in line with. |
| `GlassNotificationBell className` | `string` | — | On the button. Other attributes go to it too. |
| `useToastNotifications({ toaster })` | `Toaster` | ``toast`` | The queue it listens to, for one of your own from `createToaster()`. |
| `useToastNotifications({ defaultItems })` | `readonly GlassNotification[]` | `[]` | The notifications at first. |
| `useToastNotifications({ limit })` | `number` | `50` | How many are kept; the oldest go. |
| `useToastNotifications({ from })` | `(toast) => Partial<GlassNotification> \| null` | — | What a toast does not say: its group, its picture, where it leads. `null` keeps none of that toast. |

GlassNotificationBell takes `items`, `defaultItems`, `onItemsChange`, `title`, `maxVisible`, `empty`, `labels` and `locale` as above, and `open`, `defaultOpen`, `onOpenChange`, `tempo` and `surface` as GlassPopover does.

`useToastNotifications` gives the notifications and the function that changes them: `const [items, setItems] = useToastNotifications(options)`. Everything is optional. They last as long as the page is open; keep them on your server if they must last longer.

## Accessibility

- Each group is a named list, and a row says its time and whether it is unread.
- Everything a finger does by drawing a row aside is in the row's menu, for the keyboard and a screen reader.
- The focus goes on to the next row, the next group or the whole as what had it is cleared.
- Nothing is announced as it arrives here: a toast says it once.
- The bell says how many are unread. It opens with the focus on the pane, so a second Enter clears nothing.
- With reduced motion rows and groups only fade.

Source: https://liquidglasskit.vercel.app/docs/notification-center
