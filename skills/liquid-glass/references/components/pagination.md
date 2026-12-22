<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassPagination

> The pages of a list: their numbers in one body of glass, the current one under a lens that travels to the next, and a round button at each side to go back and on.

```tsx
'use client'

import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a number, or drag the lens to it: it travels there as clear glass and settles. Go on with the
// arrow and the row keeps its width: the numbers go by under the current one. On a phone there is only
// "3 of 12" between the arrows. Behind it, only the Press demo's fine grid on the page's own colour:
// plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [page, setPage] = useState(3)
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassPagination pages={12} page={page} onPageChange={setPage} size="lg" />
    </div>
  )
}
```

**Use it for**

- A long list or table shown a part at a time, where people want to come back to the same place.
- Pages with an address of their own: `getHref` makes the numbers links.

**Not for**

- Steps in an order: use Stepper.
- Two to five views of the same thing: use Tabs.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/pagination.json
```

> The behaviour (which pages show, the links, the focus that stays on its page and the ARIA) comes from UI SDK's Pagination, so Pagination needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

const [page, setPage] = useState(1)

<GlassPagination total={118} pageSize={10} page={page} onPageChange={setPage} />
```

Every number, and every gap, has a slot of one size, as wide as the last page's number, so the row never changes its width. In a long list the current page stays in the middle slot, and the numbers go by under it. The numbers show in a container of 420 px and up (more where there are more or longer ones); in a narrower one it says "4 of 12" between the arrows.

## Examples

### Under a list, with links

```tsx
'use client'

import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const names = ['Amara Obi', 'Mateo Ruiz', 'Yuki Tanaka', 'Tamar Beridze', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale']
const SIZE = 4
const TOTAL = 118

const order = (i: number) => ({ id: 4118 - i, name: names[(i * 5) % names.length], total: 24 + ((i * 37) % 180) })

// Under a list: give it how many things there are and how many a page holds. The numbers are links
// (`getHref`), so a page can be opened in a new tab; here a press is kept on this one.
export default function Demo() {
  const [page, setPage] = useState(12)
  const from = (page - 1) * SIZE
  const orders = Array.from({ length: Math.min(SIZE, TOTAL - from) }, (_, i) => order(from + i))
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <GlassPanel>
        <ul className="h-[177px] text-sm">
          {orders.map(({ id, name, total }) => (
            <li key={id} className="flex h-11 items-center gap-4 border-b border-current/15 px-4 last:border-0">
              <span className="w-12 tabular-nums opacity-70">{id}</span>
              <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
              <span className="tabular-nums">${total}.00</span>
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassPagination
        total={TOTAL}
        pageSize={SIZE}
        page={page}
        getHref={(to) => `?orders=${to}`}
        onPageChange={(to, { event }) => {
          event?.preventDefault()
          setPage(to)
        }}
        aria-label="Orders"
      />
    </div>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json
```

With `getHref` the numbers and the arrows are real links: they open in a new tab and work before the script does. A router takes a press over in `onPageChange`, with `details.event.preventDefault()`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `pages` | `number` | — | How many pages there are. Or give `total` and `pageSize`. |
| `total` | `number` | — | How many things the list has. |
| `pageSize` | `number` | `10` | How many of them a page holds. |
| `page` | `number` | — | The current page, from 1. |
| `defaultPage` | `number` | `1` | The page it starts on, when it keeps its own. |
| `onPageChange` | `(page, details) => void` | — | Called with the new page. `details.cancel()` keeps the old one. |
| `getHref` | `(page: number) => string` | — | The address of a page: the numbers and the arrows are links then. |
| `siblings` | `number` | `1` | How many pages show on each side of the current one. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The height of the row: 32, 40 or 48 px. |
| `disabled` | `boolean` | `false` | Stops every page and both arrows. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Tabs. Without it, the nearest `GlassSurfaceProvider` decides. |
| `summary` | `(page, pages) => string` | `4 of 12` | The words between the arrows where the numbers have no room, also read out when the page changes. |
| `pageLabel` | `(page: number) => string` | `Page 4` | The accessible name of a page. |
| `previousLabel` | `string` | `'Previous page'` | The accessible name of the button that goes back. |
| `nextLabel` | `string` | `'Next page'` | The accessible name of the button that goes on. |
| `className` | `string` | — | Where the row stands in its container (`justify-end`; in the middle by default) and the container's width. |
| `…` | `UI SDK Pagination` | — | `boundaries`, `controller`, and the props of a `nav`. |

## Accessibility

- A `nav` named Pagination (`aria-label` renames it) with a list of pages; the current one is marked `aria-current="page"`, and the gaps are not read.
- Each page is a stop of the Tab key. The focus stays on the page it was on while the row moves, and on an arrow that has come to its end.
- With reduced motion the pill jumps to the new page and nothing slides. Without WebGL2 only the pill jumps.

Source: https://liquidglass.onemorethink.dev/docs/pagination
