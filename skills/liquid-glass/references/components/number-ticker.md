<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNumberTicker

> A number that moves by itself. It counts up as it comes into view, each digit on a drum of its own, or down to a day, in cells of days, hours, minutes and seconds.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

// It counts up as it comes into view: each digit rolls on a drum of its own to its place, one after the
// other from the start, and lands there on a spring. Nothing beside it moves, since it has the room of its
// final width from the first. A new `key` has it count again.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <p className="text-neutral-900 dark:text-white">
        <GlassNumberTicker key={turn} value={12480} suffix={<span className="ms-2 text-2xl font-medium tracking-normal text-neutral-600 dark:text-neutral-400">nights</span>} className="text-6xl font-semibold tracking-tight" />
        <span className="mt-2 block text-sm text-neutral-600 dark:text-neutral-400">slept in the mountains, one hut at a time</span>
      </p>
      <GlassButton size="sm" onClick={() => setTurn(turn + 1)}>Count again</GlassButton>
    </div>
  )
}
```

**Use it for**

- A figure to be proud of on a landing page.
- The time to an opening, a launch or the end of an offer (`until`).

**Not for**

- A figure people work with: use Stat, which shows it at once.
- A number that changes because someone did something: use GlassCounter, the drums this is made of.
- More than a few on one page: they stop being looked at.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-ticker.json
```

The code on this page also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

## Usage

```tsx
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

<GlassNumberTicker value={12480} suffix=" nights" className="text-6xl font-semibold" />
<GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent' }} />

// Down to a time, by the visitor's own clock:
<GlassNumberTicker until="2027-06-01T09:00" onEnd={openBooking} />
```

It counts once, when half of it is in view. Each digit goes straight to its place, the first setting off first, all of it in `duration`. It has the room of its final width from the start, and its size, weight and colour are those of the text around it. A new `value` later on rolls from where it stands; a new `key` has it count from the beginning. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`), which the language of the page is read with; the install command adds them.

## Examples

### Down to a time

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

const DAY = 86_400_000

// Down to a time: the digits of each cell roll back as the seconds go. Press the button for one that is
// ten seconds away, and see what `onEnd` does. Under it the same on one pane of glass, over a picture.
export default function Demo() {
  const [until, setUntil] = useState(() => Date.now() + 12 * DAY + 5 * 3_600_000 + 150_000)
  const [soon, setSoon] = useState(() => Date.now() + 4 * 3_600_000 + 90_000)
  const [open, setOpen] = useState(false)
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-4">
        <p role="status" className="text-sm font-medium text-neutral-900 dark:text-white">
          {open ? 'Booking is open' : 'Booking for the summer opens in'}
        </p>
        <GlassNumberTicker until={until} onEnd={() => setOpen(true)} />
        <GlassButton
          size="sm"
          onClick={() => {
            setOpen(false)
            setUntil(Date.now() + 10_000)
          }}
        >
          Ten seconds
        </GlassButton>
      </div>
      <div className="relative flex h-56 w-full max-w-md items-end justify-center overflow-hidden rounded-[28px] bg-[#1e3a8a] p-4">
        <div aria-hidden className="absolute top-6 left-10 size-14 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -right-10 -bottom-32 size-72 rounded-full bg-[#7e22ce]" />
        <div aria-hidden className="absolute -bottom-40 -left-12 size-72 rounded-full bg-[#0f766e]" />
        <GlassNumberTicker variant="glass" until={soon} units={['hours', 'minutes', 'seconds']} onEnd={() => setSoon(Date.now() + 4 * 3_600_000)} aria-label="Until the night train leaves" />
      </div>
    </div>
  )
}
```

The units are named in the page's language. `units` says which cells there are, and the first takes what is over: without `days`, 52 hours. `variant="glass"` puts them on one GlassCard. `onEnd` runs when the time has come, and at once for a time that has passed, so a page that is opened late is right too.

In Next.js with Cache Components, put this example in a `<Suspense>`: it reads the clock (`Date.now()`) as it renders. A fixed `until` needs none.

### Money, shares and units

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

const number = 'block text-[28px] leading-9 font-semibold tracking-tight text-neutral-900 dark:text-white'

// Each is written as it will be at the end: the unit, the sign and the point stand still, and only digits
// roll. The last one counts down, from the hours it took to the hours it takes.
export default function Demo() {
  const [turn, setTurn] = useState(0)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <dl key={turn} className="grid w-full grid-cols-2 gap-x-8 gap-y-6 text-sm text-neutral-600 dark:text-neutral-400">
        {[
          { name: 'Shared with partners', ticker: <GlassNumberTicker value={1284000} compact format={{ style: 'currency', currency: 'EUR' }} /> },
          { name: 'Would come again', ticker: <GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent', minimumFractionDigits: 1 }} /> },
          { name: 'Rating of guides', ticker: <GlassNumberTicker value={4.92} suffix=" of 5" /> },
          { name: 'To plan a trip', ticker: <GlassNumberTicker value={12} from={48} format={{ style: 'unit', unit: 'hour', unitDisplay: 'long' }} /> },
        ].map(({ name, ticker }) => (
          <div key={name} className="flex flex-col-reverse">
            <dt>{name}</dt>
            <dd className={number}>{ticker}</dd>
          </div>
        ))}
      </dl>
      <GlassButton size="sm" onClick={() => setTurn(turn + 1)}>Count again</GlassButton>
    </div>
  )
}
```

`format` takes the options of `Intl.NumberFormat`, or a function; `compact` writes €1.3M. `prefix` and `suffix` stand still beside the number.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The number it counts to. |
| `from` | `number` | `0` | Where it begins; larger than `value`, it counts down, and gives up the room of its extra digits as it sets off. |
| `duration` | `number` | `1800` | How long it takes, from the first digit setting off to the last standing still (ms); about a second at the least. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the number is written. |
| `compact` | `boolean` | `false` | Short: 12.5K for 12,480. |
| `prefix / suffix` | `ReactNode` | — | Before and after the number, and still. |
| `until` | `Date \| number \| string` | — | In place of `value`: the time it counts down to. A string without a zone is by the visitor's own clock. |
| `units` | `('days' \| 'hours' \| 'minutes' \| 'seconds')[]` | — | With `until`: which cells there are. By default all four. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | With `until`: cells 56, 64 or 80 px wide, and more for a long name. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | With `until`: a small plate for each cell, or all of them on one card of glass. |
| `onEnd` | `() => void` | — | Runs once, when the drums stand still or the time has come. A new `until` runs it again when its own time comes. |
| `locale` | `string` | — | The language of the number and the units. By default the page's. |
| `className` | `string` | — | The size, weight and colour of the number; its place. |

## Accessibility

- A screen reader hears the final number, once: the drums are hidden from it.
- With `until` it is a `timer`, which reads the time left when it is reached and does not call out every second. Give it an `aria-label`, and say what has happened at the end in a `role="status"`.
- With reduced motion the number is simply there. Without WebGL2 the card is a plain frosted panel.
- Digits that are not 0 to 9 (Persian, Bengali) are written as they are, without the drums.

Source: https://liquidglasskit.vercel.app/docs/number-ticker
