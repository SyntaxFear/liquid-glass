<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBanner

> One line for everybody, across the top or the foot of the page: a strip of frosted glass that the page goes by under. It takes its own room, and gives it back when it is closed.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { FOCUS_INSIDE } from '@/components/liquid-glass/glass-parts'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'

const trains = [
  { to: 'Batumi', at: '23:55', colour: '#0a5fd6' },
  { to: 'Zugdidi', at: '21:40', colour: '#0f766e' },
  { to: 'Poti', at: '22:10', colour: '#b45309' },
  { to: 'Ozurgeti', at: '20:15', colour: '#15803d' },
  { to: 'Kutaisi', at: '19:30', colour: '#be123c' },
  { to: 'Gori', at: '18:05', colour: '#7e22ce' },
]

// A page in a window: scroll it, and it goes by under the banner, which is glass from side to side.
// Close the banner and it slides out over the edge while the page moves up into its place.
export default function Demo() {
  const [open, setOpen] = useState(true)
  return (
    // A page
    <div className="w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <div className={`h-96 overflow-y-auto rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`} tabIndex={0} role="group" aria-label="The page">
        <GlassBanner open={open} onOpenChange={setOpen} dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>
          Night trains are back
        </GlassBanner>
        <div className="px-5 pt-5 pb-8">
          <h3 className="text-[22px] leading-7 font-semibold">Tonight from Tbilisi</h3>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">Six trains, all with places to lie down.</p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {trains.map(({ to, at, colour }) => (
              <li key={to} className="flex h-32 flex-col justify-between rounded-2xl p-4 text-white" style={{ background: colour }}>
                <span className="text-[17px] leading-6 font-semibold">{to}</span>
                <span className="text-[28px] leading-8 font-semibold tabular-nums">{at}</span>
              </li>
            ))}
          </ul>
          {!open && (
            <GlassButton size="sm" className="mt-5" onClick={() => setOpen(true)}>
              Show the banner again
            </GlassButton>
          )}
        </div>
      </div>
      <GlassScrollBar />
    </div>
  )
}
```

**Use it for**

- News for everybody who is here: a launch, an outage, a change of hours.
- A state of the whole account: a trial that ends, a payment that is due.

**Not for**

- Something about one part of the page: use Alert, there.
- News that may go by itself: use Toast.
- More than one banner at a time: give one its `messages`.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/banner.json
```

The code on this page also uses Button and Dropdown Menu:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json https://liquidglass.onemorethink.dev/r/dropdown-menu.json
```

## Usage

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// First in the page, before the header:
<GlassBanner
  action={<GlassBannerAction asChild><a href="/routes">See the timetable</a></GlassBannerAction>}
  dismissible
  storageKey="night-trains"
>
  Night trains to Batumi are back.
</GlassBanner>

// One flat colour, for what has to be seen at once:
<GlassBanner tone="red">Tickets cannot be bought right now.</GlassBanner>
```

Put it first in the page (last, with `side="bottom"`): it is 44 px of the page itself, so nothing is hidden behind it, and it stays at the edge of the window as the page scrolls. With a `storageKey` it stays closed in that browser once it was closed; a page that comes from a server hides it before the first paint, so nothing jumps. Give new news a new key.

## Examples

### Messages that take turns

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

const messages = [
  { text: 'Free changes until May', action: <GlassBannerAction>How it works</GlassBannerAction> },
  { text: 'Bicycles travel on every train', action: <GlassBannerAction>Book a place</GlassBannerAction> },
  { text: 'The office in Kutaisi is closed on Sunday' },
]

// Three messages that take turns every six seconds. Rest the pointer on them and they wait; the
// button at the start stops them for good. With Tab every button can be reached, and the message it
// belongs to comes forward.
export default function Demo() {
  return (
    // A page
    <div className="flex h-72 w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
      <GlassBanner messages={messages} dismissible />
      <div aria-hidden className="grid flex-1 grid-cols-3 gap-3 p-5">
        {['#0a84ff', '#ff9f0a', '#30d158'].map((colour) => (
          <span key={colour} className="rounded-2xl" style={{ background: colour }} />
        ))}
      </div>
    </div>
  )
}
```

Each message is there for six seconds, then the next comes up out of a blur, as a label that changes in a Button does. They wait while the pointer or the focus is on them, and the button at the start stops them. The strip is as tall as the tallest of them, so the page never moves for a turn.

### One flat colour

```tsx
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

// With a `tone` it is one flat colour, for what has to be seen at once. At most one of these stands
// on a page; the last one here is at the foot of it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3 overflow-hidden rounded-[20px]">
      <GlassBanner tone="red" sticky={false} action={<GlassBannerAction>Status</GlassBannerAction>}>
        Tickets cannot be bought right now
      </GlassBanner>
      <GlassBanner tone="orange" sticky={false} dismissible>
        Trains to Borjomi run an hour late today
      </GlassBanner>
      <GlassBanner tone="green" sticky={false} dismissible>
        Payments work again. Thank you for waiting.
      </GlassBanner>
      <GlassBanner tone="blue" sticky={false} dismissible action={<GlassBannerAction>Choose a plan</GlassBannerAction>}>
        Your trial ends on Friday
      </GlassBanner>
      <GlassBanner tone="neutral" side="bottom" sticky={false} action={<GlassBannerAction>Reload</GlassBannerAction>}>
        A new version is ready
      </GlassBanner>
    </div>
  )
}
```

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | What it says: one line. |
| `action` | `ReactNode` | — | What can be done about it: one `GlassBannerAction`. |
| `messages` | `{ text, action? }[]` | — | Several messages that take turns, in place of `children` and `action`. With an empty list there is no banner. |
| `interval` | `number` | `6000` | How long each message is shown, in ms. |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | — | One flat colour in place of the glass. |
| `side` | `'top' \| 'bottom'` | `'top'` | The edge it stands at and slides out by. |
| `sticky` | `boolean` | `true` | It stays at that edge of the window as the page scrolls. |
| `dismissible` | `boolean` | `false` | Gives it a button that closes it. |
| `storageKey` | `string` | — | Remembers under this name, in this browser, that it was closed. A new name shows it again; where `open` is yours, it is remembered once you have closed it. |
| `open / defaultOpen` | `boolean` | `true` | Whether it is there: yours to keep, or only what it starts with. |
| `onOpenChange` | `(open: boolean) => void` | — | Runs with `false` when it is closed with its button. A sticky bar under it (a GlassNavbar with `top-14`) gives up its `top-14` here. |
| `closeLabel / pauseLabel / playLabel` | `string` | `'Close' / 'Pause' / 'Play'` | What a screen reader says for its buttons. Write them in the page's language. |
| `surface` | `'frosted' \| 'clear' \| 'liquid' \| 'hybrid'` | `'frosted'` | Which glass, as on Card. Frosted keeps the line readable over any page. |
| `className` | `string` | — | Its place under a header of yours (`top-14`), its layer (`z-*`, 40 by default). |
| `GlassBannerAction asChild` | `boolean` | `false` | Puts the button's look on your own link instead of a `<button>`. Every other prop is the button's. |

## Accessibility

- A region named "Announcement": give it an `aria-label` in the page's language. For an outage that begins while the page is open, add `role="alert"`.
- Messages that take turns are a list, all of them there for a screen reader; Tab reaches the button of each, and that message comes forward.
- They can be stopped with a button, not only with the pointer.
- With reduced motion the banner and its messages only fade; without WebGL2 it is a plain frosted strip.

Source: https://liquidglass.onemorethink.dev/docs/banner
