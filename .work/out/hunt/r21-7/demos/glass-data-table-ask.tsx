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
