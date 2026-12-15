// @ts-nocheck
import { useEffect, useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const mk = (n) => Array.from({ length: n }, (_, i) => ({ value: 'r' + i, id: 'r' + i, label: 'Row ' + i, name: 'Name ' + i }))
// deleting asks first
export const asks = () => { const [rows, set] = useState(mk(4)); const [ask, setAsk] = useState(null); return <div className="w-96"><GlassItemGroup>{rows.map((r) => <GlassItem key={r.value} title={r.label} swipeActions={[{ label: 'Delete', tone: 'red', onSelect: () => setAsk(r.value) }]} />)}</GlassItemGroup><p data-under>under</p><GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose onClick={() => set((o) => o.filter((x) => x.value !== ask))}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div> }
// everything on glass, removed and restored
export const glass = () => { const [rows, set] = useState(mk(6)); useEffect(() => { Object.assign(window, { del: (i) => set((o) => o.filter((_, k) => k !== i)), many: (n) => set(mk(n)) }) }, []); return <div className="grid w-full grid-cols-2 items-start gap-6"><div><GlassSortableList aria-label="s" items={rows} onItemsChange={set} empty="None" /><p className="mt-3"><GlassButton>Under</GlassButton></p></div><div><GlassItemGroup>{rows.map((r) => <GlassItem key={r.value} title={r.label} swipeActions={[{ label: 'Archive', removes: true, onSelect: () => set((o) => o.filter((x) => x.value !== r.value)) }]} />)}</GlassItemGroup><p className="mt-3"><GlassButton>Under</GlassButton></p></div><div><GlassDataTable aria-label="t" columns={[{ accessor: 'name', header: 'Name' }]} data={rows} /></div></div> }
