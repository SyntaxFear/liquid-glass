<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassVirtualList

> A list of thousands, as quick as one of ten: only the rows that are seen are in the page. Rows of any height, more loaded as the end comes near.

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const first = ['Ana', 'Kwame', 'Yuki', 'Mateo', 'Lucía', 'Noah', 'Amara', 'Ivo', 'Leila', 'Tom', 'Priya']
const last = ['Beridze', 'Mensah', 'Tanaka', 'Silva', 'Serrano', 'Berg', 'Okafor', 'Novak', 'Haddad', 'Reed', 'Nair', 'Larsen', 'Costa']
const guests = Array.from({ length: 100_000 }, (_, i) => ({ id: i + 1, name: `${first[i % 11]} ${last[i % 13]}` }))
const number = new Intl.NumberFormat('en-US')

// A hundred thousand guests, and a dozen rows in the page. Take hold of the bar and pull it through all
// of them, or press Last: it is there at once. Press a row: it stays chosen wherever one goes.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [list] = useState(createVirtualListController)
  const [chosen, setChosen] = useState(3)
  return (
    <div className="relative isolate flex min-h-[29rem] w-full max-w-xl flex-col items-center justify-center gap-4">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassVirtualList aria-label="Guests" items={guests} itemKey={(guest) => guest.id} estimatedSize={48} controller={list} className="h-80 w-full max-w-sm">
        {({ id, name }) => (
          <GlassItem media={<GlassAvatar name={name} size="sm" aria-hidden />} title={name} meta={number.format(id)} selected={id === chosen} onClick={() => setChosen(id)} />
        )}
      </GlassVirtualList>
      <div className="flex gap-2">
        <GlassSoftButton onClick={() => list.scrollTo(0)}>First</GlassSoftButton>
        <GlassSoftButton onClick={() => list.scrollTo(chosen - 1, { align: 'center' })}>Chosen</GlassSoftButton>
        <GlassSoftButton onClick={() => list.scrollTo(guests.length - 1)}>Last</GlassSoftButton>
      </div>
    </div>
  )
}
```

**Use it for**

- A list of thousands: people, files, messages, a log.
- One that goes on: more is loaded as the end comes near.

**Not for**

- Some hundreds of rows: use Item's group, which the browser can search and print.
- Columns to sort and to turn the pages of: use Data Table.
- Choosing one of them: use Listbox.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/virtual-list.json
```

The code on this page also uses Avatar and Item:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/item.json
```

> The scrolling comes from UI SDK, so Virtual List needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const orders = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i + 1}`, number: `#${i + 1}` }))

<GlassVirtualList aria-label="Orders" items={orders} itemKey={(order) => order.id} className="h-96">
  {(order) => <GlassItem title={order.name} meta={order.number} />}
</GlassVirtualList>

// To a row, by its place:
const [list] = useState(createVirtualListController)

<GlassVirtualList aria-label="Orders" controller={list} items={orders}>{(order) => <GlassItem title={order.name} />}</GlassVirtualList>
<GlassSoftButton onClick={() => list.scrollTo(4999, { align: 'center' })}>To number 5000</GlassSoftButton>
```

A row may be as high as it likes, and may grow. Each is measured once it is in the page; until then it counts as `estimatedSize`, so that the bar is about right from the start. What one is looking at stays where it is while rows above it find their height, come or go.

A row that is scrolled away is taken out of the page, and what it kept to itself is gone with it. Keep what was typed, opened or chosen beside your items. The browser's own search, a print and "select all" find only the rows that are in the page.

Other items, as after a search, stay where the list is scrolled to. To begin at the first one: `useEffect(() => list.scrollTo(0, { align: 'start' }), [query])`. Where the rows of a search come through `onReachEnd`, give the list the search as its `key` (`key={query}`): it begins anew, at the first row, and asks for the rows of that search.

## Examples

### More as one goes on

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const notes = [
  'The hut is open, and there is wood for the stove.',
  'Snow above two thousand metres. Take the lower way round the lake, the bridge at the falls is closed until Friday.',
  'Water at the spring is good again.',
  'Two walkers have asked for a guide on Sunday. They have good boots, one rope between them, and would like to be back at the car park before it is dark.',
]
const PAGE = 20
const MOST = 100
const page = (from: number) => Array.from({ length: PAGE }, (_, i) => ({ id: from + i, title: `Report ${from + i + 1}`, text: notes[(from + i) % notes.length] }))

// Reports of one line and of four. Scroll on: before one is at the end, the next twenty are on their
// way, and the spinner turns until they are here. After a hundred there are no more.
export default function Demo() {
  const [reports, setReports] = useState(() => page(0))
  const more = () =>
    new Promise<void>((done) => {
      setTimeout(() => {
        setReports((all) => (all.length < MOST ? [...all, ...page(all.length)] : all))
        done()
      }, 900)
    })
  return (
    <GlassCard className="w-full max-w-sm p-1.5">
      <GlassVirtualList variant="bare" aria-label="Reports" items={reports} itemKey={(report) => report.id} onReachEnd={reports.length < MOST ? more : undefined} loadingLabel="Loading more reports" className="h-80 rounded-[22px]" contentClassName="p-0">
        {({ title, text }) => <GlassItem title={title} description={text} />}
      </GlassVirtualList>
    </GlassCard>
  )
}
```

Return a promise from `onReachEnd` and a spinner turns until it settles; meanwhile it is not asked again. Leave the prop out once there are no more. If the promise fails, it is asked again when one has gone away from the end and come back.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | — | All of them, in order. A million is fine. |
| `children` | `(item: T, index: number) => ReactNode` | — | Draws a row. It is called only for those that are in the page. |
| `rowProps` | `(item, index) => li props` | — | Native props for the `<li>` a row stands in: a `role` where the list has one of yours, a `data-*`. |
| `itemKey` | `(item: T, index: number) => string \| number` | — | What an item is known by, one of its own. By default its place, which is right for a list that only grows at its end. |
| `estimatedSize` | `number` | `48` | About how high a row is, in px, until it has been drawn. |
| `onReachEnd` | `() => void \| Promise<unknown>` | — | Runs when the end comes near, to load more. With a promise a spinner turns until it settles. |
| `controller` | `GlassVirtualListController` | — | From `createVirtualListController()`. `scrollTo(index, { align })` brings a row into sight: `nearest` (default), `start`, `center` or `end`. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | `bare` has nothing under it, for a card or a panel of your own. |
| `edges` | `'fade' \| 'blur' \| 'line' \| 'none'` | `'fade'` | How a side with more to show looks, as in Scroll Area. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown while there are none: words, or an element of yours. |
| `loadingLabel` | `string` | `'Loading more'` | What a screen reader hears while more is on its way. |
| `className` | `string` | — | On the pane: its size (`h-96`; by default as high as its rows, up to 24rem), its corners. |
| `contentClassName` | `string` | — | On what is scrolled: its room, 6 px round the rows by default. |
| `ref` | `Ref<HTMLUListElement>` | — | The list itself. |
| `…` | `ul props` | — | Every other native prop goes to the list: `aria-label`, `id`, `data-*`… |

## Accessibility

- It is a list, and each row says which of how many it is, also those that are not in the page. While there may be more it says that the number is not known.
- The row with the focus stays in the page wherever one scrolls to, and Tab goes on from it.
- If that row is taken out of `items`, the one in its place has the focus.
- Where no row has anything to press, the list itself takes the focus, for the arrow keys.
- Without WebGL2 the pane is a frosted one.

Source: https://liquidglasskit.vercel.app/docs/virtual-list
