<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassActivityFeed

> Who did what, the newest first, under the days it was on. The same thing done by many is told once, and what arrives while one reads can wait behind a button.

```tsx
'use client'

import { Comment01Icon, FavouriteIcon, ImageAdd01Icon, Task01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassChip } from '@/components/liquid-glass/glass-chip'

const HOUR = 36e5
const now = Date.now()
const link = 'py-0.5 font-medium underline decoration-current/30 underline-offset-2 hover:decoration-current'
const like = (id: string, name: string, hours: number): GlassActivityEntry => ({
  id,
  people: [{ name }],
  action: (
    <>
      liked <a className={link} href="#harbour">Harbour plan</a>
    </>
  ),
  time: now - hours * HOUR,
  icon: <HugeiconsIcon icon={FavouriteIcon} strokeWidth={3} />,
  tone: 'red',
  group: 'like harbour',
})

const ITEMS: GlassActivityEntry[] = [
  {
    id: 'comment',
    people: [{ name: 'Kwame Mensah' }],
    action: (
      <>
        commented on <a className={link} href="#harbour">Harbour plan</a>
      </>
    ),
    time: now - 0.4 * HOUR,
    icon: <HugeiconsIcon icon={Comment01Icon} strokeWidth={3} />,
    tone: 'blue',
    body: 'Could the ferry stop on the north side? It is out of the wind there.',
    unread: true,
  },
  like('l1', 'Ana Beridze', 1),
  like('l2', 'Priya Raman', 2),
  like('l3', 'Jonas Weber', 2.5),
  like('l4', 'Amara Osei', 3),
  like('l5', 'Tomás Oliveira', 3.2),
  {
    id: 'done',
    people: [{ name: 'Yuki Ono' }],
    action: (
      <>
        moved Boat list to <GlassChip size="sm">Done</GlassChip>
      </>
    ),
    time: now - 26 * HOUR,
    icon: <HugeiconsIcon icon={Task01Icon} strokeWidth={3} />,
    tone: 'green',
  },
  {
    id: 'photos',
    people: [{ name: 'Mina Sato' }, { name: 'Ana Beridze' }],
    action: 'added 12 photos',
    time: now - 28 * HOUR,
    icon: <HugeiconsIcon icon={ImageAdd01Icon} strokeWidth={3} />,
  },
]
const COLS = 13
const ROWS = 14

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}
// Five people liked the same plan, one after another: that is one entry, and 3 others unfolds them. Point at an
// hour for the whole date. Behind them, only the Press demo's fine grid on the page's own colour: plain DOM, every
// cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[34rem] w-full max-w-xl justify-center py-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassActivityFeed aria-label="Activity" className="max-w-110 text-neutral-900 dark:text-white" items={ITEMS} />
    </div>
  )
}
```

**Use it for**

- What people do in a project, a team or a shared folder.
- Things keep arriving while somebody reads.

**Not for**

- The steps of one thing, an order or a plan: use Timeline.
- People who answer each other: use Comment Thread.
- Rows that are sorted and compared: use Data Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/activity-feed.json
```

The code on this page also uses Chip and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

> The unfolding and the tooltip come from UI SDK, so Activity Feed needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'

<GlassActivityFeed
  aria-label="Activity"
  items={[
    {
      id: '2',
      people: [{ name: 'Yuki Ono', src: '/people/yuki.jpg', href: '/people/yuki' }],
      action: <>moved <a href="/boats">Boat list</a> to Done</>,
      time: '2026-12-24T08:02',
    },
    { id: '1', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like harbour', time: '2026-12-24T07:40' },
  ]}
/>
```

Give the entries with the newest first. `time` is an ISO string, milliseconds or a Date. Days and hours are said in the language of the page, and the whole date is in a tooltip.

Entries next to each other with the same `group` are told as one, in the words of the newest, with everybody who did it. Up to three are named; of more, two are, and the others are a number that unfolds them all.

## Examples

### What is new waits

