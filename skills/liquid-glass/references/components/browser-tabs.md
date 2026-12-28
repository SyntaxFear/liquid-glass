<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBrowserTabs

> The pages or files that are open, side by side in one bar. Each can be closed or dragged to another place, and a new one opens at the end.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Image01Icon, MapsIcon, Note01Icon } from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'

import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const PAGES: GlassBrowserTab[] = [
  { value: 'trip', label: 'Trip to Lisbon', icon: <HugeiconsIcon icon={Note01Icon} /> },
  { value: 'map', label: 'Map', icon: <HugeiconsIcon icon={MapsIcon} /> },
  { value: 'photos', label: 'Photos', icon: <HugeiconsIcon icon={Image01Icon} /> },
]

// Close a tab: the others keep their width until the pointer has left the bar, so the next cross lies
// where the last one was. The plus opens a new one, and a tab can be dragged to another place.
// Behind the bar, the Press demo's fine grid on the page's own colour, centred on it: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [tabs, setTabs] = useState(PAGES)
  const [tab, setTab] = useState<string | null>('trip')
  const count = useRef(0)
  const add = () => {
    const value = `new-${++count.current}`
    setTabs((all) => [...all, { value, label: `Untitled ${count.current}`, icon: <HugeiconsIcon icon={Note01Icon} /> }])
    setTab(value)
  }
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-col items-center justify-center gap-4">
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
      <GlassBrowserTabs aria-label="Open pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={add}>
        {tabs.map((page) => (
          <GlassBrowserTabsPanel key={page.value} value={page.value} className="px-4 text-center text-sm text-black/60 dark:text-white/60">
            {page.label}
          </GlassBrowserTabsPanel>
        ))}
        {tabs.length === 0 && <p className="text-sm text-black/60 dark:text-white/60">Nothing is open.</p>}
      </GlassBrowserTabs>
    </div>
  )
}
```

**Use it for**

- Pages, files, chats or queries that people open and close as they work
- An editor, a browser, a terminal or a workspace with several things at once

**Not for**

- A fixed set of two to five views: GlassTabs
- The main sections of an app: GlassTabBar or GlassSidebar

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/browser-tabs.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (one tab stop, the arrow keys, Home and End, tabs tied to their panels) comes from UI SDK's Tabs, so Browser Tabs needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'

const [tabs, setTabs] = useState<GlassBrowserTab[]>([
  { value: 'trip', label: 'Trip to Lisbon' },
  { value: 'map', label: 'Map' },
])
const [tab, setTab] = useState<string | null>('trip')

<GlassBrowserTabs
  aria-label="Open pages"
  items={tabs}
  onItemsChange={setTabs}
  value={tab}
  onValueChange={setTab}
  onAdd={() => {
    const value = crypto.randomUUID()
    setTabs((all) => [...all, { value, label: 'Untitled' }])
    setTab(value)
  }}
>
  {tabs.map((page) => (
    <GlassBrowserTabsPanel key={page.value} value={page.value}>{page.label}</GlassBrowserTabsPanel>
  ))}
</GlassBrowserTabs>
```

## Behaviour

The tabs share the bar: the more there are the narrower each is, until its name could no longer be read. From there on the row scrolls sideways, with the wheel of a mouse too. A name that is cut is whole in a tooltip.

When the tab that is seen is closed, the one that took its place is seen, or the one before it at the end of the row. Closed with the mouse, the others keep their width until the pointer has left the bar, so the next cross lies where the last one was. The middle mouse button closes too. With a finger only the tab that is seen has a cross.

`onClose` runs before a tab goes. Return `false`, or a promise of it, to keep the tab: ask there about words that are not saved.

Without a `value` of yours the row sees to it that one tab is seen as long as there are any: the first of those that come late, and the one in its place when the one that was seen is taken away.

## Examples

