<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTooltip

> A few words on a small pane of glass, beside the control they are about. Rest the pointer on it or reach it with Tab, and they grow out of it.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArchiveIcon, Clock01Icon, Delete02Icon, MailOpenIcon } from '@hugeicons/core-free-icons'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const actions = [
  { label: 'Archive', shortcut: 'e', icon: ArchiveIcon },
  { label: 'Snooze', shortcut: 'h', icon: Clock01Icon },
  { label: 'Mark as unread', shortcut: 'shift+u', icon: MailOpenIcon },
  { label: 'Delete', shortcut: 'mod+backspace', icon: Delete02Icon },
]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Rest the pointer on a button: its name grows out of it, a little past its size, then settled.
// Move along the row and each next name is there at once; Tab does the same from the keyboard.
// Behind them, only the Press demo's fine grid on the page's own colour, centred on the row: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center gap-3">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      {actions.map(({ label, shortcut, icon }) => (
        <GlassTooltip key={label} shortcut={shortcut} type="label">
          <GlassTooltipTrigger asChild>
            <GlassButton size="lg" className="w-12 !px-0" aria-label={label}>
              <HugeiconsIcon icon={icon} />
            </GlassButton>
          </GlassTooltipTrigger>
          <GlassTooltipContent>
            {label}
            <GlassTooltipShortcut />
          </GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
```

**Use it for**

- Naming a button that is only an icon, with its keyboard shortcut.
- A short addition that the page reads well without.

**Not for**

- Anything to press, or more than two lines: use Popover.
- What has to be known: write it on the page. A touch screen has no pointer to rest.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tooltip.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the delay, the group, the placement, Escape and the ARIA) comes from UI SDK's Tooltip, so Tooltip needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipShortcut, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

<GlassTooltip shortcut="mod+k" type="label">
  <GlassTooltipTrigger asChild>
    <GlassButton className="w-10 !px-0" aria-label="Search"><SearchIcon /></GlassButton>
  </GlassTooltipTrigger>
  <GlassTooltipContent>
    Search
    <GlassTooltipShortcut />
  </GlassTooltipContent>
</GlassTooltip>
```

The words come out of the control on Dialog's spring, from 92% of their size to a little past it, then settled, and leave in 150 ms. Once one is open, the next along the row is there at once, with no motion, so a toolbar reads as one tooltip that follows the pointer. The pane is the glass of every surface that opens over the page.

## Examples

### On every side

```tsx
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'

const sides = ['top', 'right', 'bottom', 'left'] as const

// Each side of a button. Longer words wrap at 16rem. Press one on a touch screen (`toggleable`).
export default function Demo() {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-16 px-10 py-14">
      {sides.map((side) => (
        <GlassTooltip key={side} toggleable delay={200}>
          <GlassTooltipTrigger className="w-28 capitalize">{side}</GlassTooltipTrigger>
          <GlassTooltipContent side={side}>{side === 'bottom' ? 'Longer words take a second line, and stay as wide as they need.' : `On the ${side}`}</GlassTooltipContent>
        </GlassTooltip>
      ))}
    </div>
  )
}
```

`side` is where it opens; it flips when there is no room. With `toggleable` a press opens it too, for an info button on a touch screen.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassTooltip delay` | `number` | `600` | How long the pointer rests on the control before it opens (ms). Keyboard focus opens it at once. |
| `GlassTooltip type` | `'label' \| 'description'` | — | Whether it names the control or adds to its name. By default it names one that has no name of its own. |
| `GlassTooltip shortcut` | `string` | — | The keys that do the same, like `mod+k`: `GlassTooltipShortcut` shows them. It does not bind them. |
| `GlassTooltip toggleable` | `boolean` | `false` | A press on the control opens and closes it. |
| `GlassTooltip …` | `UI SDK Tooltip` | — | `open`, `defaultOpen`, `onOpenChange`, `closeDelay`, `disabled`, `closeOnPress`, `controller`… |
| `GlassTooltipTrigger asChild` | `boolean` | `false` | Puts it on your own element instead of a GlassButton. |
| `GlassTooltipContent side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | The side it opens on. |
| `GlassTooltipContent align` | `'start' \| 'center' \| 'end'` | `'center'` | How it lines up with the control along that side. |
| `GlassTooltipContent sideOffset` | `number` | `10` | The gap to the control, in px: it clears a button that swells. |

## Accessibility

- It opens on keyboard focus, closes with Escape, and stays while the pointer is on it.
- It names or describes its control for a screen reader; give an icon button an `aria-label` as well.
- With reduced motion it only fades, and without WebGL2 it is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/tooltip