```tsx
'use client'

import { useState } from 'react'

import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const MINUTE = 6e4
const WHO = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman', 'Jonas Weber', 'Amara Osei']
const WHAT = ['opened the north gate', 'checked the pumps', 'fed the otters', 'counted the boats', 'locked the shed']
const make = (i: number, time: number): GlassActivityEntry => ({ id: `${i}`, people: [{ name: WHO[i % WHO.length] }], action: WHAT[i % WHAT.length], time })

const now = Date.now()
const BEGIN = Array.from({ length: 6 }, (_, i) => make(5 - i, now - (i + 1) * 40 * MINUTE))

// Press the button a few times: the list you are reading stays where it is, and what is new waits behind the
// glass over it. Press that, and it is there.
export default function Demo() {
  const [items, setItems] = useState(BEGIN)
  const [older, setOlder] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6 py-6">
      <GlassCard className="w-full p-6">
        <GlassActivityFeed
          aria-label="At the harbour"
          size="sm"
          hold
          groupByDay={false}
          items={items}
          onLoadMore={
            older
              ? undefined
              : async () => {
                  await new Promise((done) => setTimeout(done, 700))
                  setItems((all) => [...all, ...[-1, -2, -3].map((i) => ({ ...make(i + 30, now - (5 - i) * 200 * MINUTE), id: `${i}` }))])
                  setOlder(true)
                }
          }
        />
      </GlassCard>
      <GlassButton size="sm" onClick={() => setItems((all) => [make(all.length + 10, Date.now()), ...all])}>
        Somebody does something
      </GlassButton>
    </div>
  )
}
```

With `hold` what arrives on top does not push away what one is reading. A button says how many there are, stays in sight while the page scrolls, and brings them. Under a bar that stays it keeps the room your page keeps for that bar, `scroll-pt-20` on `<html>`. Older ones that `onLoadMore` adds at the end are simply there. `groupByDay={false}` leaves out the days, and each entry says how long ago it was. If you filter the entries yourself, give the feed a `key` for each filter, or those not shown before wait as new. What somebody writes there themselves need not wait: `hold={!items[0]?.mine}`, with a mark of yours on their own entries. Showing another list, as with a filter? Give the feed a `key` of that filter, or what it adds on top counts as new.

## Languages

```tsx
<GlassActivityFeed
  labels={{ fresh: (n) => `${n} neu`, others: (n) => `${n} weitere`, unread: 'Neu', empty: 'Noch nichts passiert.', loadMore: 'Mehr laden' }}
  items={items.map((item) => ({ ...item, action: ({ who, count }) => <>{who} haben {count} Fotos hinzugefügt</> }))}
/>
```

Where a sentence does not begin with the names, `action` is a function: it gets them as `who`, joined as the language does it, and in how many entries it was done as `count`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassActivityEntry[]` | — | The entries, newest first. Of each: `id`, `people` (`name`, `src`, `href`) and `action`; `time`, `icon` and its `tone`, `body` (more, under the sentence), `unread` (a blue dot), `group`. |
| `hold` | `boolean` | `false` | What arrives on top waits behind a button that counts it. |
| `groupByDay` | `boolean` | `true` | The entries stand under their days, and say the hour. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Text of 13, 15 or 17 px beside pictures of 24, 32 or 40. |
| `onLoadMore` | `() => unknown` | — | Puts a button under the entries that asks for more. A Promise is waited for. Leave it out when there is no more. |
| `labels` | `Partial<GlassActivityLabels>` | — | The words it brings itself: `fresh`, `others`, `unread`, `empty`, `loadMore`. |
| `locale` | `string` | — | The language of the times and of the names' list. Default the page's (`<html lang>`). |
| `className` | `string` | — | Its width and margins. By default it is as wide as what it stands in. |
| `…` | `section props` | — | Every other native prop goes to the `<section>`: `aria-label`, `id`… |

## Accessibility

- A list for each day, named by it; each entry is an `<article>` named by its sentence.
- That something new waits is announced. Pressing the button takes the focus to the newest entry.
- The number of others is a button that says whether they are unfolded.
- An unread entry says New, not only by its dot.
- With reduced motion the others are there and gone at once; without WebGL2 the button is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/activity-feed
