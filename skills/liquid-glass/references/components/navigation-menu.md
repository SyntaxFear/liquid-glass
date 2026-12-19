<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNavigationMenu

> The links of a site, with a panel of glass behind some of them. Move along the bar and the panels do not close and open: one surface goes with you, and is as large as each of them on the way.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CustomerSupportIcon, Location01Icon, NewsIcon, Route01Icon, Ticket01Icon, Train01Icon } from '@hugeicons/core-free-icons'

import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

const travel = [
  { name: 'Routes', line: 'Every line on one map', icon: Route01Icon },
  { name: 'Stations', line: 'Lockers, lifts, first trains', icon: Location01Icon },
  { name: 'Passes', line: 'One ticket for a week or a month', icon: Ticket01Icon },
]
const learn = [
  { name: 'Guides', line: 'How to sleep on a night train', icon: BookOpen01Icon },
  { name: 'News', line: 'New lines and works on old ones', icon: NewsIcon },
]
const help = [
  { name: 'Ask us', line: 'People, from six to midnight', icon: CustomerSupportIcon },
  { name: 'Late trains', line: 'What you get back, and how', icon: Train01Icon },
]

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const links = (list: typeof travel) =>
  list.map(({ name, line, icon }) => (
    <GlassNavigationMenuLink key={name} href="#trains" onClick={(event) => event.preventDefault()} icon={<HugeiconsIcon icon={icon} />} description={line}>
      {name}
    </GlassNavigationMenuLink>
  ))

// Rest the pointer on Travel, then move along the bar: one pane of glass goes with you, and is as
// large as each panel. From the word down to a link the way is safe, also across another word. With
// the keyboard ← and → go along the bar and ↓ goes into the panel; on a phone a press opens it.
export default function Demo() {
  return (
    <div id="trains" className="relative isolate flex h-[26rem] w-full max-w-xl justify-center pt-6">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassNavigationMenu aria-label="Trains" className="self-start">
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-[1fr_12rem]">
            <div className="grid gap-1">{links(travel)}</div>
            <GlassNavigationMenuCard
              href="#trains"
              onClick={(event) => event.preventDefault()}
              description="Six trains, one ticket"
              media={
                <span aria-hidden className="absolute inset-0 grid grid-rows-[3fr_2fr_1fr] bg-[#8ecae6]">
                  <span className="relative">
                    <span className="absolute end-5 top-4 size-7 rounded-full bg-[#ffd166]" />
                  </span>
                  <span className="bg-[#4f9d69]" />
                  <span className="bg-[#2d6a4f]" />
                </span>
              }
            >
              Spring by rail
            </GlassNavigationMenuCard>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Learn</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-72">{links(learn)}</GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuTrigger>Help</GlassNavigationMenuTrigger>
          <GlassNavigationMenuContent className="w-80">
            {links(help)}
            <p className="px-3 pt-2 pb-2 text-[13px] leading-[18px] opacity-70">The office in Tbilisi is closed on 26 May.</p>
          </GlassNavigationMenuContent>
        </GlassNavigationMenuItem>
        <GlassNavigationMenuItem>
          <GlassNavigationMenuLink href="#trains" onClick={(event) => event.preventDefault()}>
            Prices
          </GlassNavigationMenuLink>
        </GlassNavigationMenuItem>
      </GlassNavigationMenu>
    </div>
  )
}
```

**Use it for**

- A site with more pages than a bar has room for, in a few groups people know.
- Places that need a line of text, or a picture, to be chosen well.

**Not for**

- Commands, things that are done and not places to go: use Menubar or Menu.
- A handful of links and nothing behind them: use Navbar alone.
- An app one works in all day: use Sidebar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navigation-menu.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (when a panel opens and closes, the safe way of the pointer to it, the keys, the focus, touch and the ARIA) comes from UI SDK's Navigation Menu, so Navigation Menu needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'

<GlassNavigationMenu aria-label="Main">
  <GlassNavigationMenuItem>
    <GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger>
    <GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-2">
      <GlassNavigationMenuLink asChild icon={<RouteIcon />} description="Every line on one map">
        <Link href="/routes">Routes</Link>
      </GlassNavigationMenuLink>
      <GlassNavigationMenuCard href="/spring" media={<img src="/spring.jpg" alt="" className="size-full object-cover" />} description="Six trains, one ticket">
        Spring by rail
      </GlassNavigationMenuCard>
    </GlassNavigationMenuContent>
  </GlassNavigationMenuItem>
  <GlassNavigationMenuItem>
    <GlassNavigationMenuLink href="/prices">Prices</GlassNavigationMenuLink>
  </GlassNavigationMenuItem>
</GlassNavigationMenu>
```

The first panel grows out of its word, as Menubar's menus do. From there on the glass is one surface: its place and its size each run on a spring, within 250 ms and never past the next box, while what is on it crosses, the old going 12 px one way and the new coming from the other. Turned round half way, it goes on from where it is. The keyboard changes panels at once.

A panel is a grid as wide as you say (20rem by default): rows of links, a card, or anything of yours. Without a script the words are still links, and a word with a panel opens it under the pointer or with Tab, by CSS alone.

## Examples

