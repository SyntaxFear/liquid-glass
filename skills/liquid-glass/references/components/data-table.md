<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDataTable

> A table that works: sort it, look for something in it, turn its pages, choose rows and do something with them. Say what the columns are and give it the rows.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Delete02Icon, MailSend02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const start: Order[] = Array.from({ length: 34 }, (_, i) => ({
  id: String(4134 - i),
  customer: customers[(i * 7) % customers.length],
  placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10),
  status: (['Paid', 'Paid', 'Due', 'Paid', 'Late'] as const)[(i * 3) % 5],
  total: 24 + ((i * 137) % 860),
}))

const TONE = { Paid: 'green', Due: 'orange', Late: 'red' } as const
const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true, cell: ({ customer }) => <span className="font-medium">{customer}</span> },
  { accessor: 'id', header: 'Order', sortable: true, hideable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    hideable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

// Press a column's name: the rows slide to their new places, and a second press turns the order round.
// With Shift a second column is added. Choose a few rows (Shift takes all between) and what can be done
// with them comes up under the table. The filter finds words in any column that shows: try “mei paid”.
export default function Demo() {
  const [orders, setOrders] = useState(start)
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Orders"
        columns={columns}
        data={orders}
        filterable
        selectable
        pageSize={7}
        defaultSort={[{ id: 'placed', desc: true }]}
        selectionActions={(selected, clear) => (
          <>
            <GlassButtonGroupItem reveal="Remind" className="sm:[--glass-open:1]" onClick={clear}>
              <HugeiconsIcon icon={MailSend02Icon} />
            </GlassButtonGroupItem>
            <GlassButtonGroupItem
              reveal="Delete"
              className="sm:[--glass-open:1]"
              onClick={() => {
                setOrders(orders.filter(({ id }) => !selected.includes(id)))
                clear()
              }}
            >
              <HugeiconsIcon icon={Delete02Icon} />
            </GlassButtonGroupItem>
          </>
        )}
      />
    </div>
  )
}
```

**Use it for**

- A list people work with: orders, guests, files, members of a team.
- More rows than fit, on this page or on your server.

**Not for**

- A few rows that are only read: use Table.
- Choosing one thing from a list: use Listbox or Combobox.
- Conditions built up piece by piece: put Filters over it.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/data-table.json
```

The code on this page also uses Chip and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

> The filter field, the column menu and the pages are Input, Menu and Pagination, built on UI SDK, so Data Table needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change. No table library is used.

## Usage

```tsx
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true },
  { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: (order) => day(order.placed) },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (order) => money(order.total) },
]

<GlassDataTable
  aria-label="Orders"
  columns={columns}
  data={orders}
  filterable
  selectable
  selectionActions={(ids, clear) => (
    <GlassButtonGroupItem onClick={() => archive(ids).then(clear)}>Archive</GlassButtonGroupItem>
  )}
  pageSize={10}
/>
```

It is as plain as Table until you ask for more, one prop each. A press on a column's name sorts by it, a second turns the order round, a third lets go; with Shift the column is added to those the rows are sorted by already. Numbers and dates go by size, text by the alphabet of `locale`, and what is empty stands last either way. Rows that change places slide there in 250 ms.

With the first chosen row a bar of glass comes up where the count of the rows was, so nothing moves for it; while the end of a long table is out of sight it floats at the foot of the window, over the rows. The checkbox in the header takes the rows that show. What is chosen stays chosen on other pages and under a filter.

Where you filter `data` yourself, with Tabs or a range of days outside the table, keep `page` and set it to 1 along with your filter: the table goes back to page 1 only for its own order and its own filter, and otherwise stays on its page, or on the last one there is. A chosen row that is not in `data` any more is not counted, and `selectionActions` does not get it. Its id stays in `selected` until the next change of the selection, so the row is chosen again if it comes back before that; set `selected` to `[]` with your filter if it should not be. With `manual` the table cannot know the other pages, so every chosen id is counted and handed over.

## Examples

### Rows that open, columns to pull

