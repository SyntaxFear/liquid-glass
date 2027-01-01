<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassJsonViewer

> Data to look through: the answer of a server, a log, a settings file. Each value is a row that opens, can be found and can be copied by itself.

```tsx
'use client'

import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

const response = {
  id: 4120,
  status: 'paid',
  gift: false,
  placedAt: '2026-10-16T09:24:00Z',
  customer: { name: 'Ana Beridze', email: 'ana@example.com', phone: null, address: { street: '12 Rustaveli Ave', city: 'Tbilisi', zip: '0108' } },
  items: [
    { sku: 'LAMP-02', name: 'Paper lamp', price: 48.5, quantity: 2 },
    { sku: 'RUG-11', name: 'Wool rug, small', price: 120, quantity: 1 },
  ],
  tags: ['first order', 'fragile'],
  note: 'Please ring twice, the bell is quiet.',
}

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press "items": the rows under it make room and what is in it comes in. Point at a row and a button at its end
// copies that alone; the one beside the name copies all of it.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[32rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassJsonViewer title="order.json" data={response} className="max-h-112 w-full max-w-md" />
    </div>
  )
}
```

**Use it for**

- The answer of a server, an event in a log, a file of settings, for people who work with them.
- Data too long to read as a text: a hundred thousand rows are as quick as ten.

**Not for**

- Code, or a short piece of JSON to be copied whole: use Code Block.
- Facts for everybody: use Description List or Table, with names in plain words.
- Folders, or a menu of pages: use Tree View.
- To change the data: use a form.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/json-viewer.json
```

The search is UI SDK's, so JSON Viewer needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

<GlassJsonViewer
  title="order.json"
  data={{ id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }] }}
/>
```

`data` is a value, not a text: call `JSON.parse` first. It may hold what JSON does not know, such as a Date, a Map, a Set, a bigint or `undefined`. What holds itself is said and not followed. Keep the same `data` between renders: a new object is read again.

## Examples

### Twenty thousand events, with a search

```tsx
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

const KINDS = ['page.view', 'cart.add', 'cart.remove', 'order.paid', 'mail.sent']
const CITIES = ['Tbilisi', 'Lisbon', 'Kyoto', 'Oslo', 'Oaxaca', 'Nairobi']
const NOTE = 'The bank took longer than usual to answer, so the payment was tried again after ten seconds. '

/** Twenty thousand events of a day. */
const events = Array.from({ length: 20000 }, (_, i) => ({
  id: 700000 + i,
  type: KINDS[(i * 7) % 5],
  at: new Date(Date.UTC(2026, 9, 16, 0, 0, i * 4)),
  visitor: { city: CITIES[(i * 5) % 6], returning: i % 3 === 0 },
  ...(i % 5 === 2 && { total: ((i * 37) % 900) / 10, note: NOTE.repeat(4) }),
}))

// All twenty thousand are one list, and as quick as ten: only the rows that are seen are in the page. Type
// "oaxaca" or "total" over them, and what matches is left, with the way to it. A long note is cut until it is pressed.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-full max-w-xl items-center justify-center">
      <GlassJsonViewer aria-label="Events" data={events} search="Search events" defaultExpanded={['/2', '/2/visitor']} size="sm" className="h-112 w-full" />
    </div>
  )
}
```

With `search` a field stands over the rows. It looks through names and values, in what is shut too, and leaves what matches and the way to it. Empty it, or press Escape, and all is open as it was.

A row is known by the way to it, as a JSON Pointer: `/items/0/sku`. In a name, `/` is written `~1` and `~` is written `~0`. That is what `expanded` and `defaultExpanded` take.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `unknown` | — | What is shown: any value. |
| `title` | `ReactNode` | — | Over it: a file's name, an address. It is its accessible name too. |
| `expanded` | `string[]` | — | The rows that are open, when they are yours to keep. |
| `defaultExpanded` | `number \| string[]` | `1` | What is open at first: so many levels, or the rows by their pointers. `Infinity`: everything. |
| `onExpandedChange` | `(expanded: string[]) => void` | — | Runs with the rows that are open. What is opened and shut while something is searched is not told. |
| `search` | `string` | — | A field over the rows that finds a name or a value. This is its placeholder and its name. |
| `copy` | `boolean` | `true` | A button that copies all of it, beside the title or the search, and one at the end of the row the pointer is on. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 28, 32 or 40 px, letters of 12, 13 or 14. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | `bare` has nothing under it, for a card or a panel of your own. |
| `countLabel` | `(count, kind) => string` | ``3 items`, `4 keys`` | What stands beside a row that holds others. `kind` is `array` or `object`. |
| `foundLabel` | `(count: number) => string` | ``2 found`` | Beside the search: how many rows match. |
| `noMatchLabel` | `ReactNode` | `'No results'` | Shown when nothing matches. |
| `circularLabel` | `string` | `'Circular'` | What stands for a value that holds itself. |
| `copyLabel / copyRowLabel` | `string` | `'Copy all' / 'Copy'` | The names of the two buttons. |
| `className` | `string` | — | On the pane: its width, its height (`h-80`) in place of up to 24rem, its corners. |
| `…` | `div props` | — | Every other native prop goes to the pane; `aria-label` names the rows. |

## Accessibility

- It is a `tree`: each row says its level, its place among its own, and whether it is open. Give it a `title` or an `aria-label`.
- It is one stop of the Tab key. Up and down go from row to row, right opens and goes in, left shuts and goes out, Home and End go to the ends, `*` opens all beside a row, letters go to a name.
- Enter and Space open and shut. Ctrl or ⌘ and C copies the row one is on; words that are marked are copied as ever.
- In the search, down goes to the rows and Escape empties it. How many match is read out.
- With reduced motion rows are at their places at once. Without WebGL2 the pane is a frosted one.

Source: https://liquidglasskit.vercel.app/docs/json-viewer
