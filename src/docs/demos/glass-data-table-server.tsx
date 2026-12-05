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