```tsx
'use client'

import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Trip = { id: string; trip: string; guide: string; days: number; price: number; about: string; meet: string }

const trips: Trip[] = [
  { id: 'kazbek', trip: 'Kazbek on foot', guide: 'Nino Beridze', days: 3, price: 340, about: 'By jeep to Stepantsminda, then on foot to the glacier and back over the Arsha pass, with two nights in a hut.', meet: '07:30, Didube station' },
  { id: 'kakheti', trip: 'Wine in Kakheti', guide: 'Sandro Kiknadze', days: 2, price: 190, about: 'Three family cellars, a lunch at one of them, and a night in Sighnaghi over the Alazani valley.', meet: '09:00, Isani metro' },
  { id: 'svaneti', trip: 'Svaneti towers', guide: 'Mariam Pirveli', days: 5, price: 620, about: 'Mestia, the Chalaadi glacier and the towers of Ushguli, by minibus and on foot.', meet: '06:45, Tbilisi central station' },
  { id: 'coast', trip: 'Black Sea coast', guide: 'Levan Abashidze', days: 4, price: 410, about: 'Batumi, the botanical garden and the beaches to the south of it, with a day to do nothing.', meet: '08:00, Tbilisi central station' },
  { id: 'vardzia', trip: 'Caves of Vardzia', guide: 'Nino Beridze', days: 1, price: 85, about: 'The cave city and the fortress of Rabati, there and back in a long day.', meet: '07:00, Rustaveli 12' },
]

const columns: GlassDataTableColumn<Trip>[] = [
  { accessor: 'trip', header: 'Trip', sortable: true, cell: ({ trip }) => <span className="font-medium">{trip}</span> },
  { accessor: 'guide', header: 'Guide', sortable: true },
  { accessor: 'days', header: 'Days', sortable: true, align: 'end' },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price}` },
]

// Every row has more to say (`detail`): its arrow opens it, and what is under it makes room. Pull the
// line at the end of a column's name to make the column wider (`resizable`); from the keyboard, reach
// the line with Tab and use the arrow keys. A double click gives it its first width back.
export default function Demo() {
  return (
    <div className="flex min-h-[25rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Trips"
        columns={columns}
        data={trips}
        resizable
        detail={({ about, meet }) => (
          <div className="flex max-w-md flex-col gap-1 ps-7 text-current/70">
            <p className="text-pretty">{about}</p>
            <p>Meet at {meet}</p>
          </div>
        )}
      />
    </div>
  )
}
```

`detail` is what a row opens on. With `resizable` the line at the end of a column's name pulls it wider or narrower; from the first touch every column keeps its width and the last one gives way. A double click gives a column its first width back.

### A filter of your own, and a delete that asks

```tsx
'use client'

'use client'

import { useState } from 'react'

import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Booking = { id: string; guest: string; room: string; nights: number; status: 'Paid' | 'Due' | 'Late' }

const guests = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Tomasz Nowak', 'Mei Chen']
const start: Booking[] = Array.from({ length: 22 }, (_, i) => ({
  id: String(310 + i),
  guest: guests[(i * 5) % guests.length],
  room: `Room ${1 + ((i * 7) % 12)}`,
  nights: 1 + ((i * 3) % 6),
  status: (['Paid', 'Due', 'Paid', 'Late'] as const)[i % 4],
}))

const TONE = { Paid: 'green', Due: 'orange', Late: 'red' } as const

