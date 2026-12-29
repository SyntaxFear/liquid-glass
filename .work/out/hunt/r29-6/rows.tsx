import { useMemo, useState } from 'react'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { PARTS, part } from './frames'
const w = (typeof window === 'undefined' ? {} : window) as any
w.order ??= []; w.outer = 0
const T = [{ id: 'a', name: 'Harbour' }, { id: 'b', name: 'Garden' }, { id: 'c', name: 'Attic' }]
export const Data = () => {
  const [rows, setRows] = useState(T)
  w.setRows = setRows
  const columns = useMemo(() => [{ header: 'Name', accessor: 'name', sortable: true }, { header: 'Part', id: 'part', cell: (r: any) => <div data-part={r.id === 'b' ? '' : undefined} className="w-64 py-1">{PARTS[part()]({ 'aria-label': r.name })}</div> }] as any, [])
  return <main className="p-4"><GlassDataTable aria-label="Rows" columns={columns} data={rows} filterable selectable /><GlassInput aria-label="After" className="mt-4" /></main>
}
export const Sort = () => {
  const [items, set] = useState(T)
  w.items = items.map((i) => i.id).join('')
  return <main className="max-w-lg p-4"><GlassSortableList aria-label="Rows" items={items as any} onItemsChange={set as any} handle={(new URLSearchParams(location.search).get('d')!.split('/')[3] === 'whole' ? false : 'end') as any} renderItem={(r: any) => <div data-part={r.id === 'b' ? '' : undefined} className="min-w-0 flex-1 p-2">{r.name}{PARTS[part()]({ 'aria-label': r.name })}</div>} /><GlassInput aria-label="After" className="mt-4" /></main>
}
export const Pressed = () => <main className="p-4"><div onClick={() => void w.outer++}><GlassCard className="max-w-md p-4"><div data-part="">{PARTS[part()]({ 'aria-label': 'Part' })}</div></GlassCard></div><GlassInput aria-label="After" className="mt-4" /></main>
