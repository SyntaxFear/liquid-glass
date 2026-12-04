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
              <span className={`text-[13px] tabular-nums ${late ? 'font-medium text-red-700 dark:text-red-400' : 'text-neutral-600 dark:text-neutral-400'}`}>{due}</span>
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