### Pinned, unsaved, and asked before it closes

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { File01Icon, Home01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'

const file = <HugeiconsIcon icon={File01Icon} />
const FILES: GlassBrowserTab[] = [
  { value: 'home', label: 'Home', icon: <HugeiconsIcon icon={Home01Icon} />, pinned: true },
  { value: 'letter', label: 'Letter to Ada', icon: file, unsaved: true },
  { value: 'budget', label: 'Budget', icon: file },
]

// The pinned one shows its icon alone and stays first. The letter is not saved: close it, and you are
// asked before it goes. `onClose` waits for the answer, and `false` keeps the tab.
export default function Demo() {
  const [ask] = useState(() => createConfirm())
  const [name, setName] = useState('')
  const mayClose = async (item: GlassBrowserTab) => {
    if (!item.unsaved) return true
    setName(item.label)
    return ask()
  }
  return (
    <div className="w-full max-w-md py-8">
      <GlassBrowserTabs aria-label="Open files" defaultItems={FILES} defaultValue="letter" onClose={mayClose}>
        <GlassBrowserTabsPanel value="home" className="mt-4 px-4 text-sm">All your files.</GlassBrowserTabsPanel>
        <GlassBrowserTabsPanel value="letter" className="mt-4 px-4 text-sm">Dear Ada, the garden is in bloom again.</GlassBrowserTabsPanel>
        <GlassBrowserTabsPanel value="budget" className="mt-4 px-4 text-sm">Rent, food, trains.</GlassBrowserTabsPanel>
      </GlassBrowserTabs>
      <GlassDialog alert controller={ask.controller}>
        <GlassDialogContent>
          <GlassDialogTitle>Close {name}?</GlassDialogTitle>
          <GlassDialogDescription>What you wrote is not saved yet.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Keep it</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="confirm">
              Close it
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

This example also uses Dialog:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json
```

A `pinned` tab stands first and shows its icon alone. `unsaved` puts a dot after the name, and `loading` a turning mark in place of the icon.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassBrowserTab[]` | — | The tabs in order, when they are yours to keep. |
| `defaultItems` | `GlassBrowserTab[]` | — | The tabs at first, when the row keeps them itself. |
| `onItemsChange` | `(items: GlassBrowserTab[]) => void` | — | Runs with the tabs that are left once one was closed, and in their new order once one was moved. |
| `value` | `string \| null` | — | The tab that is seen, `null` for none. |
| `defaultValue` | `string \| null` | — | The tab that is seen at first. Default: the first one. |
| `onValueChange` | `(value: string \| null) => void` | — | Runs with the tab that is seen now, also when the last one was closed. `null` once none is left. |
| `onAdd` | `() => void` | — | Puts a plus at the end of the row, and runs when it is pressed: put your new tab into `items`. Without a `value` of yours it is then the one that is seen. |
| `onClose` | `(item: GlassBrowserTab) => unknown` | — | Runs before a tab closes. `false`, or a promise of it, keeps it. |
| `sortable` | `boolean` | `true` | Tabs can be moved, by hand and with Shift and the arrow keys. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The bar is 32, 40 or 48 px tall. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain` is a quiet ground without glass, for a panel or a window that is glass already. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `tempo` | `'default' \| 'quick'` | `'default'` | How fast its glass moves. |
| `aria-label` | `string` | — | What the row is, for a screen reader ("Open files"). |
| `labels` | `Partial<GlassBrowserTabsLabels>` | — | The words it brings itself: `add`, `close`, `unsaved`, `loading`, `closed` and `moved`. |
| `announce` | `Partial<GlassSortableAnnounce>` | — | What a screen reader is told while a tab is in the hand, as GlassSortableList's. |
| `children` | `ReactNode` | — | The panels. They stand after the bar in the page, with no box around both. |
| `className` | `string` | — | On the bar: its width. It is as wide as its place by default. Other attributes go to the same element. |
| `GlassBrowserTab value` | `string` | — | Its own in the row. |
| `GlassBrowserTab label` | `string` | — | Its name. |
| `GlassBrowserTab icon` | `ReactNode` | — | Before the name: the sign of a page, the icon of a file. |
| `GlassBrowserTab pinned` | `boolean` | `false` | It stands first, shows its icon alone (without one the first letter of its name) and has no cross. |
| `GlassBrowserTab unsaved` | `boolean` | `false` | A dot after its name, read out as "unsaved". |
| `GlassBrowserTab loading` | `boolean` | `false` | A turning mark in place of the icon. |
| `GlassBrowserTab closable` | `boolean` | `true` | Whether it can be closed. A pinned one cannot, unless you say so. |
| `GlassBrowserTabsPanel value` | `string` | — | The tab it belongs to. |
| `GlassBrowserTabsPanel keepMounted` | `boolean` | `false` | It stays in the page, unseen, while another tab is seen, and keeps what was done in it. |
| `GlassBrowserTabsPanel className` | `string` | — | Your own classes. Other attributes go to the same element. |

## Accessibility

- The row is one tab stop: arrow keys, Home and End go along it and show the tab, turned round in right-to-left pages.
- Delete or Backspace closes the tab with the focus, and the focus goes to the one that took its place, or to the plus once none is left.
- Shift and an arrow key move the tab, and its new place is read out.
- The crosses are for the pointer alone. A screen reader finds one button after the row that closes the tab that is seen.
- With reduced motion nothing slides.

Source: https://liquidglasskit.vercel.app/docs/browser-tabs
