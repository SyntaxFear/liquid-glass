<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTable

> Figures in rows and columns, on one pane of glass. A header that stays is frosted while the rows go by under it.

```tsx
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableFooter, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const bookings = [
  { guest: 'Ana Beridze', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Mateo Silva', trip: 'Tbilisi to Batumi', nights: 7, total: 1480, tone: 'green', status: 'Paid' },
  { guest: 'Yuki Tanaka', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'orange', status: 'Due' },
  { guest: 'Kwame Mensah', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'green', status: 'Paid' },
  { guest: 'Ingrid Dahl', trip: 'Ski in Gudauri', nights: 6, total: 1965, tone: 'red', status: 'Late' },
  { guest: 'Farah Aziz', trip: 'Tbilisi weekend', nights: 2, total: 310, tone: 'green', status: 'Paid' },
  { guest: 'Leilani Kahale', trip: 'Black Sea coast', nights: 4, total: 725, tone: 'orange', status: 'Due' },
  { guest: 'Tomasz Nowak', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Chidi Okafor', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'green', status: 'Paid' },
  { guest: 'Lucía Ortega', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'orange', status: 'Due' },
] as const

// Scroll the rows: they go by under the header, which is frosted glass from the moment something is
// under it. Figures stand at the end of their column, digit under digit. The box has a height
// (`max-h-88`); without one the table is as long as its rows.
export default function Demo() {
  return (
    <GlassTable stickyHeader className="max-h-88 max-w-2xl" aria-label="Bookings">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Guest</GlassTableHead>
          <GlassTableHead>Trip</GlassTableHead>
          <GlassTableHead>Status</GlassTableHead>
          <GlassTableHead numeric>Nights</GlassTableHead>
          <GlassTableHead numeric>Total</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {bookings.map(({ guest, trip, nights, total, tone, status }) => (
          <GlassTableRow key={guest}>
            <GlassTableCell className="font-medium">{guest}</GlassTableCell>
            <GlassTableCell>{trip}</GlassTableCell>
            <GlassTableCell>
              <GlassChip size="sm" tone={tone} dot>
                {status}
              </GlassChip>
            </GlassTableCell>
            <GlassTableCell numeric>{nights}</GlassTableCell>
            <GlassTableCell numeric>${total.toLocaleString('en')}</GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
      <GlassTableFooter>
        <GlassTableRow>
          <GlassTableCell colSpan={3}>10 bookings</GlassTableCell>
          <GlassTableCell numeric>{bookings.reduce((sum, { nights }) => sum + nights, 0)}</GlassTableCell>
          <GlassTableCell numeric>${bookings.reduce((sum, { total }) => sum + total, 0).toLocaleString('en')}</GlassTableCell>
        </GlassTableRow>
      </GlassTableFooter>
    </GlassTable>
  )
}
```

**Use it for**

- Things of one kind with the same facts about each: bookings, prices, results.
- Figures that are compared down a column.

**Not for**

- Rows to sort, filter, choose or page through: use Data Table, which is made of these parts.
- The facts about one thing: use Description List.
- Laying out a page: a table says to a screen reader that it is one.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/table.json
```

The code on this page also uses Chip:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/chip.json
```

## Usage

```tsx
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

<GlassTable stickyHeader className="max-h-96">
  <GlassTableCaption>Paid in December</GlassTableCaption>
  <GlassTableHeader>
    <GlassTableRow>
      <GlassTableHead>Guest</GlassTableHead>
      <GlassTableHead numeric>Total</GlassTableHead>
    </GlassTableRow>
  </GlassTableHeader>
  <GlassTableBody>
    {bookings.map((b) => (
      <GlassTableRow key={b.id} selected={b.id === current}>
        <GlassTableCell>{b.guest}</GlassTableCell>
        <GlassTableCell numeric>{b.total}</GlassTableCell>
      </GlassTableRow>
    ))}
  </GlassTableBody>
</GlassTable>
```

The parts are the table's own elements (`table`, `thead`, `tr`, `td`), and every native prop goes to them. `numeric` puts figures at the end of their column in digits of one width, so they line up. A row is 44 px, or as tall as what is in it; a control of 32 px fits. Text stays on one line; let it wrap with `whitespace-normal` on the cell.

The header stays inside the table's own box, so `stickyHeader` needs a height there (`max-h-96`). At rest it is plain; once rows are under it, it is frosted. The frost is CSS, one pane for the whole row, and the engine draws only the panel: one canvas, however many rows.

## Examples

### More columns than room

```tsx
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const cities = [
  { city: 'Tbilisi', highs: [7, 9, 14, 19, 24, 29, 32, 32, 27, 21, 13, 9] },
  { city: 'Lisbon', highs: [15, 16, 18, 20, 22, 26, 28, 28, 27, 23, 18, 15] },
  { city: 'Reykjavík', highs: [3, 3, 4, 7, 10, 13, 15, 14, 11, 7, 4, 3] },
  { city: 'Kyoto', highs: [9, 10, 14, 20, 25, 28, 32, 34, 29, 23, 17, 12] },
  { city: 'Nairobi', highs: [26, 27, 27, 25, 24, 23, 22, 23, 26, 26, 24, 25] },
  { city: 'Oaxaca', highs: [27, 29, 31, 33, 32, 29, 28, 28, 27, 27, 27, 26] },
]

// More columns than there is room for: scroll sideways. The table fades out where there is more, and
// the first column (`stickyColumn`) stays, with a hairline at its edge once the others are under it.
// The keyboard reaches the box too: Tab to it, then the arrow keys.
export default function Demo() {
  return (
    <GlassTable stickyColumn density="compact" className="max-w-xl">
      <GlassTableCaption>The usual high of the day, in °C</GlassTableCaption>
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>City</GlassTableHead>
          {months.map((month) => (
            <GlassTableHead key={month} numeric>
              {month}
            </GlassTableHead>
          ))}
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {cities.map(({ city, highs }) => (
          <GlassTableRow key={city}>
            <GlassTableHead scope="row">{city}</GlassTableHead>
            {highs.map((high, i) => (
              <GlassTableCell key={months[i]} numeric>
                {high}
              </GlassTableCell>
            ))}
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
```

