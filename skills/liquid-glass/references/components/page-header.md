<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPageHeader

> The top of a page: the way back, its name in large letters, and what can be done. Scrolled, it is a slim bar of glass.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Share01Icon } from '@hugeicons/core-free-icons'

import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const days = [
  ['Mestia', 'Towers, and a first short walk', '#0f766e'],
  ['Zhabeshi', '16 km along the river', '#0a5fd6'],
  ['Adishi', 'Over the ridge, a guest house', '#b45309'],
  ['Khalde', 'Across the ice water on a horse', '#be123c'],
  ['Ushguli', 'The highest village', '#7e22ce'],
  ['Shkhara', 'To the foot of the glacier', '#15803d'],
]

// A page in a window: scroll it. As its name goes by under the top, a bar of glass comes and the name
// stands in it, between the way back and the buttons, which stay the ones they were.
export default function Demo() {
  // kit-ok: a page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <div id="svaneti" className="px-4 pt-2 pb-8 sm:px-5">
          <GlassPageHeader
            level={3}
            title="Svaneti"
            description="Six days on foot, from Mestia to Ushguli."
            back={<GlassPageHeaderBack href="#svaneti">Trips</GlassPageHeaderBack>}
            actions={
              <>
                <GlassSoftButton size="lg" iconOnly aria-label="Share">
                  <HugeiconsIcon icon={Share01Icon} strokeWidth={2} />
                </GlassSoftButton>
                <GlassSoftButton size="lg" variant="solid" className="bg-[#1e6ef4]!">
                  Book
                </GlassSoftButton>
              </>
            }
          />
          <ol className="grid gap-3 sm:grid-cols-2">
            {days.map(([place, line, colour], i) => (
              <li key={place} className="flex h-36 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-sm">Day {i + 1}</span>
                <span className="text-[17px] leading-6 font-semibold">{place}</span>
                <span className="text-sm">{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

**Use it for**

- A page of an app that has a name, a way back and a thing or two to do.
- A long page on a phone, where one wants to know where one is.

**Not for**

- The links of a whole site: use Navbar.
- What is selected in a list and can be moved or deleted: use Action Bar.
- A dialog or a sheet: they have a title of their own.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/page-header.json
```

The code on this page also uses Button, Dropdown Menu and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/dropdown-menu.json
```

## Usage

```tsx
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

<main className="px-4">
  <GlassPageHeader
    title="Svaneti"
    description="Six days on foot, from Mestia to Ushguli."
    back={<GlassPageHeaderBack href="/trips">Trips</GlassPageHeaderBack>}
    actions={<GlassSoftButton size="lg">Share</GlassSoftButton>}
  />
  …
</main>
```

Put it first in the box that holds the page: the bar stays at the top of the window for as long as that box is there, so the headers of two parts follow each other. It also works in a box that scrolls. Under a Navbar, `className="top-20"` says how far from the top the bar stays.

Back and the actions are the same elements all the time, so a menu that is open or a button with the focus is not lost as the bar comes. Make them GlassSoftButtons of `size="lg"`: glass never lies on glass. Give the page `scroll-pt-20`, so that what is jumped to does not end up under the bar.

## Examples

### The heading of a part

```tsx
'use client'

import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const guides = { Georgia: ['Nino', 'Davit'], Norway: ['Ingrid', 'Even', 'Sofie'], Japan: ['Haruka'] }
const all = Object.entries(guides).flatMap(([country, names]) => names.map((name) => ({ name, country })))

// It need not be the top of a window: with `sticky={false}` it is the heading of a part, with what
// can be done there beside it and the chips that narrow the list under it.
export default function Demo() {
  const [country, setCountry] = useState<string | null>(null)
  const shown = all.filter((guide) => !country || guide.country === country)
  return (
    <div className="w-full max-w-md">
      <GlassPageHeader level={3} sticky={false} title="Guides" description={`${shown.length} who will walk with you.`} actions={<GlassSoftButton size="lg">Add a guide</GlassSoftButton>} className="pb-4">
        <GlassChipGroup aria-label="Country">
          {Object.keys(guides).map((name) => (
            <GlassChip key={name} pressed={country === name} onPressedChange={(on) => setCountry(on ? name : null)}>
              {name}
            </GlassChip>
          ))}
        </GlassChipGroup>
      </GlassPageHeader>
      <GlassItemGroup aria-label="Guides">
        {shown.map(({ name, country }) => (
          <GlassItem key={name} title={name} description={country} />
        ))}
      </GlassItemGroup>
    </div>
  )
}
```

This example also uses Chip and Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json https://liquidglasskit.vercel.app/r/item.json
```

With `sticky={false}` all of it goes with the page and there is no glass; without a way back the actions stand beside the name. `level` says which heading the name is, and what you put in it stands under the words.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | The page's name: its heading, and in the bar too once the page is scrolled. |
| `description` | `ReactNode` | — | A line or two under it. |
| `back` | `ReactNode` | — | The way back: a GlassPageHeaderBack. |
| `actions` | `ReactNode` | — | What can be done with the page: GlassSoftButtons of `size="lg"`. On a phone there is room for one or two with words; more are icons, or a menu. |
| `children` | `ReactNode` | — | Anything more under the words, that goes with the page: chips, tabs. |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` | What the name is on the page, `h1` to `h6`. Its size stays. |
| `sticky` | `boolean` | `true` | The bar comes, and stays at the top of the window, as the page is scrolled. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Which glass the bar is, as on Card. |
| `className` | `string` | — | On the whole of it: its room, its layer, and with `top-*` how far from the top the bar stays. |
| `GlassPageHeaderBack children` | `ReactNode` | — | The name of the page it goes to. In a header under 480 px only the chevron is seen. |
| `GlassPageHeaderBack asChild` | `boolean` | `false` | Puts it on the single child element: a router's link, or a button. |

## Accessibility

- It is a `<header>` with one heading. The name in the bar is for the eye alone and is not read out a second time.
- Back always has its whole name, also where only the chevron is seen.
- Tab to something under the name that has gone by with the page, and the page scrolls back to it.
- Under reduced motion the bar and the name in it only fade.

Source: https://liquidglasskit.vercel.app/docs/page-header
