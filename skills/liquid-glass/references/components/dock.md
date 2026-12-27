<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDock

> A row of icons at the foot of a window for what one goes back to all day. They grow under the pointer, and nothing around them moves.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Delete02Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Move the pointer along the row: the icon under it grows and its neighbours with it. Press Notes,
// which takes a moment to start: it hops until it is open, and then has its dot.
// Behind the dock, the Press demo's fine grid on the page's own colour, centred on it: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [notes, setNotes] = useState(false)
  const start = async () => {
    if (!notes) await new Promise((done) => setTimeout(done, 1600))
    setNotes(true)
  }
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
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
      <GlassDock aria-label="Apps">
        <GlassDockItem label="Mail" icon={<HugeiconsIcon icon={Mail01Icon} />} badge={3} running />
        <GlassDockItem label="Calendar" icon={<HugeiconsIcon icon={Calendar03Icon} />} running />
        <GlassDockItem label="Notes" icon={<HugeiconsIcon icon={Note01Icon} />} running={notes} onSelect={start} />
        <GlassDockItem label="Music" icon={<HugeiconsIcon icon={MusicNote03Icon} />} />
        <GlassDockSeparator />
        <GlassDockItem label="Bin" icon={<HugeiconsIcon icon={Delete02Icon} />} />
      </GlassDock>
    </div>
  )
}
```

**Use it for**

- The apps of a desktop, the rooms of a house, the tools of a studio: five to ten things one goes back to all day
- Each is known by its icon, and some are open or have news

**Not for**

- The main sections of an app on a phone: GlassTabBar, which has room for their words
- Tools for what is on the page: GlassToolbar

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dock.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (one tab stop, the arrow keys, disabled items that stay reachable, the names, ARIA) comes from UI SDK's Toolbar and Tooltip, so Dock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'

<GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
  <GlassDockItem label="Mail" icon={<MailIcon />} badge={3} running onSelect={() => open('mail')} />
  <GlassDockItem label="Notes" icon={<NoteIcon />} onSelect={() => start('notes')} />
  <GlassDockSeparator />
  <GlassDockItem label="Help" icon={<HelpIcon />} asChild>
    <a href="/help" />
  </GlassDockItem>
</GlassDock>
```

## Behaviour

Under a mouse the icon grows by half and its neighbours less and less. The icon stays under the pointer, and the box of the dock in your page keeps its size, so nothing beside it moves. With the arrow keys the focused icon grows in the same way. A finger changes no sizes, nor does a browser without WebGL2. With little room beside the row the icons grow less, or not at all, so that the page never gets wider. In a box that cuts what stands out of it, leave about 24 px above the dock.

Return a promise from `onSelect` and the icon hops until it settles; a second press does nothing meanwhile. If it fails, the icon comes down and the failure is yours to show. Set `running` once the app is open: it puts a dot under the icon.

Where the row has no room it scrolls sideways and fades at the side where there is more. Place it with your own classes. A dock with nothing in it is not shown.

## Examples

### Tiles with colours of their own

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Camera01Icon, Mail01Icon, MusicNote03Icon, Note01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'

const apps = [
  { id: 'mail', label: 'Mail', icon: Mail01Icon, color: '#1e6ef4', line: 'Ana: the keys are with the neighbour' },
  { id: 'calendar', label: 'Calendar', icon: Calendar03Icon, color: '#df2530', line: 'Lunch with Tom at one' },
  { id: 'notes', label: 'Notes', icon: Note01Icon, color: '#b45309', line: 'Paint for the shed: two tins, green' },
  { id: 'music', label: 'Music', icon: MusicNote03Icon, color: '#be185d', line: 'Side B, third song' },
  { id: 'camera', label: 'Camera', icon: Camera01Icon, color: '#52525b', line: 'Forty new pictures' },
]