### In a Navbar

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { BookOpen01Icon, CameraIcon, Compass01Icon, GiftIcon, Tree06Icon, UserGroupIcon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const panels = [
  {
    word: 'Visit',
    links: [
      { name: 'The garden', line: 'Open till dusk', icon: Tree06Icon },
      { name: 'Walks', line: 'Sundays, with Mateo', icon: Compass01Icon },
      { name: 'Groups', line: 'Up to forty people', icon: UserGroupIcon },
      { name: 'Photographs', line: 'Tripods before ten', icon: CameraIcon },
    ],
  },
  {
    word: 'Shop',
    links: [
      { name: 'Seeds', line: 'Picked and dried here', icon: GiftIcon },
      { name: 'Books', line: 'Ferns, mosses, one on rain', icon: BookOpen01Icon },
    ],
  },
]
const beds = [['Ferns', '#166534'], ['Magnolias', '#be185d'], ['Irises', '#4338ca'], ['Marigolds', '#c2410c'], ['Blue poppies', '#0369a1'], ['Camellias', '#9f1239']]

// In a GlassNavbar the menu stands where the links do: the bar is the glass, and a panel grows out of
// it. The page still goes by under both. On a phone the panels are lists in the bar's sheet.
export default function Demo() {
  const [at, setAt] = useState('Map')
  const go = (name: string) => ({ href: '#garden', current: name === at, onClick: (event: React.MouseEvent) => (event.preventDefault(), setAt(name)) })
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[28rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#garden">
          <GlassNavbarBrand href="#garden">Fern Hill</GlassNavbarBrand>
          <GlassNavigationMenu aria-label="Fern Hill">
            {panels.map(({ word, links }) => (
              <GlassNavigationMenuItem key={word}>
                <GlassNavigationMenuTrigger>{word}</GlassNavigationMenuTrigger>
                <GlassNavigationMenuContent className={links.length > 2 ? 'w-80 sm:w-[27rem] sm:grid-cols-2' : 'w-72'}>
                  {links.map(({ name, line, icon }) => (
                    <GlassNavigationMenuLink key={name} {...go(name)} icon={<HugeiconsIcon icon={icon} />} description={line}>
                      {name}
                    </GlassNavigationMenuLink>
                  ))}
                </GlassNavigationMenuContent>
              </GlassNavigationMenuItem>
            ))}
            {['Map', 'Join'].map((name) => (
              <GlassNavigationMenuItem key={name}>
                <GlassNavigationMenuLink {...go(name)}>{name}</GlassNavigationMenuLink>
              </GlassNavigationMenuItem>
            ))}
          </GlassNavigationMenu>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Tickets</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="garden" className="px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {beds.map(([name, colour]) => (
              <li key={name} className="flex h-56 items-end rounded-2xl p-4 text-[17px] font-semibold text-white" style={{ background: colour }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

In a GlassNavbar it stands in place of `GlassNavbarLinks` and has no glass of its own: the bar is the glass. Its links take the bar's travelling highlight, and where the words have no room its panels are lists in the bar's sheet, each under its word, with the links' names alone: descriptions and a card's picture stay out. Nothing is written twice.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Menubar. In a Navbar its words are that bar's. |
| `aria-label` | `string` | `'Main'` | What a screen reader calls the links. |
| `value / defaultValue` | `string \| null` | — | Which panel is open, by the `value` of its item: yours to keep, or what it starts with. `null`: none. |
| `onValueChange` | `(value: string \| null, details) => void` | — | Runs when a panel opens, changes or closes, with the reason. `details.cancel()` stops it. |
| `delay / closeDelay` | `number` | `50 / 50` | How long the pointer rests on a word before its panel opens, and how long it may be away before it closes, in ms. |
| `openOnHover` | `boolean` | `true` | `false`: panels open with a press alone. |
| `controller` | `NavigationMenuController` | — | `createNavigationMenuController()`: `setValue`, `close`, `focus` and `isOpen` from outside. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the bar is; the panels are always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `menuLabel / closeLabel` | `string` | `'Menu' / 'Close'` | In a Navbar: the name of the button that brings the sheet, and of the cross in it. |
| `GlassNavigationMenuItem value` | `string` | — | What `value` calls it. |
| `GlassNavigationMenuTrigger disabled` | `boolean` | `false` | Dims the word and keeps its panel shut. |
| `GlassNavigationMenuContent className` | `string` | — | On what is in the panel, a grid: its width (`w-[30rem]`) and its columns (`sm:grid-cols-2`). |
| `GlassNavigationMenuContent align` | `'start' \| 'center' \| 'end'` | `'start'` | How it lines up with its word. In a Navbar `center`. It stays inside the screen whatever it is. |
| `GlassNavigationMenuLink icon / description` | `ReactNode` | — | In a panel: an icon before its name, and a line of text under it. |
| `GlassNavigationMenuLink current` | `boolean` | `false` | It is the page one is on. |
| `GlassNavigationMenuCard media` | `ReactNode` | — | What the card shows over its name: a picture, some shapes. It has `description` and `current` as a link has. |
| `GlassNavigationMenuLink / Card asChild` | `boolean` | `false` | Puts it on your own element (a router's link). Its class and its `onClick` stay. |

## Accessibility

- A named `<nav>` with a list: a word with a panel is a button with `aria-expanded`, the others are links. They are places, so nothing in it is a `menu`.
- ← and → (turned round where the text runs right to left), Home and End go along the words. Enter or Space open a panel, ↓ goes into it, and Tab goes through it and on to the next word. Escape closes it and puts the focus back.
- The pointer may go straight from a word to a link in its panel, across other words, and the panel stays. A press keeps it open until the next one; on a touch screen a press is all it takes.
- With reduced motion nothing travels or slides; without WebGL2 it is a plain frosted bar and panels.

Source: https://liquidglasskit.vercel.app/docs/navigation-menu
