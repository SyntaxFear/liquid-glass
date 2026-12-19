<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMenubar

> File, Edit, View along the top of an app: words in one body of glass. Open one, move along the bar, and the glass of the menu goes with you, as large as each menu it comes to.

```tsx
'use client'

import { useState } from 'react'

import { GlassMenuCheckboxItem, GlassMenuGroup, GlassMenuItem, GlassMenuLabel, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press File: the glass of its menu grows out of the word. Now move along the bar, or press and hold
// and move: the same glass goes with you from menu to menu, and is as large as each. With the
// keyboard, ← and → go along the bar, open or not, and ↓ goes into the menu.
// Behind it, only the Press demo's fine grid on the page's own colour.
export default function Demo() {
  const [days, setDays] = useState(true)
  const [notes, setNotes] = useState(false)
  const [zoom, setZoom] = useState('100')
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassMenubar aria-label="Itinerary" className="justify-center">
        <GlassMenubarMenu>
          <GlassMenubarTrigger>File</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+n">
              New trip
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+o">
              Open…
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuSub>
              <GlassMenuSubTrigger>Open recent</GlassMenuSubTrigger>
              <GlassMenuSubContent>
                <GlassMenuItem>Georgia in May</GlassMenuItem>
                <GlassMenuItem>Lisbon</GlassMenuItem>
                <GlassMenuItem>Oslo, long weekend</GlassMenuItem>
              </GlassMenuSubContent>
            </GlassMenuSub>
            <GlassMenuSeparator />
            <GlassMenuItem shortcut="mod+p">
              Print
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem shortcut="mod+z">
              Undo
              <GlassMenuShortcut />
            </GlassMenuItem>
            <GlassMenuItem shortcut="mod+shift+z" disabled>
              Redo
              <GlassMenuShortcut />
            </GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>View</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuCheckboxItem value="days" checked={days} onCheckedChange={setDays}>
              Day by day
            </GlassMenuCheckboxItem>
            <GlassMenuCheckboxItem value="notes" checked={notes} onCheckedChange={setNotes}>
              Notes
            </GlassMenuCheckboxItem>
            <GlassMenuSeparator />
            <GlassMenuGroup>
              <GlassMenuLabel>Zoom</GlassMenuLabel>
              <GlassMenuRadioGroup value={zoom} onValueChange={setZoom}>
                <GlassMenuRadioItem value="100">Actual size</GlassMenuRadioItem>
                <GlassMenuRadioItem value="fit">Fit the window</GlassMenuRadioItem>
              </GlassMenuRadioGroup>
            </GlassMenuGroup>
          </GlassMenubarContent>
        </GlassMenubarMenu>
        <GlassMenubarMenu>
          <GlassMenubarTrigger>Help</GlassMenubarTrigger>
          <GlassMenubarContent>
            <GlassMenuItem>Keyboard shortcuts</GlassMenuItem>
            <GlassMenuItem>Write to us</GlassMenuItem>
          </GlassMenubarContent>
        </GlassMenubarMenu>
      </GlassMenubar>
    </div>
  )
}
```

**Use it for**

- An editor, or any app one works in for hours, with more commands than a toolbar shows.
- Commands people look for by kind, and whose shortcuts they learn there.

**Not for**

- The sections of a site or an app: use Navigation Menu, Tab Bar or Sidebar.
- One menu, or a few actions that are always the same: use Menu or Button Group.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menubar.json
```

> The behaviour (the keys along the bar and through the menus, the way of the pointer, typing to an item, focus, ARIA) comes from UI SDK's Menubar and Menu, so Menubar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'

// A menu only writes its shortcuts down: bind them where the action is.
useShortcut('mod+s', save)

<GlassMenubar aria-label="Editor">
  <GlassMenubarMenu>
    <GlassMenubarTrigger>File</GlassMenubarTrigger>
    <GlassMenubarContent>
      <GlassMenuItem onSelect={openFile}>Open…</GlassMenuItem>
      <GlassMenuItem shortcut="mod+s" onSelect={save}>Save <GlassMenuShortcut /></GlassMenuItem>
    </GlassMenubarContent>
  </GlassMenubarMenu>
  <GlassMenubarMenu>
    <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
    <GlassMenubarContent>
      <GlassMenuItem onSelect={undo}>Undo</GlassMenuItem>
    </GlassMenubarContent>
  </GlassMenubarMenu>
</GlassMenubar>
```