// A dock at the foot of a screen, whose tiles have colours of their own (`color`). Open an app from it:
// it gets a dot, and the news on it are read. The screen behind is flat colour: the glass takes it up.
export default function Demo() {
  const [open, setOpen] = useState(['calendar'])
  const [news, setNews] = useState<Record<string, number>>({ mail: 12, music: 1 })
  const front = apps.find((app) => app.id === open[0])
  const start = (id: string) => {
    setOpen((was) => [id, ...was.filter((one) => one !== id)])
    setNews((was) => ({ ...was, [id]: 0 }))
  }
  return (
    <div className="relative isolate flex h-[24rem] w-full max-w-xl flex-col items-center justify-between overflow-clip rounded-[28px] bg-[#8ecae6] p-4 text-[#0b2b3a] dark:bg-[#12384a] dark:text-white">
      <div aria-hidden className="absolute -bottom-24 -left-16 -z-10 size-72 rounded-full bg-[#219ebc]" />
      <div aria-hidden className="absolute -right-10 -bottom-32 -z-10 size-80 rounded-full bg-[#ffb703] dark:bg-[#b67d00]" />
      <p className="mt-10 max-w-xs text-center">
        <span className="block text-[20px] leading-7 font-semibold">{front?.label}</span>
        <span className="block text-sm leading-6 text-balance">{front?.line}</span>
      </p>
      <GlassDock aria-label="Apps">
        {apps.map((app) => (
          <GlassDockItem key={app.id} label={app.label} color={app.color} icon={<HugeiconsIcon icon={app.icon} />} badge={news[app.id]} running={open.includes(app.id)} onSelect={() => start(app.id)} />
        ))}
      </GlassDock>
    </div>
  )
}
```

`color` makes the tile that colour under a white icon. For an app's own picture, put an `<img alt="">` in the item instead: it fills the tile.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Its GlassDockItems and GlassDockSeparators, in order. |
| `aria-label` | `string` | — | What the row is, for a screen reader ("Apps"). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | How large a tile is at rest: 32, 40 or 48 px. |
| `magnify` | `boolean` | `true` | The icons grow under a mouse and as the arrow keys go along them. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `tempo` | `'default' \| 'quick'` | `'default'` | How fast its glass moves. |
| `className` | `string` | — | Its place in your page. Other attributes go to the same element. |
| `GlassDockItem label` | `string` | — | Its name: in the tooltip, and read out. |
| `GlassDockItem icon` | `ReactNode` | — | The icon, half as large as the tile. |
| `GlassDockItem color` | `string` | — | Any CSS colour for the tile. The icon on it is white. |
| `GlassDockItem children` | `ReactNode` | — | A face of your own in place of the icon, as large as the tile. With `asChild`: your link, empty. |
| `GlassDockItem badge` | `number \| string \| null` | — | A count, or a short word, on its corner; a word wants `md` or `lg`. Nothing for 0; `99+` over 99. |
| `GlassDockItem badgeLabel` | `string \| ((count: number) => string)` | `'n new'` | The badge in words, for a screen reader. |
| `GlassDockItem running` | `boolean` | `false` | The app is open: a dot under the icon. |
| `GlassDockItem runningLabel` | `string` | `'open'` | The dot in words. |
| `GlassDockItem onSelect` | `() => unknown` | — | What a press does. Return a promise, and the icon hops until it settles. |
| `GlassDockItem disabled` | `boolean` | `false` | It cannot be pressed, and can still be reached with the arrow keys. |
| `GlassDockItem asChild` | `boolean` | `false` | Renders on the one child, a link of yours, which gets the icon. |
| `GlassDockItem className` | `string` | — | On the tile. Other attributes go to the same element. |

GlassDockSeparator takes only `className`: a hairline between two groups.

## Accessibility

- The row is a toolbar with one tab stop: arrow keys, Home and End go along it, and turn round in right-to-left pages.
- Each icon is read by its label, then `open` and the badge in words. The tooltip repeats the label and is not read twice.
- With reduced motion no icon grows, and one at work fades in and out instead of hopping.
- In forced colours the tiles have a line round them and the dot stays.

Source: https://liquidglasskit.vercel.app/docs/dock
