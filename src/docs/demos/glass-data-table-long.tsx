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
