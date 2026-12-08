<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBreadcrumb

> Where this page is: a link for each level above it, and the page itself last. Where there is no room, the levels in the middle fold into three dots that open as a menu.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { Luggage01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const levels = ['Trips', 'Georgia', 'Kazbegi', 'Hikes']

// The way down to this page, a link for each level and the page itself last. On a phone there is no
// room for all of it: the levels in the middle fold into three dots, whose glass grows into a menu
// with the same links.
export default function Demo() {
  return (
    <div className="flex h-[18rem] w-full max-w-lg flex-col justify-center">
      <GlassBreadcrumb>
        {levels.map((name, i) => (
          <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase()}`} icon={i === 0 && <HugeiconsIcon icon={Luggage01Icon} />}>
            {name}
          </GlassBreadcrumbItem>
        ))}
        <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">Gergeti Church</h3>
      <p className="mt-1.5 text-sm leading-6 text-pretty text-neutral-600 dark:text-neutral-400">6 km there and back, 420 m up. Tamar and Kwame leave from the square at 8:30, before the clouds come in.</p>
    </div>
  )
}
```

**Use it for**

- Pages that lie inside each other, three levels deep or more: folders, a shop, documentation.
- A page people reach from a search or a link, with no idea what is above it.

**Not for**

- The main sections of an app: use Tab Bar.
- The steps of a task, done in order: use Stepper.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/breadcrumb.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Usage

```tsx
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

<GlassBreadcrumb>
  <GlassBreadcrumbItem href="/trips" icon={<Luggage />}>Trips</GlassBreadcrumbItem>
  <GlassBreadcrumbItem href="/trips/georgia">Georgia</GlassBreadcrumbItem>
  <GlassBreadcrumbItem asChild>
    <Link to="/trips/georgia/kazbegi">Kazbegi</Link>
  </GlassBreadcrumbItem>
  <GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem>
</GlassBreadcrumb>
```

The trail measures itself against the box it stands in, before the first paint and whenever that box or a name changes. The levels nearest the top fold first; the first and the last always stay, and a name with no room even then is cut short. The three dots are a Menu, so the trail needs UI SDK (`@ui-sdk/core` and `@ui-sdk/react`); the install command adds it at the exact version this was built on.

## Examples

### Less room

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const levels = ['Home', 'Clients', 'Studio Amara', 'Photos']

// Drag the slider: the panel gets narrower, and the levels fold one by one from the top, never the
// first or the last. The second trail shows three at the most (`maxItems`), however much room it has.
export default function Demo() {
  const [width, setWidth] = useState(92)
  return (
    <div className="flex w-full min-h-[13rem] max-w-lg flex-col items-center justify-center gap-8">
      <GlassPanel className="flex flex-col gap-1 p-4" style={{ width: `${width}%` }}>
        {[undefined, 3].map((most) => (
          <GlassBreadcrumb key={most ?? 'all'} aria-label={most ? 'At most three' : 'As many as fit'} maxItems={most}>
            {levels.map((name) => (
              <GlassBreadcrumbItem key={name} href={`#${name.toLowerCase().replace(/ /g, '-')}`}>
                {name}
              </GlassBreadcrumbItem>
            ))}
            <GlassBreadcrumbItem>Cover</GlassBreadcrumbItem>
          </GlassBreadcrumb>
        ))}
      </GlassPanel>
      <div className="w-full max-w-64">
        <RangeSlider label="Width" showValue={false} min={45} max={100} value={width} onChange={setWidth} />
      </div>
    </div>
  )
}
```

This example also uses Card and Slider:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json https://liquidglass.onemorethink.dev/r/slider.json
```

Drag the slider and the levels fold one by one. `maxItems` is a fixed limit instead: the most levels shown, wherever the trail stands.

### In glass

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Folder01Icon } from '@hugeicons/core-free-icons'

import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// The whole trail in one clear body, for a page whose content runs on behind it. With levels folded
// the menu grows out of the three dots, and the trail stays. Behind it, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl flex-col items-center justify-center gap-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassBreadcrumb variant="glass" aria-label="Folder" className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>2027</GlassBreadcrumbItem>
      </GlassBreadcrumb>
      <GlassBreadcrumb variant="glass" aria-label="Folder, folded" maxItems={2} className="justify-center">
        <GlassBreadcrumbItem href="#files" icon={<HugeiconsIcon icon={Folder01Icon} />}>
          Files
        </GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#contracts">Contracts</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#2027">2027</GlassBreadcrumbItem>
        <GlassBreadcrumbItem href="#leases">Leases</GlassBreadcrumbItem>
        <GlassBreadcrumbItem>Office in Batumi</GlassBreadcrumbItem>
      </GlassBreadcrumb>
    </div>
  )
}
```

`variant="glass"` puts the trail in one clear body, as Button Group does with its items, for a trail over a picture or a map. With levels folded, the menu grows out of the three dots and the trail stays.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `maxItems` | `number` | — | The most levels shown at once, the first and the last always among them (2 at least). Without it, as many as fit. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | Words on the page, or the whole trail in one clear body. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Its text, 13, 14 or 15 px; in glass the body is 32, 40 or 48 px tall. |
| `moreLabel` | `string` | `'Show more'` | The accessible name of the three dots. Write it in the page's language. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the body and the three dots are. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the trail: its width (all there is by default), or `justify-center`. |
| `GlassBreadcrumbItem href` | `string` | — | Where the level leads. Without it, it is plain words, as the page itself usually is. |
| `GlassBreadcrumbItem icon` | `ReactNode` | — | An icon before the name. |
| `GlassBreadcrumbItem asChild` | `boolean` | `false` | Puts the level on your own element: a router's `<Link>`. |

## Accessibility

- A `nav` named Breadcrumb (`aria-label` renames it) around an ordered list; the last level is marked `aria-current="page"`, and the chevrons are not read.
- Folded levels are the same links in the menu: arrow keys move, Enter follows one, Escape closes it and gives the focus back to the dots.
- Right to left the trail and its chevrons turn round. Without WebGL2 the glass is a plain frosted pill.

Source: https://liquidglass.onemorethink.dev/docs/breadcrumb