const columns: GlassDataTableColumn<Booking>[] = [
  { accessor: 'guest', header: 'Guest', sortable: true, cell: ({ guest }) => <span className="font-medium">{guest}</span> },
  { accessor: 'room', header: 'Room', sortable: true },
  { accessor: 'nights', header: 'Nights', sortable: true, align: 'end' },
  {
    accessor: 'status',
    header: 'Status',
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
]

type View = 'All' | Booking['status']

// The tabs filter the rows before the table has them, so the demo does what the table's own filter does
// by itself: another view begins on page 1 with nothing chosen. Delete asks first. The rows stay chosen
// while it asks, and go only once you agree.
export default function Demo() {
  const [bookings, setBookings] = useState(start)
  const [view, setView] = useState<View>('All')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<string[]>([])
  const [asks, setAsks] = useState(false)
  const many = selected.length === 1 ? '1 booking' : `${selected.length} bookings`
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl flex-col items-start gap-4">
      <GlassTabs
        aria-label="Bookings"
        size="sm"
        value={view}
        onValueChange={(next) => {
          setView(next)
          setPage(1)
          setSelected([])
        }}
        options={(['All', 'Paid', 'Due', 'Late'] as const).map((value) => ({ value, label: value }))}
      />
      <GlassDataTable
        aria-label="Bookings"
        columns={columns}
        data={view === 'All' ? bookings : bookings.filter(({ status }) => status === view)}
        pageSize={6}
        page={page}
        onPageChange={setPage}
        selectable
        selected={selected}
        onSelectedChange={setSelected}
        selectionActions={() => <GlassButtonGroupItem onClick={() => setAsks(true)}>Delete</GlassButtonGroupItem>}
      />
      <GlassDialog alert open={asks} onOpenChange={setAsks}>
        <GlassDialogContent>
          <GlassDialogTitle>Delete {many}?</GlassDialogTitle>
          <GlassDialogDescription>The guests are not told. This cannot be undone.</GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose
              variant="solid"
              onClick={() => {
                setBookings(bookings.filter(({ id }) => !selected.includes(id)))
                setSelected([])
              }}
            >
              Delete
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
```

This example also uses Dialog:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json
```

The tabs filter the rows before the table has them, so they also set the page to 1 and let go of what was chosen. Delete opens an alert, and the rows go once you agree.

### Rows from your server

```tsx
'use client'

import { useEffect, useState } from 'react'

import { GlassDataTable, type GlassDataTableColumn, type GlassDataTableSort } from '@/components/liquid-glass/glass-data-table'

type Station = { id: string; station: string; country: string; height: number; high: number }

const places = [
  ['Mestia', 'Georgia', 1500], ['Gudauri', 'Georgia', 2196], ['Zermatt', 'Switzerland', 1608], ['Cusco', 'Peru', 3399], ['Leh', 'India', 3500], ['Bergen', 'Norway', 12],
  ['Oaxaca', 'Mexico', 1555], ['Nairobi', 'Kenya', 1795], ['Kyoto', 'Japan', 50], ['Lisbon', 'Portugal', 45], ['Batumi', 'Georgia', 10], ['Reykjavík', 'Iceland', 25],
  ['Quito', 'Ecuador', 2850], ['Zakopane', 'Poland', 838], ['Lagos', 'Nigeria', 41], ['Tromsø', 'Norway', 10],
] as const
const stations: Station[] = places.map(([station, country, height], i) => ({ id: station, station, country, height, high: 31 - Math.round(height / 180) - (i % 4) * 2 }))

type Ask = { sort: GlassDataTableSort[]; filter: string; page: number }
const SIZE = 5

/** What a server does: it looks, sorts and cuts, and takes a while. */
const ask = ({ sort: [by], filter, page }: Ask) =>
  new Promise<{ rows: Station[]; total: number }>((answer) => {
    const found = stations.filter(({ station, country }) => `${station} ${country}`.toLowerCase().includes(filter.trim().toLowerCase()))
    if (by) found.sort((a, b) => (a[by.id as keyof Station] < b[by.id as keyof Station] ? -1 : 1) * (by.desc ? -1 : 1))
    setTimeout(() => answer({ rows: found.slice((page - 1) * SIZE, page * SIZE), total: found.length }), 900)
  })

const columns: GlassDataTableColumn<Station>[] = [
  { accessor: 'station', header: 'Station', sortable: true, cell: ({ station }) => <span className="font-medium">{station}</span> },
  { accessor: 'country', header: 'Country', sortable: true },
  { accessor: 'height', header: 'Height', sortable: true, align: 'end', cell: ({ height }) => `${height} m` },
  { accessor: 'high', header: 'High', sortable: true, align: 'end', cell: ({ high }) => `${high} °C` },
]

// With `manual` the table asks and your server answers: here after nearly a second. Skeletons stand in
// for the first rows; later the rows that are there step back until the new ones have come. On a
// phone every row is a card (`stack`), and the line over them sorts.
export default function Demo() {
  const [query, setQuery] = useState<Ask>({ sort: [], filter: '', page: 1 })
  const [answer, setAnswer] = useState<{ to: Ask; rows: Station[]; total: number } | null>(null)
  useEffect(() => {
    let late = false
    ask(query).then((result) => late || setAnswer({ to: query, ...result }))
    return () => {
      late = true
    }
  }, [query])
  return (
    <div className="flex min-h-[23rem] w-full max-w-2xl items-start">
      <GlassDataTable
        aria-label="Weather stations"
        columns={columns}
        data={answer?.rows ?? []}
        total={answer?.total}
        loading={answer?.to !== query}
        manual
        filterable
        stack
        pageSize={SIZE}
        sort={query.sort}
        onSortChange={(sort) => setQuery((before) => ({ ...before, sort }))}
        filter={query.filter}
        onFilterChange={(filter) => setQuery((before) => ({ ...before, filter }))}
        page={query.page}
        onPageChange={(page) => setQuery((before) => ({ ...before, page }))}
      />
    </div>
  )
}
```

With `manual` nothing is sorted, filtered or cut here. Ask your server from `onSortChange`, `onFilterChange` and `onPageChange`, and give the table one page of rows, the `total` and `loading`. A new order or a new filter asks for page 1 by itself.

### A hundred rows

```tsx
'use client'

import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

type Bean = { id: string; lot: string; farm: string; country: string; height: number; picked: string; bags: number; score: number; price: number }

const farms = ['La Palma', 'Gedeb', 'Finca Luna', 'Kiambu Hill', 'Santa Rosa', 'Aricha', 'Monte Verde']
const countries = ['Colombia', 'Ethiopia', 'Guatemala', 'Kenya', 'Peru', 'Rwanda']
const months = ['Jan', 'Feb', 'Mar', 'Oct', 'Nov', 'Dec']
const beans: Bean[] = Array.from({ length: 100 }, (_, i) => ({
  id: String(i),
  lot: `Lot ${200 + ((i * 37) % 100)}`,
  farm: farms[(i * 3) % farms.length],
  country: countries[(i * 5) % countries.length],
  height: 1100 + ((i * 71) % 1000),
  picked: months[(i * 7) % months.length],
  bags: 4 + ((i * 13) % 60),
  score: 80 + ((i * 11) % 100) / 10,
  price: 4 + ((i * 17) % 90) / 10,
}))

const columns: GlassDataTableColumn<Bean>[] = [
  { accessor: 'lot', header: 'Lot', sortable: true, cell: ({ lot }) => <span className="font-medium">{lot}</span> },
  { accessor: 'farm', header: 'Farm', sortable: true, hideable: true },
  { accessor: 'country', header: 'Country', sortable: true, hideable: true },
  { accessor: 'height', header: 'Height', sortable: true, hideable: true, align: 'end', cell: ({ height }) => `${height} m` },
  { accessor: 'picked', header: 'Picked', sortable: (a, b) => months.indexOf(a.picked) - months.indexOf(b.picked), hideable: true },
  { accessor: 'bags', header: 'Bags', sortable: true, hideable: true, align: 'end' },
  { accessor: 'score', header: 'Score', sortable: true, hideable: true, align: 'end', cell: ({ score }) => score.toFixed(1) },
  { accessor: 'price', header: 'Price', sortable: true, align: 'end', cell: ({ price }) => `$${price.toFixed(2)}` },
]

// A hundred rows in a box of its own height (`max-h-*`): the header and the first column stay while the
// rest goes by under them. The months sort by the harvest, not by the alphabet: `sortable` takes an
// order of your own.
export default function Demo() {
  return (
    <GlassDataTable
      aria-label="Coffee lots"
      columns={columns}
      data={beans}
      stickyHeader
      stickyColumn
      density="compact"
      filterable
      selectable
      selectionActions={(_, clear) => <GlassButtonGroupItem onClick={clear}>Order samples</GlassButtonGroupItem>}
      className="max-h-[28rem] max-w-2xl"
    />
  )
}
```

The whole has a height here, and the rows scroll in it under the header and beside the first column. No row holds any glass: the checkboxes are plain copies of Checkbox, and only the rows in sight are moved when the order changes. For thousands of rows give a `pageSize`: every row of a page is in the document.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `GlassDataTableColumn<Row>[]` | — | The columns, in order (below). Keep the array the same between renders, outside the component or in `useMemo`. |
| `data` | `Row[]` | — | The rows. |
| `rowId` | `(row, index) => string` | `row.id` | What tells a row from the others for good. Without an `id`, its place in `data`. |
| `sort / defaultSort / onSortChange` | `{ id: string; desc: boolean }[]` | — | What the rows are sorted by, the first thing first. |
| `filterable` | `boolean` | `false` | A field over the table: only rows that have every word in it, in a column that shows, stay. It looks at the values, not at what `cell` makes of them. |
| `filter / defaultFilter / onFilterChange` | `string` | — | What is written in it. |
| `selectable` | `boolean` | `false` | A checkbox before each row and one in the header. Shift takes every row from the last one pressed. |
| `selected / defaultSelected / onSelectedChange` | `string[]` | — | The ids of the chosen rows. |
| `selectionActions` | `(ids, clear) => ReactNode` | — | What can be done with them: `GlassButtonGroupItem`s, in the bar. On a phone give them an icon with `reveal`. |
| `pageSize` | `number` | — | How many rows a page holds. Without it they are all on one. |
| `page / defaultPage / onPageChange` | `number` | `1` | The page that shows. A new order or filter of the table goes back to 1; rows you filter yourself do not. |
| `hiddenColumns / defaultHiddenColumns / onHiddenColumnsChange` | `string[]` | — | The ids of the columns that are hidden. |
| `detail` | `(row) => ReactNode` | — | What a row opens on, under it. It gives every row a button. |
| `resizable` | `boolean` | `false` | The columns can be made wider and narrower by their edge. |
| `onColumnResize` | `(id, width) => void` | — | Runs when one has been, with its new width in px. |
| `loading` | `boolean` | `false` | The rows are on their way: skeletons where there are none yet; those that are there step back. |
| `empty` | `ReactNode` | — | Shown when there are no rows at all: a `GlassEmptyState` of `size="sm"`. |
| `manual` | `boolean` | `false` | The rows come sorted, filtered and cut to one page already, by your server. |
| `total` | `number` | — | With `manual`: how many rows there are on all pages. |
| `toolbar` | `ReactNode` | — | Controls of your own, between the filter and the column menu. Where they leave the filter less than 160 px, it has a line of its own. |
| `labels` | `Partial<GlassDataTableLabels>` | — | The table's own words in your language: `filter`, `clearFilter`, `columns`, `selectAll`, `select`, `selected`, `clearSelection`, `detail`, `resize`, `loading`, `empty`, `noMatch`, `summary`, `pages`, `page`, `pageOf`, `previous`, `next`. |
| `locale` | `string` | — | The language whose alphabet sorts text. By default the page's. |
| `className` | `string` | — | On the whole: its width and its height (`max-h-120`), in which the rows scroll. |
| `…` | `GlassTable` | — | `density`, `stickyHeader`, `stickyColumn`, `stack` (the header then stays as a line that sorts), `variant`, and the native props of the `<table>`, such as `aria-label`. |
| `column accessor` | `keyof Row \| (row) => unknown` | — | What its cells hold. Sorting and the filter go by it. |
| `column header` | `string` | — | Its name, over the column, in the menu and beside the value in a card. |
| `column cell` | `(row) => ReactNode` | — | How a cell shows it. By default the value as text, a `Date` as its day in UTC. |
| `column sortable` | `boolean \| (a, b) => number` | `false` | The rows can be sorted by it, by the value or in an order of your own. |
| `column align` | `'start' \| 'center' \| 'end'` | `'start'` | `end` is for figures: they stand digit under digit. |
| `column width` | `number` | — | How wide it is at first, in px. |
| `column hideable` | `boolean` | `false` | It can be hidden in the column menu, which is there as soon as one column can. |
| `column id` | `string` | — | What `sort` and `hiddenColumns` call it. By default the accessor's name, or the header. |

## Accessibility

- A real table. A column's name is a button, and `aria-sort` says which one the rows are sorted by; with Shift, Enter and Space add a column too.
- Every checkbox and every button that opens a row is named after its row, by what the first cell says.
- A screen reader hears how many rows are chosen and how many the filter leaves. When the bar goes, the focus that was in it goes to the checkbox in the header.
- A column's edge is a separator: the arrow keys move it by 10 px, with Shift by 50, and Escape puts back one that is being pulled.
- With reduced motion rows change places at once and the bar only fades; without WebGL2 the glass parts are plain frosted ones.

Source: https://liquidglasskit.vercel.app/docs/data-table
