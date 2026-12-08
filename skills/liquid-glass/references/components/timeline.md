<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTimeline

> What happened, in order, along a line: a dot, an icon or a face for every event, and the time as people say it.

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { DeliveryTruck01Icon, Home03Icon, PackageIcon, ShoppingBasket01Icon } from '@hugeicons/core-free-icons'

import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const HOUR = 36e5
const now = Date.now()

const steps = [
  { id: 'ordered', title: 'Ordered', time: now - 52 * HOUR, icon: <HugeiconsIcon icon={ShoppingBasket01Icon} /> },
  { id: 'packed', title: 'Packed', time: now - 26 * HOUR, icon: <HugeiconsIcon icon={PackageIcon} />, body: 'Two boxes, 4 kg' },
  { id: 'way', title: 'On the way', time: now - 2 * HOUR, icon: <HugeiconsIcon icon={DeliveryTruck01Icon} />, body: 'With Tomasz, three stops before you', active: true },
  { id: 'door', title: 'At your door', timeLabel: 'Today, around five', icon: <HugeiconsIcon icon={Home03Icon} /> },
]

// The line is drawn as far as the step it stands at, once, when that comes into view. The times are said
// as people say them, and keep up; rest the pointer on one for the whole date. Tab reaches the list, and
// the arrow keys go from one event to the next.
export default function Demo() {
  return <GlassTimeline aria-label="Order 4118" items={steps} className="max-w-sm text-neutral-900 dark:text-white" />
}
```

**Use it for**

- An order on its way, a plan with a today in it.
- The history of a page, a booking, a person: who did what, and when.

**Not for**

- Steps the visitor goes through: use Stepper.
- How far one task has come: use Progress.
- Rows to open and act on: use Item.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/timeline.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

> The behaviour (one tab stop, the arrow keys from event to event and the ARIA) comes from UI SDK's Timeline, so Timeline needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

<GlassTimeline
  aria-label="Order 4118"
  items={[
    { id: 'packed', title: 'Packed', time: '2026-12-21T09:12', body: 'Two boxes, 4 kg' },
    { id: 'way', title: 'On the way', time: '2026-12-24T06:30Z', active: true },
    { id: 'door', title: 'At your door', timeLabel: 'Around five' },
  ]}
/>

<GlassTimeline reversed groupByDay items={events} onLoadMore={hasMore ? loadMore : undefined} aria-label="History" />
```

`time` takes an ISO string, milliseconds or a Date, and says it as people do: now, 3 hours ago, yesterday, 4 December. It keeps up while the page is open, in the language of the page, and the whole date is in a tooltip under the pointer. A string with no zone means the clock on the wall there and is the same for everyone; one with a zone is told in the visitor's. `timeLabel` puts your own words in its place.

One event may be `active`: it is filled, the ones before it have been, and the ones after it step back. The line is drawn to it once, when it comes into view, and goes on from there when another one is.

The first event is the oldest. For a list with the newest on top say `reversed`: the line then comes up from the end.

## Examples

### By day, and more of them

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const HOUR = 36e5
const now = Date.now()
const By = ({ name, did }: { name: string; did: string }) => (
  <>
    {name} <span className="font-normal opacity-70">{did}</span>
  </>
)
const event = (id: string, name: string, did: string, hours: number, body?: string) => ({ id, title: <By name={name} did={did} />, time: now - hours * HOUR, icon: <GlassAvatar name={name} aria-hidden />, body })

const pages = [
  [event('1', 'Lena', 'moved the ferry to Friday', 0.4), event('2', 'Tariq', 'added a note', 3, 'The hut has no stove. Bring the small one.')],
  [event('3', 'Mei', 'put in six photos', 25), event('4', 'Lena', 'made the plan', 29)],
  [event('5', 'Tariq', 'asked who is coming', 98)],
]
const wait = () => new Promise((done) => setTimeout(done, 900))

// The newest on top, under the names of their days, each with the hour. Load more: the button waits for
// the answer, the older ones come in under the line, and after the last page the button is gone and the
// first of what it brought has the focus.
export default function Demo() {
  const [shown, setShown] = useState(1)
  const more = async () => {
    await wait()
    setShown((count) => count + 1)
  }
  return (
    <div className="flex min-h-[26rem] w-full max-w-md">
      <GlassTimeline reversed groupByDay aria-label="What changed" items={pages.slice(0, shown).flat()} onLoadMore={shown < pages.length ? more : undefined} className="text-neutral-900 dark:text-white" />
    </div>
  )
}
```

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/avatar.json
```

`groupByDay` puts the events of a day under its name, and each says the hour. With `onLoadMore` a button stands where the line runs out: add the older events to `items`, return a Promise and the button waits for it, and leave the prop out when there is no more.

