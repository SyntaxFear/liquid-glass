<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassStatusDot

> How something is, in a dot and a word: Operational, Building, Down. A ring grows out of the dot for what goes on right now, and a form for each tone tells them apart without the colours.

```tsx
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const services = [
  { name: 'Bookings', tone: 'green', label: 'Operational', note: '99.98%' },
  { name: 'Payments', tone: 'orange', label: 'Slow', note: '99.71%' },
  { name: 'Website', tone: 'blue', label: 'Deploying', note: '100%', live: true },
  { name: 'Messages', tone: 'red', label: 'Down', note: '97.20%', live: true },
  { name: 'Old app', tone: 'neutral', label: 'Switched off', note: '' },
] as const

// Five states, each in a dot and a word. The two that go on right now have a ring that grows out of the
// dot every two seconds and fades; under reduced motion it stands still round it.
export default function Demo() {
  return (
    <GlassPanel className="w-full max-w-sm">
      <ul className="text-sm">
        {services.map(({ name, tone, label, note, ...service }) => (
          <li key={name} className="flex h-12 items-center gap-4 border-b border-current/15 px-4 last:border-0">
            <span className="w-20 font-medium">{name}</span>
            <GlassStatusDot tone={tone} label={label} pulse={'live' in service} className="flex-1" />
            <span className="tabular-nums opacity-70">{note}</span>
          </li>
        ))}
      </ul>
    </GlassPanel>
  )
}
```

**Use it for**

- The state of a thing in a row, a table or a header: a service, a deploy, a train.
- Something that is live or goes on right now (`pulse`).
- How many are in a state (`count`).

**Not for**

- Whether a person is there: Avatar has a `status` of its own.
- News that needs a sentence, or something done about it: use Alert.
- A word that should catch the eye, like "New": use Badge.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/status-dot.json
```

The code on this page also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

## Usage

```tsx
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

<GlassStatusDot tone="green" label="Operational" />
<GlassStatusDot tone="blue" pulse label="Building" />
<GlassStatusDot tone="red" shapes label="Down" showLabel={false} />
<GlassStatusDot tone="orange" count={3} label="Warnings" />
```

The word takes the colour of the text around it, so the whole of it may lie on the page, in a table or on glass. Say the state in the word: the tone only repeats it. The colours are a shade deeper than the system's on a light page, so that a dot this small is seen there.

## Examples

### A form for each tone

```tsx
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

const tones = ['green', 'blue', 'orange', 'red', 'neutral'] as const
const word = { green: 'On time', blue: 'Boarding', orange: 'Late', red: 'Cancelled', neutral: 'Not today' }
const trains = [
  { to: 'Batumi', week: ['green', 'green', 'orange', 'green', 'red', 'green', 'blue'] },
  { to: 'Zugdidi', week: ['green', 'orange', 'orange', 'green', 'green', 'neutral', 'neutral'] },
  { to: 'Gori', week: ['green', 'green', 'green', 'green', 'green', 'green', 'green'] },
] as const

// Dots without their words, close together: with `shapes` each tone has a form as well, so the week reads
// without its colours too. A screen reader hears the word of each. Under them the three sizes of the key.
export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 text-neutral-900 dark:text-white">
      <ul className="flex flex-col gap-3 text-sm">
        {trains.map(({ to, week }) => (
          <li key={to} className="flex items-center justify-between">
            <span className="font-medium">{to}</span>
            <span className="flex gap-5">
              {week.map((tone, day) => (
                <GlassStatusDot key={day} size="lg" shapes tone={tone} label={word[tone]} showLabel={false} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-current/15 pt-5">
        {tones.map((tone) => (
          <GlassStatusDot key={tone} size="sm" shapes tone={tone} label={word[tone]} className="text-neutral-600 dark:text-neutral-400" />
        ))}
      </div>
    </div>
  )
}
```

With `shapes` green is a disc, blue a ring, orange a triangle, red a square and neutral a bar. Use it where dots stand close together or without their words; `showLabel={false}` keeps the word for a screen reader.

### How many

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

// How many are in a state, in place of the dot. Close one: it leaves the orange count and rolls into the
// green one. The words around them tell a screen reader, as a status, what has changed.
export default function Demo() {
  const [open, setOpen] = useState(4)
  return (
    <div className="flex flex-col items-center gap-7">
      <div role="status" className="flex gap-6 text-neutral-900 dark:text-white">
        <GlassStatusDot tone="orange" count={open} label="Open" />
        <GlassStatusDot tone="green" count={128 - open} max={999} label="Closed" />
        <GlassStatusDot tone="neutral" count={0} label="Waiting" />
      </div>
      <GlassButton onClick={() => setOpen(open ? open - 1 : 4)}>{open ? 'Close one' : 'Open them again'}</GlassButton>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json
```

`count` puts a number in place of the dot, on drums that roll; past `max` it says 99+.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | `'neutral'` | Off, under way, well, take care, down. |
| `label` | `ReactNode` | — | The state in a word or two. Left out, the dot is only for the eye: for beside words that say it. |
| `showLabel` | `boolean` | `true` | `false` keeps the label for a screen reader. |
| `pulse` | `boolean` | `false` | It is live, or goes on right now: every two seconds a ring grows out of the dot and fades. |
| `shapes` | `boolean` | `false` | A form for each tone besides its colour. |
| `count` | `number` | — | How many are in this state, in place of the dot. |
| `max` | `number` | `99` | Past this many it says so with a plus. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A dot of 6, 8 or 10 px, and its words at 13, 14 or 15. |
| `className` | `string` | — | On the whole of it: its place, a text size or colour. |

## Accessibility

- The state is always words: on the page, or for a screen reader alone. The dot itself is not read.
- It does not announce a change. Where someone waits for one, put it in an element with `role="status"`.
- With reduced motion the ring of `pulse` stands still round the dot.

Source: https://liquidglass.onemorethink.dev/docs/status-dot
