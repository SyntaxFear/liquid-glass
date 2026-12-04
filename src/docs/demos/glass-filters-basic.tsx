import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Coins01Icon, Flag01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { useMemo, useState } from 'react'

import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField, type GlassFilterMatch } from '@/components/liquid-glass/glass-filters'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const orders: Order[] = Array.from({ length: 34 }, (_, i) => ({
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
  { accessor: 'placed', header: 'Placed', sortable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer', icon: <HugeiconsIcon icon={UserIcon} /> },
  {
    id: 'status',
    label: 'Status',
    icon: <HugeiconsIcon icon={Flag01Icon} />,
    type: 'options',
    options: [
      { value: 'Paid', label: 'Paid' },
      { value: 'Due', label: 'Due' },
      { value: 'Late', label: 'Late' },
    ],
  },
  { id: 'placed', label: 'Placed', icon: <HugeiconsIcon icon={Calendar03Icon} />, type: 'date' },
  { id: 'total', label: 'Total', icon: <HugeiconsIcon icon={Coins01Icon} />, type: 'number', format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
]

// Press “is” or “Due, Late” in the chip to change it, or add another condition with + Filter: the rows
// follow as you write. The “and” between two of them turns to “or”. The rows are filtered here, with
// `applyFilters`, and handed to a Data Table.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'status', operator: 'is', value: ['Due', 'Late'] }])
  const [match, setMatch] = useState<GlassFilterMatch>('all')
  const shown = useMemo(() => applyFilters(orders, filters, fields, match), [filters, match])
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl flex-col gap-4">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} match={match} onMatchChange={setMatch} results={shown.length} total={orders.length} />
      <GlassDataTable aria-label="Orders" columns={columns} data={shown} pageSize={7} defaultSort={[{ id: 'placed', desc: true }]} empty={<GlassEmptyState size="sm" title="No order is like that" />} />
    </div>
  )
}
