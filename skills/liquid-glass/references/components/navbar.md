<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNavbar

> The bar at the top of a site: its name, its links and what one comes to do, in one floating pill of glass that the page goes by under. Scrolled, it gives back 8 px and frosts more.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Compass01Icon } from '@hugeicons/core-free-icons'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const sections = [
  { name: 'Trips', line: 'Four ways to spend a week in May.', cards: [['Svaneti', '6 days on foot', '#0f766e'], ['Lofoten', '8 days by boat', '#0a5fd6'], ['Oaxaca', '5 days, all food', '#b45309'], ['Shikoku', '9 days by bicycle', '#be123c'], ['Puglia', '7 days by the sea', '#7e22ce'], ['Azores', '10 days, two islands', '#15803d']] },
  { name: 'Places', line: 'Where our guides live.', cards: [['Tbilisi', '14 guides', '#be123c'], ['Bergen', '6 guides', '#0f766e'], ['Kyoto', '9 guides', '#7e22ce'], ['Lisbon', '11 guides', '#b45309'], ['Cusco', '5 guides', '#15803d'], ['Hobart', '3 guides', '#0a5fd6']] },
  { name: 'Journal', line: 'Written on the way.', cards: [['Rain in Mestia', 'Nino, 4 min', '#15803d'], ['The last ferry', 'Ingrid, 6 min', '#7e22ce'], ['Nine kinds of mole', 'Mateo, 5 min', '#0a5fd6'], ['Tyres and tea', 'Haruka, 3 min', '#be123c'], ['Bread at five', 'Chiara, 4 min', '#0f766e'], ['Whales, maybe', 'Tiago, 7 min', '#b45309']] },
]

