import { useState } from 'react'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const q = new URLSearchParams(location.search)
const all = Array.from({ length: 6 }, (_, i) => ({ id: 'v' + i, value: 'v' + i, label: 'Row ' + i, name: 'Name ' + i, total: i * 13 }))
const W = window as any
export default function S() {
  const [rows, set] = useState(all)
  const k = W.kind ?? q.get('k')
  W.rows = set; W.all = all
  const take = (id: string) => set((w) => w.filter((o) => o.id !== id))
  return (
    <div className="w-full p-2">
      <div className="mx-auto max-w-md" id="box">
      {k === 'sort' ? <GlassSortableList aria-label="S" items={rows} onItemsChange={set as any} />
      : k === 'listbox' ? <GlassListbox aria-label="L" options={rows.map((r) => ({ value: r.value, label: r.label }))} />
      : k === 'kanban' ? <GlassKanban aria-label="K" columns={[{ value: 'a', label: 'A' }]} cards={rows.map((r) => ({ ...r, column: 'a' }))} onCardsChange={() => {}} className="h-[30rem]" />
      : k === 'tree' ? <GlassTreeView aria-label="Tr" items={rows.map((r) => ({ value: r.value, label: r.label }))} />
      : k === 'table' ? <GlassDataTable aria-label="T" columns={[{ accessor: 'id', header: 'Id', sortable: true }, { accessor: 'name', header: 'Name' }] as any} data={rows} selectable />
      : k === 'item' ? <GlassItemGroup aria-label="I">{rows.map(({ id }) => <GlassItem key={id} title={'Item ' + id} description="A line about it" swipeActions={[{ label: 'Archive', icon: <b>A</b>, tone: 'blue', removes: true, onSelect: () => take(id) }, { label: 'Delete', icon: <b>D</b>, tone: 'red', onSelect: () => take(id) }] as any} />)}</GlassItemGroup>
      : k === 'att' ? <GlassAttachmentGroup aria-label="Files">{rows.map((n) => <GlassAttachment key={n.id} file={{ name: n.name + '.pdf', size: 12000 }} onRemove={() => take(n.id)} />)}</GlassAttachmentGroup>
      : <GlassChipGroup aria-label="Names">{rows.map((n) => <GlassChip key={n.id} onRemove={() => take(n.id)}>{n.name}</GlassChip>)}</GlassChipGroup>}
      </div>
      <div id="after" className="mt-4 flex items-center gap-4">
        <GlassButton>Glass under it</GlassButton>
        <GlassCard className="p-6">A card under it</GlassCard>
      </div>
      <div className="mt-4 h-40 bg-[repeating-linear-gradient(90deg,#f43,#f43_12px,#4af_12px,#4af_24px)]" />
    </div>
  )
}
