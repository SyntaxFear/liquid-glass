<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAppSwitcher

> The way from one of your apps to another: a button of nine dots, which opens into a grid of their icons and names.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CreditCardIcon, Mail01Icon, Note01Icon, UserGroupIcon, Video01Icon } from '@hugeicons/core-free-icons'

import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'

const COLS = 13
const ROWS = 9

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const APPS = [
  { value: 'mail', label: 'Mail', icon: <HugeiconsIcon icon={Mail01Icon} />, color: '#1e6ef4' },
  { value: 'calendar', label: 'Calendar', icon: <HugeiconsIcon icon={Calendar03Icon} />, color: '#df2530' },
  { value: 'calls', label: 'Calls', icon: <HugeiconsIcon icon={Video01Icon} />, color: '#168529' },
  { value: 'notes', label: 'Notes', icon: <HugeiconsIcon icon={Note01Icon} />, color: '#b45309' },
  { value: 'people', label: 'People', icon: <HugeiconsIcon icon={UserGroupIcon} />, color: '#7c3aed' },
  { value: 'billing', label: 'Billing', icon: <HugeiconsIcon icon={CreditCardIcon} /> },
]

// Press the nine dots: the button's glass swells into the pane, and the app that is open is marked. The
// arrow keys go in all four directions. Give an app an `href` and it is a link.
// Behind it is Popover's grid: plain DOM, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-start justify-center pt-12">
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
      <GlassAppSwitcher apps={APPS} defaultValue="mail" align="center" size="lg" />
    </div>
  )
}
```

**Use it for**

- Several apps of one company or suite: mail, calendar, documents
- Each is known by its icon and leads to a place of its own

**Not for**

- The sections of one app or site: GlassNavbar, GlassNavigationMenu or GlassSidebar
- Apps that should always be in sight: GlassDock
- More than about twenty: GlassCommand, which finds them by name

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/app-switcher.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (the top layer, its place, Escape, the outside press, the focus) comes from UI SDK's Popover, so App Switcher needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'

<GlassAppSwitcher
  value="mail"
  apps={[
    { value: 'mail', label: 'Mail', icon: <MailIcon />, color: '#1e6ef4', href: 'https://mail.example.com' },
    { value: 'docs', label: 'Docs', icon: <img src="/docs.png" alt="" />, href: 'https://docs.example.com' },
  ]}
/>
```

## Behaviour

An app with an `href` is a real link: it can be opened in another tab, and the pane stays open then. Without one, `onValueChange` says which was chosen. Pressing the app that is open only closes the pane.

An icon stands on a tile, in white if you give it a `color`. An `<img alt="">` fills the tile. Without an icon the app has the first letter of its name.

Three apps stand side by side, or as many as `columns` says; in a narrow window there are fewer. When there are more than the window has room for, the pane scrolls and opens at the app that is open.

## Examples

### In a bar that is glass already

```tsx
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const APPS = [
  { value: 'write', label: 'Write', color: '#1e6ef4' },
  { value: 'count', label: 'Count', color: '#168529' },
  { value: 'plan', label: 'Plan', color: '#7c3aed' },
  { value: 'draw', label: 'Draw', color: '#b45309' },
]

// In a bar that is glass already the button is `plain`: no glass lies on glass, and the pane swells out of it.
// Without an icon an app shows the first letter of its name. What you put inside stands under the grid.
export default function Demo() {
  return (
    <div className="h-[22rem] w-full max-w-xl pt-4">
      <GlassNavbar>
        <GlassNavbarBrand href="#">Studio</GlassNavbarBrand>
        <GlassNavbarActions>
          <GlassAppSwitcher variant="plain" align="end" apps={APPS} defaultValue="write" columns={2}>
            <GlassSoftButton>All apps</GlassSoftButton>
          </GlassAppSwitcher>
          <GlassNavbarAction>Share</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
    </div>
  )
}
```

This example also uses Navbar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navbar.json
```

There the button is `variant="plain"`, since glass never lies on glass. What you put inside stands under the grid.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `apps` | `readonly GlassApp[]` | — | The apps, in order. |
| `value` | `string \| null` | — | The app that is open. Yours to keep, with `onValueChange`. |
| `defaultValue` | `string \| null` | `null` | The app that is open at first. |
| `onValueChange` | `(value: string) => void` | — | Runs with the app that was chosen, unless it is the one that is open. |
| `columns` | `number` | `3` | How many stand side by side, where there is room. |
| `children` | `ReactNode` | — | What stands under the grid: a link to all of them. |
| `empty` | `ReactNode` | `'No apps'` | Said in place of the grid while there are none. |
| `label` | `string` | `'Apps'` | The button and its pane, for a screen reader. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The button: 32, 40 or 48 px. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain`: no glass of its own, for a bar or a panel that is glass already, such as GlassNavbar. |
| `icon` | `ReactNode` | `nine dots` | An icon of yours in their place. |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | Which edge of the button the pane is in line with. |
| `open` | `boolean` | — | Whether it is open, when that is yours to keep. `defaultOpen` opens it at first. |
| `onOpenChange` | `(open: boolean, details) => void` | — | Runs when it opens or closes. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | What the glass is made of. Default: the nearest GlassSurfaceProvider's. |
| `tempo` | `'default' \| 'quick'` | `'default'` | How fast it opens and closes. |
| `className` | `string` | — | On the button. Other attributes go to the same element. |
| `GlassApp value` | `string` | — | Its own among them. |
| `GlassApp label` | `string` | — | Its name, under the icon, in two lines at most. |
| `GlassApp icon` | `ReactNode` | — | Its sign on the tile, or an `<img alt="">` that fills it. |
| `GlassApp color` | `string` | — | Any CSS colour for the tile. The icon on it is white. |
| `GlassApp href` | `string` | — | Where it is. |
| `GlassApp target` | `string` | — | As a link's: `_blank` for a tab of its own. It then is not the one that is open here. |
| `GlassApp disabled` | `boolean` | `false` | It cannot be chosen, and can still be reached with the arrow keys. |

## Accessibility

- The pane is a dialog with the button's name, and the apps are a list of links in it.
- As it opens the focus is on the app that is open, which is read as the current one, or else on the first. It goes back to the button.
- The grid is one tab stop: the arrow keys go in all four directions, Home and End to its ends, turned round in right-to-left pages.
- With reduced motion the pane fades.

Source: https://liquidglasskit.vercel.app/docs/app-switcher