// A page in a window: scroll it, and it goes by under the bar, which gives back 8 px and frosts more.
// Press another section and the highlight travels there; hold it, and drag it along the links.
// On a phone the links are behind the two lines at its end, in a sheet from the top.
export default function Demo() {
  const [at, setAt] = useState('Trips')
  const { line, cards } = sections.find(({ name }) => name === at)!
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[26rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassNavbar skipTo="#wayfare">
          <GlassNavbarBrand href="#wayfare">
            <HugeiconsIcon icon={Compass01Icon} strokeWidth={2} />
            Wayfare
          </GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Wayfare">
            {sections.map(({ name }) => (
              <GlassNavbarLink key={name} href="#wayfare" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction variant="solid">Book</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="wayfare" className="scroll-mt-20 px-5 pt-7 pb-8">
          <h3 className="text-[28px] leading-9 font-semibold">{at}</h3>
          <p className="mt-1 text-[15px] text-neutral-600 dark:text-neutral-400">{line}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {cards.map(([name, more, colour]) => (
              <li key={name} className="flex h-36 flex-col justify-end rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{name}</span>
                <span className="text-sm">{more}</span>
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

**Use it for**

- A site with a handful of sections: a product, a shop, a magazine.
- A long page whose way elsewhere has to stay at hand.

**Not for**

- An app one works in all day, with many places to go: use Sidebar.
- The three to five sections of an app on a phone: use Tab Bar.
- Views of one thing on one page: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/navbar.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The sheet that holds the links on a phone is UI SDK's Drawer, so Navbar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'

<html className="scroll-pt-20">
  …
  <GlassNavbar>
    <GlassNavbarBrand href="/"><Logo /> Wayfare</GlassNavbarBrand>
    <GlassNavbarLinks>
      {sections.map(({ href, name }) => (
        <GlassNavbarLink key={href} asChild current={path === href}>
          <Link href={href}>{name}</Link>
        </GlassNavbarLink>
      ))}
    </GlassNavbarLinks>
    <GlassNavbarActions>
      <GlassNavbarAction variant="solid" asChild><Link href="/book">Book</Link></GlassNavbarAction>
    </GlassNavbarActions>
  </GlassNavbar>
  <main id="main">…</main>
</html>
```

Put it first in the page. It takes its own room there, stays 12 px (8 on a phone) from the top of the window as the page goes by, and goes from 56 to 48 px within 250 ms once the page is scrolled; its controls stay concentric with it all the way, and nothing on the page moves. The current link lies under Tabs' highlight: another one, and it travels there as a lens. Hold it, and it can be dragged along the links. In a plain wrapper of your own with a background, give the wrapper `flow-root`: the 12 px are a margin, which would otherwise move the wrapper down with it.

What is on it are soft fills, since glass never lies on glass: `GlassNavbarAction`, a GlassAvatar. `scroll-pt-20` on the page keeps what is jumped to out from under the bar.

## Examples

### No room for the links

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const rooms = [
  { name: 'Today', beds: ['Room 4, Ines', 'Room 7, Kofi', 'Room 9, Aiko'] },
  { name: 'Bookings', beds: ['2 May, Lars', '4 May, Priya', '11 May, Tomas'] },
  { name: 'Guests', beds: ['Aiko, from Kobe', 'Kofi, from Accra', 'Ines, from Porto'] },
  { name: 'Prices', beds: ['Single, €64', 'Double, €92', 'Family, €130'] },
]

// The same parts where the links do not fit between the name and the actions: press the two lines, and
// they come in a sheet from the top of the screen. Every bar does this on a phone.
export default function Demo() {
  const [at, setAt] = useState('Today')
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-[22.5rem] overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-[22rem] overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The app">
        <GlassNavbar skipTo={null}>
          <GlassNavbarBrand href="#guest-house">Casa Lume</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Casa Lume">
            {rooms.map(({ name }) => (
              <GlassNavbarLink key={name} href="#guest-house" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction aria-label="Ines Duarte" className="px-0">
              <GlassAvatar name="Ines Duarte" className="size-8" />
            </GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <div id="guest-house" className="px-5 pt-6 pb-6">
          <h3 className="text-[22px] leading-7 font-semibold">{at}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {rooms.find(({ name }) => name === at)!.beds.map((bed, i) => (
              <li key={bed} className="flex h-24 items-end rounded-2xl p-4 font-medium text-white" style={{ background: ['#0f766e', '#7e22ce', '#b45309'][i] }}>
                {bed}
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

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

Under 768 px, and wherever the links do not fit between the name and the actions, they go into a Sheet from the top, behind a button whose two lines turn into a cross on a phone. They are written once. The actions stay in the bar: hide what a phone has no room for with `max-md:hidden`, and put a link that is only for the sheet beside the others with `md:hidden`.

### A strip that goes out of the way

```tsx
'use client'

import { useState } from 'react'

import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const issues = ['Night trains', 'Harbours', 'Borders']

const text = [
  'The 23:55 to Batumi leaves from the far platform, and everybody on it seems to know everybody else. Somebody has brought a watermelon. By Mtskheta it has been cut, and there is a slice of it on every knee in the carriage.',
  'You sleep in pieces. The train stops at stations that have a lamp, a bench and a dog, waits there for no reason that anybody can give, and goes on. At four the window is black, at five it is grey, and then all at once it is green and there are palms in it.',
  'Manana, who has worked this line for thirty-one years, wakes each compartment with tea and the same sentence: the sea is on the left. She has seen it, she says, about nine thousand times. She still looks.',
  'On the way back we took the day train. It is faster, it has screens, and nobody spoke to us at all.',
]

// A strip from side to side in place of the pill. Read down the page and it goes out of the way;
// scroll up a little, anywhere, and it is back. Tab into it brings it back too.
export default function Demo() {
  const [at, setAt] = useState(issues[0])
  // A page, which goes by under the bar
  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The article">
        <GlassNavbar variant="bar" hideOnScroll skipTo="#slow-line">
          <GlassNavbarBrand href="#slow-line">Slow Line</GlassNavbarBrand>
          <GlassNavbarLinks aria-label="Slow Line">
            {issues.map((name) => (
              <GlassNavbarLink key={name} href="#slow-line" current={name === at} onClick={(event) => (event.preventDefault(), setAt(name))}>
                {name}
              </GlassNavbarLink>
            ))}
          </GlassNavbarLinks>
          <GlassNavbarActions>
            <GlassNavbarAction>Subscribe</GlassNavbarAction>
          </GlassNavbarActions>
        </GlassNavbar>
        <article id="slow-line" className="mx-auto max-w-lg px-6 pt-8 pb-12">
          <div aria-hidden className="grid h-36 grid-cols-6 overflow-hidden rounded-2xl">
            {['#0b3b5c', '#0f766e', '#eab308', '#c2410c', '#be123c', '#4c1d95'].map((colour) => (
              <span key={colour} style={{ background: colour }} />
            ))}
          </div>
          <h3 className="mt-6 text-[28px] leading-9 font-semibold">The sea is on the left</h3>
          {text.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-[15px] leading-6 text-neutral-700 dark:text-neutral-300">
              {paragraph}
            </p>
          ))}
        </article>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

`variant="bar"` is a strip from side to side. With `hideOnScroll` it leaves the page to the reader on the way down and is back at the first scroll up, when Tab reaches it, and for as long as something of it is open.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'pill' \| 'bar'` | `'pill'` | A pill that floats 12 px from the edges (8 on a phone), or a strip from side to side. |
| `hideOnScroll` | `boolean` | `false` | It goes out of the way while the page is scrolled down, and is back on the way up. |
| `skipTo` | `string \| null` | `'#main'` | Where the link past the bar goes, its first stop for Tab. `null` leaves it out. |
| `skipLabel` | `string` | `'Skip to content'` | The words of that link. Write them in the page's language. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Which glass, as on Card. Frosted keeps the links readable over any page, and is the one that frosts more once scrolled. |
| `className` | `string` | — | On the whole of it: its width (66rem at most by default), its place (`fixed` over a picture, `top-14` under a banner), its layer (`z-*`, 40 by default). |
| `GlassNavbarBrand href` | `string` | `'/'` | Where the name goes. |
| `GlassNavbarLinks aria-label` | `string` | `'Main'` | What a screen reader calls the links. |
| `GlassNavbarLinks menuLabel / closeLabel` | `string` | `'Menu' / 'Close'` | The name of the button and of its sheet, and of the cross in it. |
| `GlassNavbarLink current` | `boolean` | `false` | It is the page one is on: it lies under the highlight. |
| `GlassNavbarAction variant` | `'quiet' \| 'solid'` | `'quiet'` | A soft fill, or the one thing the site is for. An icon alone takes `px-0` and an `aria-label`. |
| `GlassNavbarBrand / Link / Action asChild` | `boolean` | `false` | Puts it on your own element (a router's link). Its class and its `onClick` stay. |
| `GlassNavbarActions …` | `div props` | — | What stands at the end of the bar, on a phone too. |

## Accessibility

- A `<header>` with a named `<nav>` and a list of links; the current one is `aria-current="page"`.
- The first stop for Tab is a link past the bar, seen when it is reached; it puts the focus on the page's content.
- The sheet is a `dialog`: the focus goes in and comes back to the button, and Escape, the cross, a press outside or a link close it.
- With reduced motion it changes its size at once, the highlight jumps, and out of the way it only fades. Without WebGL2 it is a plain frosted bar.

Source: https://liquidglasskit.vercel.app/docs/navbar
