import { useState } from 'react'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
const q = new URLSearchParams(location.search)
const N = +(q.get('n') ?? 24)
const all = Array.from({ length: N }, (_, i) => ({ id: 'r' + String(i).padStart(2, '0'), name: 'Name ' + ((i * 7) % 12), total: (i * 137) % 860 }))
export default function S() {
  const [rows, set] = useState(all)
  const [sort, setSort] = useState<any>([])
  ;(window as any).rows = set
  ;(window as any).sort = setSort
  return (
    <div className="p-6">
      <GlassDataTable aria-label="T" columns={[{ accessor: 'id', header: 'Id', sortable: true }, { accessor: 'name', header: 'Name' }, { accessor: 'total', header: 'Total', align: 'end' }] as any} data={rows} sort={sort} onSortChange={setSort} selectable filterable pageSize={q.get('page') ? +q.get('page')! : undefined} stickyColumn={!!q.get('sticky')} stack={!!q.get('stack')} detail={q.get('detail') ? ((r: any) => <p>More of {r.id}, which is a line or two</p>) as any : undefined} className={q.get("cls") ?? undefined} />
      <p id="after">After</p>
    </div>
  )
}
