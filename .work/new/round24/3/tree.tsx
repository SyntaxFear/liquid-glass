import { useMemo, useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
const w = globalThis as any
const say = (x: any) => (w.told ??= []).push(x)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type P = { id: string; name: string; spent: number; children?: P[] }
const D: P[] = [{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }, { id: 'taxis', name: 'Taxis', spent: 96 }, { id: 'flights', name: 'Flights', spent: 700, children: [{ id: 'out', name: 'Out', spent: 350 }, { id: 'back', name: 'Back', spent: 350 }] }] }, { id: 'stay', name: 'Stay', spent: 900, children: [{ id: 'lisbon', name: 'Four nights in Lisbon', spent: 900 }] }, { id: 'gifts', name: 'Gifts', spent: 45 }]
const C: GlassTreeTableColumn<P>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent', align: 'end', width: 90 }]
// both kept on a server that takes 200 ms
export function Server() {
  const [s, setS] = useState<string[]>([]); const [e, setE] = useState<string[]>(['travel'])
  return <GlassTreeTable aria-label="Budget" columns={C} data={D} selectable selected={s} onSelectedChange={async (x) => { say(x); await wait(200); setS(x) }} expanded={e} onExpandedChange={async (x) => { await wait(200); setE(x) }} />
}
// filter, delete by a menu in the row, in a card of a grid
const without = (r: P[], id: string): P[] => r.filter((x) => x.id !== id).map((x) => (x.children ? { ...x, children: without(x.children, id) } : x))
const find = (r: P[], q: string): P[] => r.flatMap((x) => { const c = x.children && find(x.children, q); return c?.length || x.name.toLowerCase().includes(q) ? [{ ...x, children: c?.length ? c : x.children }] : [] })
export function Manage() {
  const [d, set] = useState(D); const [q, setQ] = useState(''); const [e, setE] = useState<string[]>(['travel', 'flights'])
  const cols = useMemo<GlassTreeTableColumn<P>[]>(() => [...C, { id: 'more', header: '', width: 60, cell: (r) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm" variant="bare" aria-label={`More for ${r.name}`}>…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => set((d) => without(d, r.id))}>Delete</GlassMenuItem><GlassMenuItem onSelect={() => set((d) => [...d, { id: r.id + '2', name: r.name + ' again', spent: 1 }])}>Copy</GlassMenuItem></GlassMenuContent></GlassMenu> }], [])
  return <div className="flex w-full max-w-md flex-col gap-3"><GlassInput id="q" aria-label="Find" value={q} onChange={(e: any) => setQ(e.target.value)} /><GlassTreeTable aria-label="Budget" columns={cols} data={useMemo(() => find(d, q.toLowerCase()), [d, q])} expanded={e} onExpandedChange={setE} stickyHeader className="max-h-80" /></div>
}
export function InSheet() {
  const [s, setS] = useState<string[]>([])
  return <GlassSheet><GlassSheetTrigger>Choose files</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle><GlassTreeTable variant="bare" aria-label="Files" columns={C} data={D.map((x) => (x.children ? { ...x, children: [] } : x))} selectable selected={s} onSelectedChange={setS} loadChildren={async ({ id }) => { await wait(500); return D.find((x) => x.id === id)!.children }} className="max-h-72" /><GlassButton id="n">{s.join() || 'none'}</GlassButton></GlassSheetContent></GlassSheet>
}
