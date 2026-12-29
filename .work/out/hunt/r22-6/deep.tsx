import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassFooter, GlassFooterEnd, GlassFooterLink } from '@/components/liquid-glass/glass-footer'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
const w = window as any; w.said = []
const P = ({ n = 30 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="my-4">Line {i} of the walk from Mestia to Ushguli, over two passes and through four villages.</p>)}</>
export const Area = () => (
  <div className="relative mx-auto max-w-xl">
    <GlassScrollArea className="h-96"><div className="px-4"><GlassPageHeader title="Svaneti" actions={<GlassSoftButton size="lg">Share</GlassSoftButton>} /><P /></div></GlassScrollArea>
    <GlassScrollProgress className="absolute" />
  </div>
)
export const Dial = () => (
  <GlassDialog><GlassDialogTrigger>Terms</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Terms</GlassDialogTitle>
    <div className="relative"><div className="h-60 overflow-y-auto"><article><P /></article></div><GlassScrollProgress className="absolute" /></div><GlassDialogClose>Agree</GlassDialogClose></GlassDialogContent></GlassDialog>
)
const items = Array.from({ length: 500 }, (_, i) => `Row ${i}`)
/** A page as tall as the window, whose list has the rest of it. */
export const Fill = () => (
  <div className="flex h-[720px] flex-col gap-3 p-4"><GlassInput aria-label="Find" /><GlassVirtualList aria-label="Rows" items={items} className="min-h-0 flex-1">{(x) => <GlassItem title={x} />}</GlassVirtualList><b>foot</b></div>
)
export const Short = () => (
  <div className="flex min-h-dvh flex-col"><main className="p-4">short</main><GlassFooter className="mt-auto"><GlassFooterEnd>© 2026 Wayfare <GlassFooterLink href="#t">Terms</GlassFooterLink></GlassFooterEnd></GlassFooter></div>
)
const o = ['Name', 'City', 'Total', 'Date', 'Phone'].map((l) => ({ value: l, label: l }))
export const Move = () => { const [v, set] = useState<string[]>([]); return <GlassDialog><GlassDialogTrigger>Columns</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Columns</GlassDialogTitle><GlassTransferList aria-label="Columns" options={o} value={v} onValueChange={set} className="h-96" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog> }
/** A tree one searches in. */
const data = [{ id: 'a', name: 'Alpha', n: 1, children: [{ id: 'a1', name: 'Apple', n: 1 }, { id: 'a2', name: 'Plum', n: 2 }] }, { id: 'b', name: 'Beta', n: 3, children: [{ id: 'b1', name: 'Pear', n: 4 }] }]
const cols = [{ accessor: 'name' as const, header: 'Name' }, { accessor: 'n' as const, header: 'Amount', align: 'end' as const, cell: (r: any) => <GlassInput size="sm" aria-label={'n ' + r.name} defaultValue={String(r.n)} className="w-20" /> }]
export const Search = () => {
  const [q, set] = useState(''); const [open, setOpen] = useState<string[]>([])
  const found = data.map((d) => ({ ...d, children: d.children.filter((c) => c.name.toLowerCase().includes(q)) })).filter((d) => !q || d.children.length)
  return <div className="p-4"><GlassInput aria-label="Find" value={q} onValueChange={(v: any) => set(v ?? '')} /><GlassTreeTable aria-label="Tree" columns={cols} data={found} expanded={q ? found.map((d) => d.id) : open} onExpandedChange={setOpen} /></div>
}
