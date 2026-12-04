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
