<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSortableList

> Rows put in order by hand. Take one by its handle and it rises as a pane of glass while the others make room; let go, and it settles into its place.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, Coffee01Icon, FerryBoatIcon, Restaurant01Icon, Sun03Icon, Train01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const day = [
  { value: 'cafe', label: 'Café on the square', icon: <HugeiconsIcon icon={Coffee01Icon} />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <HugeiconsIcon icon={Train01Icon} />, trailing: '25 min' },
  { value: 'tiles', label: 'Tile museum', icon: <HugeiconsIcon icon={Building03Icon} />, trailing: '1 h' },
  { value: 'market', label: 'Fish market', icon: <HugeiconsIcon icon={Restaurant01Icon} />, trailing: '45 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <HugeiconsIcon icon={FerryBoatIcon} />, trailing: '20 min' },
  { value: 'sunset', label: 'Sunset at the pier', icon: <HugeiconsIcon icon={Sun03Icon} />, trailing: '1 h' },
]

// Take a stop by its grip: it rises as a pane of glass, the others make room, and it settles where you
// let it go. On a phone, rest a finger on the grip first. From the keyboard: Tab to a grip, Space, the
// arrow keys, Space again; Escape puts it back.
export default function Demo() {
  const [stops, setStops] = useState(day)
  return <GlassSortableList aria-label="Stops of the day" items={stops} onItemsChange={setStops} className="max-w-80" />
}
```

**Use it for**

- An order that is the visitor's to decide: the stops of a day, what to do first, the pictures of an album.
- Things that go from one list to another: to pack, packed.

**Not for**

- An order that follows from the data, by date or by price: use Data Table.
- Work that moves through stages: use Kanban, which is made of these lists.
- Things inside things: use Tree View.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/sortable-list.json
```

The code on this page also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

## Usage

```tsx
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const [stops, setStops] = useState([
  { value: 'cafe', label: 'Café on the square', icon: <CoffeeIcon />, trailing: '30 min' },
  { value: 'tram', label: 'Tram 28', icon: <TramIcon />, trailing: '25 min' },
  { value: 'ferry', label: 'Ferry to Cacilhas', icon: <FerryIcon />, trailing: '20 min' },
])

<GlassSortableList
  aria-label="Stops of the day"
  items={stops}
  onItemsChange={(next, move) => {
    setStops(next)
    save(move.value, move.to.index)
  }}
  className="max-w-80"
/>
```

`onItemsChange` runs once, when the row is let go, with the rows in their new order and the one move that made it. A mouse lifts a row by its handle at once; a finger rests on it for a fifth of a second first, so a swipe over the list still scrolls. Near an edge the list scrolls, and the page until all of the list is in sight. Change the order from elsewhere, and the rows slide to their new places too. With `defaultItems` the list keeps the order itself.

## Examples

### A grid, taken anywhere

```tsx
'use client'

import { useState } from 'react'

import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const album = [
  { value: 'pier', label: 'Pier at dusk', sky: 'bg-orange-300', shape: 'inset-x-0 bottom-0 h-2/5 bg-indigo-900', mark: 'top-[34%] left-1/2 size-8 -translate-x-1/2 rounded-full bg-rose-500' },
  { value: 'tram', label: 'Tram', sky: 'bg-sky-200', shape: 'inset-x-0 bottom-0 h-1/4 bg-neutral-500', mark: 'bottom-[16%] left-1/2 h-10 w-14 -translate-x-1/2 rounded-[8px] bg-yellow-400' },
  { value: 'tiles', label: 'Blue tiles', sky: 'bg-blue-100', shape: 'inset-y-0 left-1/2 w-1/2 bg-blue-600', mark: 'inset-0 m-auto size-9 rotate-45 rounded-[4px] bg-blue-400' },
  { value: 'hill', label: 'Up the hill', sky: 'bg-cyan-200', shape: '-bottom-1/3 -left-1/4 size-32 rounded-full bg-emerald-600', mark: 'top-3 right-3 size-6 rounded-full bg-yellow-300' },
  { value: 'lemon', label: 'Lemons', sky: 'bg-lime-200', shape: 'top-4 left-4 h-9 w-12 rounded-[50%] bg-yellow-400', mark: 'right-4 bottom-4 h-9 w-12 rounded-[50%] bg-yellow-500' },
  { value: 'night', label: 'Last night', sky: 'bg-indigo-950', shape: 'inset-x-0 bottom-0 h-1/3 bg-indigo-800', mark: 'top-4 left-5 size-7 rounded-full bg-amber-100' },
]

// Without a handle the whole picture can be taken: drag one, and the others go round it, from line to
// line. On a phone, rest a finger on it first; a finger that moves at once scrolls. With the keyboard
// each picture is a stop of its own, and all four arrow keys move it.
export default function Demo() {
  const [pictures, setPictures] = useState(album)
  return (
    <GlassSortableList
      aria-label="Album"
      layout="grid"
      items={pictures}
      onItemsChange={setPictures}
      className="max-w-96"
      listClassName="grid-cols-3"
      renderItem={({ label, sky, shape, mark }) => (
        <figure className="p-1.5">
          <div aria-hidden className={`relative aspect-square overflow-hidden rounded-[8px] ${sky}`}>
            <span className={`absolute ${shape}`} />
            <span className={`absolute ${mark}`} />
          </div>
          <figcaption className="truncate px-1 pt-1.5 text-center text-xs leading-4 font-medium">{label}</figcaption>
        </figure>
      )}
    />
  )
}
```

`layout="grid"` runs from line to line, and `layout="horizontal"` side by side; neither has a handle unless you ask for one, and the whole row can be taken, but for the fields and the buttons in it. A mouse has to go 4 px first, so a click stays a click. `renderItem` draws what is in a row, and `itemClassName` gives a row corners and a ground of its own, which make way for the glass while it is lifted.

### From one list to another

```tsx
'use client'

import { useState } from 'react'

import { GlassSortableGroup, GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

const start = {
  left: [
    { value: 'passports', label: 'Passports' },
    { value: 'charger', label: 'Phone charger' },
    { value: 'coat', label: 'Rain coat' },
    { value: 'book', label: 'A long book' },
  ],
  packed: [
    { value: 'socks', label: 'Six pairs of socks' },
    { value: 'soap', label: 'Soap' },
  ],
}

// Take something from one list to the other: the panel it comes into grows for it and the one it leaves
// closes behind it. From the keyboard, once a row is lifted, ← and → take it across (↑ and ↓ where the
// lists stand one over the other).
export default function Demo() {
  const [lists, setLists] = useState(start)
  return (
    <div className="grid min-h-80 w-full max-w-lg content-start gap-6 sm:grid-cols-2 sm:gap-4">
      <GlassSortableGroup lists={lists} onListsChange={setLists}>
        {(['left', 'packed'] as const).map((name) => (
          <section key={name} className="flex flex-col gap-2">
            <h3 id={name} className="px-5 text-[13px] font-medium text-neutral-600 dark:text-neutral-400">
              {name === 'left' ? 'To pack' : 'In the bag'}
            </h3>
            <GlassSortableList name={name} aria-labelledby={name} empty={name === 'left' ? 'All packed' : 'Nothing yet'} />
          </section>
        ))}
      </GlassSortableGroup>
    </div>
  )
}
```

A GlassSortableGroup holds the rows of several lists by name, and each list in it takes its own by its `name`. The group draws nothing: put the lists where you like. A row goes to the list the pointer is over, or nearest to. `onOverChange` says where it would go before it is let go of, for a count that goes along.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value; label; description?; icon?; trailing?; disabled? }[]` | — | The rows, in order (controlled). Add fields of your own for `renderItem`. |
| `defaultItems` | `item[]` | — | The rows at first, when the list keeps their order itself. |
| `onItemsChange` | `(items, { value, from, to }) => void` | — | Called once a row is let go in a new place. `from` and `to` are `{ list, index }`, counted without the row that moved. Leave `items` as they were and it glides back. |
| `layout` | `'vertical' \| 'horizontal' \| 'grid'` | `'vertical'` | How the rows run. |
| `handle` | `'start' \| 'end' \| 'own' \| false` | `'end', or false` | Where the handle stands: `end` in a vertical list, else `false`, and the whole row can be taken. `own`: a GlassSortableHandle stands in what you draw. |
| `renderItem` | `(item, index) => ReactNode` | — | What is in a row, in place of its icon, name and what is at its end. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 32, 40 or 48 px; with a second line 44, 52 or 60. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a glass panel, or with nothing under it, for a card or a panel of yours. |
| `empty` | `ReactNode` | `'Nothing here'` | Shown while there is nothing in it. A row can still be put there. |
| `disabled` | `boolean` | `false` | Nothing can be lifted or put in, and a row that is held goes back. A single row takes `disabled` in its item: it stays put, and the others pass it. |
| `handleLabel` | `string` | `'Move'` | What a screen reader says for a handle, before the row's name. |
| `announce` | `{ help?; lift?; move?; drop?; cancel? }` | — | What a screen reader is told: `help` is a sentence, the others are functions of `{ label, position, total, list }`. English by default. |
| `tilt` | `number` | `0` | How far a lifted row leans with its speed, in degrees. |
| `className` | `string` | — | On the panel: its width, its corners, its height (`max-h-80`: it scrolls then). |
| `listClassName / itemClassName` | `string` | — | On the list in it (`gap-*`, `grid-cols-*`), and on each row (`rounded-*`, `bg-*`, `border`). |
| `name` | `string` | — | In a GlassSortableGroup: which of its lists this is. `items`, `announce` and `tilt` are the group's then. |
| `…` | `ul props` | — | Every other native prop goes to the list: `aria-label`, `onScroll`… |
| `GlassSortableGroup lists / defaultLists` | `Record<string, item[]>` | — | The rows of each list, by its name: yours to keep, or only at first. |
| `GlassSortableGroup onListsChange` | `(lists, { value, from, to }) => void` | — | Called once a row is let go in a new place, with all the lists. |
| `GlassSortableGroup onOverChange` | `({ value, from, to } \| null) => void` | — | Called while a row is in the hand, with where it would go now; with `null` once it is let go. |
| `GlassSortableGroup announce / tilt` | `as above` | — | For all the lists in it. |
| `GlassSortableHandle` | `button props` | — | The grip, for a row you draw yourself with `handle="own"`. Children take the grip's place. |

## Accessibility

- Every row has one button, its handle, named "Move" and the row. Where the whole row is taken by the pointer the button is still there for the keyboard, and shows only its ring.
- Space or Enter lifts a row and lets it go, the arrow keys, Home and End move it, and Escape puts it back. In a group, the arrow keys go on into the list that lies that way. Leaving with Tab lets it go.
- Lifting, every place on the way and letting go are read out (`announce`).
- Not everyone can drag, and a touch screen has no arrow keys: offer "Move up" and "Move down" in a menu too, by changing `items`. The rows slide then as well.
- With reduced motion a lifted row does not grow, and the others change places at once. Without WebGL2 the pane is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/sortable-list
