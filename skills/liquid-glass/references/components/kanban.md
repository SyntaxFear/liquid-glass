<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassKanban

> Cards in columns: what is to do, what is on its way, what is done. Take a card and it comes off the board as a pane of glass that leans as it goes; the column it is over makes room for it.

```tsx
'use client'

import { useState } from 'react'

import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const columns = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing', limit: 2 },
  { value: 'done', label: 'Done' },
]
const start = [
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people, two bikes', column: 'todo' },
  { value: 'tents', label: 'Borrow the big tent', description: 'Kofi has one', column: 'todo' },
  { value: 'route', label: 'Draw the route', description: 'Not more than 20 km a day', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', description: 'Priya does not eat fish', column: 'doing' },
  { value: 'cabin', label: 'Ask about the cabin', column: 'doing' },
  { value: 'days', label: 'Agree on the days', description: '12 to 16 June', column: 'done' },
]

// Take a card and carry it over: it comes off the board as glass, leans as it goes, and the column it
// is over makes room and counts it already. A third card under Doing turns that count orange. From the
// keyboard: Tab to a card, Space, the arrow keys, Space. The arrow in a header folds its column.
export default function Demo() {
  const [cards, setCards] = useState(start)
  return (
    // The board runs from one side of the stage to the other (`data-bleed`: the site's stages drop their side padding for it).
    <div data-bleed className="w-full">
      <GlassKanban aria-label="Trip to the island" columns={columns} cards={cards} onCardsChange={setCards} className="h-[24rem]" listClassName="px-6 sm:px-8" />
    </div>
  )
}
```

**Use it for**

- Work that goes through stages, where it matters how much stands in each: tasks, orders, applications.
- A plan a few people look at together and change by hand.

**Not for**

- One list to put in order, or two to pass things between: use Sortable List.
- Many things with many values each, to sort and to filter: use Data Table.
- The steps of one task: use Stepper.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/kanban.json
```

## Usage

```tsx
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const [cards, setCards] = useState([
  { value: 'ferry', label: 'Book the ferry', description: 'Friday, eight people', column: 'todo' },
  { value: 'menu', label: 'Menu for the first night', column: 'doing' },
])

<GlassKanban
  aria-label="Trip to the island"
  columns={[
    { value: 'todo', label: 'To do' },
    { value: 'doing', label: 'Doing', limit: 2 },
    { value: 'done', label: 'Done' },
  ]}
  cards={cards}
  onCardsChange={setCards}
  onMove={(card, to) => save(card, to.column, to.index)}
/>
```

A card says which column it is in, and the order of `cards` is their order in each. `onCardsChange` gives them back after a move, and `onMove` only the one that moved, for your server. The board is 30rem tall unless you give it a height, and every column scrolls in it. Columns are 280 px; what does not fit scrolls sideways, and in a place as narrow as a phone the board goes column by column, also under a card that is held at its side.

## Examples

### Cards of your own

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'

const rooms = [
  { value: 'later', label: 'For tomorrow' },
  { value: 'new', label: 'New' },
  { value: 'kitchen', label: 'In the kitchen', limit: 3 },
  { value: 'ready', label: 'Ready' },
]
const start = [
  { value: '418', label: 'Order 418', column: 'new', what: 'Two margheritas, one salad', who: 'Yuki Tanaka', due: '12:40' },
  { value: '419', label: 'Order 419', column: 'new', what: 'Lasagne for six', who: 'Omar Haddad', due: '13:15', note: 'No nuts' },
  { value: '415', label: 'Order 415', column: 'kitchen', what: 'Four soups of the day', who: 'Ana Beridze', due: '12:25', late: true },
  { value: '416', label: 'Order 416', column: 'kitchen', what: 'One calzone', who: 'Kofi Mensah', due: '12:30' },
  { value: '412', label: 'Order 412', column: 'ready', what: 'Tiramisu, eight pieces', who: 'Mateo Silva', due: '12:10' },
  { value: '421', label: 'Order 421', column: 'later', what: 'Bread and olives', who: 'Priya Nair', due: '9:00' },
]

// Cards of your own (`renderCard`), a button in every header (`onAdd`) and columns that can be moved: take
// one by its header. “For tomorrow” is folded: hold a card over it and it opens, or press its arrow.
export default function Demo() {
  const [orders, setOrders] = useState<((typeof start)[number] & { note?: string; late?: boolean })[]>(start)
  const next = 1 + Math.max(...orders.map(({ value }) => Number(value)))
  return (
    <div data-bleed className="w-full">
      <GlassKanban
        aria-label="Orders at noon"
        defaultColumns={rooms}
        defaultCollapsed={['later']}
        cards={orders}
        onCardsChange={setOrders}
        onAdd={(column) => setOrders([...orders, { value: String(next), label: `Order ${next}`, column, what: 'Soup and bread', who: 'Leilani Kahale', due: '13:30' }])}
        addLabel="Add an order to"
        renderCard={({ label, what, who, due, note, late }) => (
          <div className="flex flex-col gap-2 p-3.5 text-sm leading-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold">{label}</span>
              <span className={`text-[13px] tabular-nums ${late ? 'font-medium text-red-700 dark:text-red-300' : 'text-neutral-600 dark:text-neutral-400'}`}>{due}</span>
            </div>
            <p>{what}</p>
            <div className="flex h-6 items-center gap-2 text-[13px]">
              <GlassAvatar size="xs" name={who} aria-hidden />
              <span className="min-w-0 truncate text-neutral-600 dark:text-neutral-400">{who}</span>
              {note && (
                <GlassChip size="sm" tone="orange" className="ms-auto">
                  {note}
                </GlassChip>
              )}
            </div>
          </div>
        )}
        className="h-[27rem]"
        listClassName="px-6 sm:px-8"
      />
    </div>
  )
}
```

