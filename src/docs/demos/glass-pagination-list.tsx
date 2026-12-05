import { useState } from 'react'

import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const names = ['Amara Obi', 'Mateo Ruiz', 'Yuki Tanaka', 'Tamar Beridze', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale']
const SIZE = 4
const TOTAL = 118

const order = (i: number) => ({ id: 4118 - i, name: names[(i * 5) % names.length], total: 24 + ((i * 37) % 180) })

// Under a list: give it how many things there are and how many a page holds. The numbers are links
// (`getHref`), so a page can be opened in a new tab; here a press is kept on this one.
export default function Demo() {
  const [page, setPage] = useState(12)
  const from = (page - 1) * SIZE
  const orders = Array.from({ length: Math.min(SIZE, TOTAL - from) }, (_, i) => order(from + i))
  return (
    <div className="flex w-full max-w-lg flex-col gap-5">
      <GlassPanel>
        <ul className="h-[177px] text-sm">
          {orders.map(({ id, name, total }) => (
            <li key={id} className="flex h-11 items-center gap-4 border-b border-current/15 px-4 last:border-0">
              <span className="w-12 tabular-nums opacity-70">{id}</span>
              <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
              <span className="tabular-nums">${total}.00</span>
            </li>
          ))}
        </ul>
      </GlassPanel>
      <GlassPagination
        total={TOTAL}
        pageSize={SIZE}
        page={page}
        getHref={(to) => `?orders=${to}`}
        onPageChange={(to, { event }) => {
          event?.preventDefault()
          setPage(to)
        }}
        aria-label="Orders"
      />
    </div>
  )
}