A menu grows out of its word as Menu does out of its button, and opens on the press, so one can press, move to a command and let go. Along the bar nothing closes and opens: the glass is one surface, which goes from the box of one menu to that of the next within 250 ms and never past it, with the new rows riding on it. Turned round half way, it goes on from where it is. The keyboard changes menus at once. What stands in the menus are Menu's own parts.

## Examples

### No room for the words

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'

const menus = [
  { word: 'File', items: ['New trip', 'Open…', 'Print'] },
  { word: 'Edit', items: ['Undo', 'Redo', 'Find…'] },
  { word: 'View', items: ['Day by day', 'Map', 'Costs'] },
  { word: 'Share', items: ['Invite someone', 'Copy the link'] },
]

// Drag the slider: the window gets narrower, and where the words no longer fit the bar folds into one
// menu, with a submenu for each of them. The children are the same; nothing is written twice.
export default function Demo() {
  const [width, setWidth] = useState(100)
  return (
    <div className="flex h-[22rem] w-full max-w-md flex-col items-center gap-6">
      {/* A page: the bar is glass over it. */}
      <div className="flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]" style={{ width: `${width}%` }}>
        <GlassMenubar size="sm" aria-label="Window" className="bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900">
          {menus.map(({ word, items }) => (
            <GlassMenubarMenu key={word}>
              <GlassMenubarTrigger>{word}</GlassMenubarTrigger>
              <GlassMenubarContent>
                {items.slice(0, 2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
                {items.length > 2 && <GlassMenuSeparator />}
                {items.slice(2).map((item) => (
                  <GlassMenuItem key={item}>{item}</GlassMenuItem>
                ))}
              </GlassMenubarContent>
            </GlassMenubarMenu>
          ))}
        </GlassMenubar>
        <div className="p-4 text-neutral-900 dark:text-white">
          <p className="text-[15px] font-medium">Georgia in May</p>
          <p className="mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400">Land in Tbilisi on Monday at 16:40. The baths are booked for Tuesday, and the car for Kazbegi waits on Wednesday morning.</p>
        </div>
      </div>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

This example also uses Slider:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

The bar measures itself against what it stands in. Where its words do not fit it folds into one Menu, in which each of its menus is a submenu, and unfolds when there is room again; the focus stays with it. The children are written once. `menuLabel` is the word of that one button.

## From the keyboard

Desktop apps put the focus on the bar with F10. A controller does it.

```tsx
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassMenubar, createMenubarController } from '@/components/liquid-glass/glass-menubar'

const bar = createMenubarController()

useShortcut('f10', () => bar.focus(), { allowInInput: true })

<GlassMenubar aria-label="Editor" controller={bar}>…</GlassMenubar>
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Button Group. |
| `aria-label` | `string` | `'Main menu'` | Names the bar for a screen reader. |
| `menuLabel` | `string` | `'Menu'` | The word of the one menu it folds into. |
| `disabled` | `boolean` | `false` | Stops every menu from opening. The words can still be reached. |
| `loop` | `boolean` | `true` | Whether the arrow keys go round from the last menu to the first. |
| `controller` | `MenubarController` | — | `createMenubarController()`: `focus`, `close` and `isOpen` from outside. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: a menu opens in 250 ms and closes in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the bar is; the menus are always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the room it stands in (`w-full` by default). The bar is as wide as its words; `justify-center` puts it in the middle. |
| `GlassMenubarMenu open / defaultOpen / onOpenChange` | `boolean / boolean / (open: boolean) => void` | — | Control one menu yourself, or let it keep its own state. |
| `GlassMenubarTrigger disabled` | `boolean` | `false` | Dims the word and keeps its menu shut. |
| `GlassMenubarTrigger children` | `ReactNode` | — | The word, or an icon with an `aria-label`. |
| `GlassMenubarContent className` | `string` | — | On the menu: its width (at least 11rem by default; `min-w-56` for more). |
| `GlassMenuItem …` | `Menu` | — | Everything that stands in a menu is Menu's: see its page. |

## Accessibility

- The WAI-ARIA menubar pattern: one tab stop, ← and → (turned round where the text runs right to left), Home, End and typing move along the words; ↓, Enter or Space open a menu on its first item, ↑ on its last.
- In a menu, ← and → go on to the menu beside it, or into and out of a submenu. Escape closes it and puts the focus back on its word.
- A disabled word can be reached and read, and does not open.
- Folded, it is a button that opens a menu, as Menu is. With reduced motion nothing travels; without WebGL2 it is a plain frosted bar and lists.

Source: https://liquidglasskit.vercel.app/docs/menubar