This example also uses Avatar:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json
```

`renderCard` draws what is on a card. With `onAdd` every header has a button that asks for a new one, and with `defaultColumns` (or `onColumnsChange`) a column can be taken by its header and moved. A folded column is a strip with its name and count; hold a card over it for a moment and it opens. A `limit` stops nobody: the count goes along with the card in your hand and turns orange past it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `{ value; label; limit? }[]` | — | The columns, in order. `limit` is how many cards one is meant to hold. |
| `defaultColumns / onColumnsChange` | `column[] / (columns) => void` | — | Either lets the columns be moved: the board keeps their order, or you do. |
| `cards` | `{ value; label; column; description?; icon?; trailing?; disabled? }[]` | — | The cards (controlled). Add fields of your own for `renderCard`. |
| `defaultCards` | `card[]` | — | The cards at first, when the board keeps them itself. |
| `onCardsChange` | `(cards) => void` | — | Called with the cards after a move. Leave them as they were and the card glides back. |
| `onMove` | `(value, to, from) => void` | — | Called with the one card that moved; `to` and `from` are `{ column, index }`, counted without it. |
| `renderCard` | `(card) => ReactNode` | — | What is on a card, in place of its icon, name and second line. It brings its own room at the edges (`p-3.5`). |
| `onAdd` | `(column) => void` | — | Gives every column a button for a new card. |
| `collapsed / defaultCollapsed / onCollapsedChange` | `string[] / string[] / (collapsed) => void` | — | The columns that are folded: yours to control, or only at first. |
| `empty` | `ReactNode` | `'No cards'` | Shown in a column with no cards. |
| `disabled` | `boolean` | `false` | Nothing can be moved. |
| `handleLabel / addLabel / foldLabel / unfoldLabel` | `string` | `'Move' / 'Add a card to' / 'Fold' / 'Unfold'` | What a screen reader says for each button, before the name of the card or the column. |
| `countLabel` | `(count, limit?) => string` | `'3 cards'` | What a screen reader says for a column's count. With a `limit`: `3 of 2 cards`. |
| `announce` | `{ help?; lift?; move?; drop?; cancel? }` | — | What a screen reader is told while something is moved, as Sortable List's. |
| `className` | `string` | — | On the board: its height (`h-[30rem]` by default; with `flex-1` in a column, the room there is), its width. |
| `listClassName` | `string` | — | On the row of columns: the room at its two ends (`px-6`), which scrolls along, the room under it for its scroll bar (`pb-*`, 16 px by default), and its gaps. |
| `…` | `ul props` | — | Every other native prop goes to the row of columns: `aria-label`… |

## Accessibility

- Lists in a list, each with its name; a column's count is read as a sentence, with its limit.
- Tab goes from card to card. Space lifts one, up and down move it in its column, left and right take it to the next, Space lets it go and Escape puts it back; each place is read out. A column that can be moved has the same button on its header.
- Not everyone can drag, and a touch screen has no arrow keys: offer the columns in a menu on the card too, by changing its `column`.
- With reduced motion a card does not grow or lean, and the others make room at once. Without WebGL2 the lifted card is a plain frosted one.

Source: https://liquidglasskit.vercel.app/docs/kanban
