import { useState } from 'react'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
const q = new URLSearchParams(location.search)
const all = Array.from({ length: 8 }, (_, i) => ({ value: 'v' + i, label: 'Row ' + i + (i === 3 ? ' which is the widest one of them all' : ''), column: i < 5 ? 'a' : 'b' }))
export default function S() {
  const [rows, set] = useState(all)
  const [v, setV] = useState<any>('v1')
  ;(window as any).rows = set
  ;(window as any).val = setV
  const k = q.get('k')
  return (
    <div className={q.get('around') ?? 'p-6'}>
      {k === 'kanban' ? <GlassKanban aria-label="K" columns={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} cards={rows} onCardsChange={set as any} className="h-[30rem]" />
      : k === 'listbox' ? <GlassListbox aria-label="L" options={rows} value={v} onValueChange={setV} className="w-64" />
      : k === 'tree' ? <GlassTreeView aria-label="Tr" items={rows.map((r) => ({ value: r.value, label: r.label }))} value={v} onValueChange={setV} className="w-64" />
      : <GlassSortableList aria-label="S" items={rows} onItemsChange={set as any} className={q.get('g') ?? 'max-w-80'} />}
      <p id="after">After</p>
    </div>
  )
}