A table wider than its place scrolls sideways and fades out where there is more. `stickyColumn` keeps the first column there; its hairline comes only once something is under it. Where that column takes more than two thirds of the table's box, as on a phone, it goes along with the others, so that these can be read.

### Rows as cards

```tsx
'use client'

import { useState } from 'react'

import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const legs = [
  { leg: 'Tbilisi to Kutaisi', by: 'Train, 5 h 20', leaves: '09:00', price: '$9' },
  { leg: 'Kutaisi to Mestia', by: 'Minibus, 4 h 30', leaves: '15:15', price: '$18' },
  { leg: 'Mestia to Ushguli', by: 'Jeep, 2 h', leaves: '08:30', price: '$74' },
]

// In a place narrower than 520 px every row is a card on the one pane, and each cell stands on a line beside the name
// of its column (`label`). Choose Page and it is a table again. It is the place that counts, not the
// window: a narrow panel on a wide screen does the same.
export default function Demo() {
  const [place, setPlace] = useState('phone')
  return (
    <div className="flex min-h-[35rem] w-full flex-col items-center gap-6">
      <GlassTabs
        aria-label="The place it stands in"
        value={place}
        onValueChange={setPlace}
        options={[
          { value: 'page', label: 'Page' },
          { value: 'phone', label: 'Phone' },
        ]}
      />
      <div className={place === 'page' ? 'w-full max-w-xl' : 'w-full max-w-80'}>
        <GlassTable stack aria-label="The way to Ushguli">
          <GlassTableHeader>
            <GlassTableRow>
              <GlassTableHead>Leg</GlassTableHead>
              <GlassTableHead>By</GlassTableHead>
              <GlassTableHead numeric>Leaves</GlassTableHead>
              <GlassTableHead numeric>Price</GlassTableHead>
            </GlassTableRow>
          </GlassTableHeader>
          <GlassTableBody>
            {legs.map(({ leg, by, leaves, price }) => (
              <GlassTableRow key={leg}>
                <GlassTableCell className="font-medium">{leg}</GlassTableCell>
                <GlassTableCell label="By">{by}</GlassTableCell>
                <GlassTableCell label="Leaves" numeric>
                  {leaves}
                </GlassTableCell>
                <GlassTableCell label="Price" numeric>
                  {price}
                </GlassTableCell>
              </GlassTableRow>
            ))}
          </GlassTableBody>
        </GlassTable>
      </div>
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json
```

With `stack` every row is a card in a place narrower than 520 px: the first cell is its title, and the others stand on a line each beside their `label`. It goes by the width of the place, not of the window, and works before the script does.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `density` | `'compact' \| 'default' \| 'relaxed'` | `'default'` | Rows of 36, 44 or 52 px. In a `compact` table wider than its place the last one is 4 px taller, for the scroll bar. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | On a GlassPanel of its own, or with nothing under it and in the colour of the text around it, for a card or a panel of yours. Tell a `bare` table that scrolls the colour it lies on: `[--glass-table-ground:#f7f7f8]`. |
| `stickyHeader` | `boolean` | `false` | The header stays at the top of the table's box, frosted while rows are under it. Give the box a height. |
| `stickyColumn` | `boolean` | `false` | The first column stays at its side while the others go by under it, unless it takes more than two thirds of the table's box. |
| `stack` | `boolean` | `false` | In a place narrower than 520 px every row is a card, and the header is only read out. |
| `className` | `string` | — | On the table's box: its width (that of its place by default), its height, its corners (`rounded-*`). |
| `GlassTableRow selected` | `boolean` | — | It is chosen: a soft fill, and a screen reader says so. |
| `GlassTableHead numeric` | `boolean` | `false` | Over a column of figures: at its end, as they are. |
| `GlassTableHead scope` | `'col' \| 'row'` | `'col'` | `row` for the first cell of a row of the body, where it names the row. |
| `GlassTableCell numeric` | `boolean` | `false` | A figure: at the end of the column, its digits as wide as each other. |
| `GlassTableCell label` | `string` | — | The name of its column, shown beside it where `stack` has made the row a card. |
| `GlassTableCaption, Header, Body, Footer` | `native props` | — | `<caption>` (the table's name, over it; under it with `caption-bottom`), `<thead>`, `<tbody>` and `<tfoot>` (totals, a little heavier). |
| `…` | `table props` | — | Every other native prop goes to the `<table>`: `aria-label`, `id`, `ref`… |

## Accessibility

- It is a real table: a screen reader reads each cell with its column. As cards too: the roles are written out there.
- A table that scrolls is a stop for Tab and moves with the arrow keys. Give it a `GlassTableCaption` or an `aria-label`: it is the name of that place too.
- The wash of a chosen row is never the only sign: say it in a cell too, or with a checkbox, as Data Table does.
- Nothing in it moves but what you scroll. Without WebGL2 the panel is a plain frosted one.

Source: https://liquidglass.onemorethink.dev/docs/table