### Side by side

```tsx
'use client'

import { useState } from 'react'

import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const stages = [
  { id: 'plan', title: 'Drawn', timeLabel: 'March', body: 'Four floors, one garden' },
  { id: 'ground', title: 'Ground broken', timeLabel: 'May' },
  { id: 'frame', title: 'Frame up', timeLabel: 'August', body: 'Larch from Tusheti' },
  { id: 'roof', title: 'Roof on', timeLabel: 'October' },
  { id: 'keys', title: 'Keys', timeLabel: 'December', body: 'Ten families move in' },
]

// Side by side, in a row that scrolls where it does not fit and fades out where there is more. Press
// Next: the line goes on from where it is, and the dot turns as it gets there.
export default function Demo() {
  const [at, setAt] = useState(1)
  return (
    <div className="flex w-full max-w-2xl flex-col items-start gap-6">
      <GlassTimeline orientation="horizontal" size="sm" aria-label="The house" items={stages.map((stage, i) => ({ ...stage, active: i === at }))} className="text-neutral-900 dark:text-white" />
      <GlassButton size="sm" onClick={() => setAt((at + 1) % stages.length)}>
        {at === stages.length - 1 ? 'From the start' : 'Next'}
      </GlassButton>
    </div>
  )
}
```

`orientation="horizontal"` sets the events in a row. Where it does not fit it scrolls, fades out at the side where there is more, and brings the active event into sight.

### On both sides of the line

```tsx
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const years = [
  { id: '1902', title: 'A ferry, once a day', timeLabel: '1902', body: 'Forty seats, and goats went free.' },
  { id: '1934', title: 'The lighthouse', timeLabel: '1934', body: 'Seen from nineteen miles. Its keeper, Irakli Lomidze, wrote down every ship.' },
  { id: '1971', title: 'Electric light in every house', timeLabel: '1971' },
  { id: '2009', title: 'The school opens again', timeLabel: '2009', body: 'With eleven children.' },
  { id: '2026', title: 'Fifty-two children', timeLabel: 'This year', tone: 'blue' as const },
]

// `alternate` lets the events change sides of the line, in a place at least 640 px wide; in a narrower
// one they stand under one another. `timeLabel` says when in words of your own.
export default function Demo() {
  return <GlassTimeline alternate aria-label="The island" items={years} className="max-w-2xl text-neutral-900 dark:text-white" />
}
```

`alternate` lets the events change sides in a place at least 640 px wide. It goes by the width of the place, not of the window.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassTimelineEvent[]` | — | The events, in order: `{ id, title, time?, timeLabel?, icon?, tone?, active?, body? }`. |
| `GlassTimelineEvent time` | `string \| number \| Date` | — | When. A day alone (`2026-12-24`) has no hour. |
| `GlassTimelineEvent timeLabel` | `ReactNode` | — | What stands there in place of the time in words. |
| `GlassTimelineEvent icon` | `ReactNode` | — | An icon or a GlassAvatar in place of the dot. |
| `GlassTimelineEvent tone` | `'neutral' \| 'blue' \| 'green' \| 'orange' \| 'red'` | — | The colour of the dot, or of the disc behind the icon. |
| `GlassTimelineEvent active` | `boolean` | `false` | Where it all stands now. One at most. |
| `GlassTimelineEvent body` | `ReactNode` | — | More about it, under the title. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | One under another, or side by side in a row that scrolls. |
| `reversed` | `boolean` | `false` | The newest is first. |
| `alternate` | `boolean` | `false` | The events change sides from 640 px on (down a column only). |
| `groupByDay` | `boolean` | `false` | Under the name of their day: Today, Yesterday, the date (down a column only). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Names of 13, 15 or 17 px, with discs of 24, 32 or 40. |
| `onLoadMore` | `() => unknown` | — | There is more: a button under the list asks for it, and waits for a Promise with a spinner in the place of its words. |
| `loadMoreLabel` | `string` | `'Load more'` | What that button says. |
| `locale` | `string` | — | The language of the times. Default: the page's (`<html lang>`). |
| `className` | `string` | — | On the whole of it: its width, its margins. |
| `…` | `div props` | — | Every other native prop. `aria-label` goes to the list. |

## Accessibility

- An ordered list, with a `<time>` in each event; by day, a list of lists named by their days. Give it an `aria-label`.
- Tab reaches the list once, at the active event; ↑ and ↓ (← and → in a row) go from event to event, Home and End to the ends. Links and buttons in the events stay stops of their own.
- The active event is announced as the current step. Say in words what else a colour or an icon says.
- When the button for more goes, the first event it brought has the focus.
- With reduced motion the line is simply there. It needs no WebGL2.

Source: https://liquidglass.onemorethink.dev/docs/timeline
