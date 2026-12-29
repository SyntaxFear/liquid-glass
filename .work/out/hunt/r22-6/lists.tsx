import { useEffect, useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassItem, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const w = window as any; w.said = []
const say = (s: string) => void w.said.push(s)
type O = { id: number; name: string; n: number }
const make = (n: number): O[] => Array.from({ length: n }, (_, i) => ({ id: i, name: `Order ${i + 1}`, n: (i * 7919) % 1000 }))
/** Search, sort, choose, delete, add: what a list of orders does. */
export const Orders = () => {
  const [all, setAll] = useState(() => make(5000)); const [q, setQ] = useState(''); const [by, setBy] = useState(false); const [sel, setSel] = useState<number | null>(null)
  const [list] = useState(createVirtualListController)
  const items = useMemo(() => { const s = all.filter((o) => o.name.includes(q)); return by ? [...s].sort((a, b) => a.n - b.n) : s }, [all, q, by])
  return (
    <div className="p-6">
      <GlassInput aria-label="Search" value={q} onValueChange={(v: any) => setQ(v ?? '')} />
      <GlassButton onClick={() => setBy((x) => !x)}>Sort</GlassButton><GlassButton onClick={() => list.scrollTo(4999, { align: 'center' })}>End</GlassButton>
      <GlassButton onClick={() => { setAll((a) => [...a, { id: 9e6 + a.length, name: 'Brand new', n: 0 }]); list.scrollTo(items.length) }}>Add</GlassButton><i>{items.length}</i>
      <GlassVirtualList aria-label="Orders" controller={list} items={items} itemKey={(o) => o.id} className="h-96 w-full max-w-xl">
        {(o) => <GlassItem title={o.name} meta={`#${o.n}`} selected={sel === o.id} onClick={() => { say('open ' + o.name); setSel(o.id) }} actions={<GlassSoftButton size="sm" onClick={() => { say('del ' + o.name); setAll((a) => a.filter((x) => x.id !== o.id)) }}>Delete</GlassSoftButton>} />}
      </GlassVirtualList>
    </div>
  )
}
/** With Item's own menu and swipe. */
export const Own = () => {
  const [all, setAll] = useState(() => make(300))
  return <div className="p-4"><GlassVirtualList aria-label="Mail" items={all} itemKey={(o) => o.id} className="h-96">{(o) => <GlassItem title={o.name} swipeActions={[{ label: 'Delete', icon: <b>x</b>, tone: 'red', removes: true, onSelect: () => { say('gone ' + o.name); setAll((a) => a.filter((x) => x.id !== o.id)) } }, { label: 'Pin', icon: <b>p</b>, onSelect: () => say('pin') }]} />}</GlassVirtualList></div>
}
/** Loads by pages; the search begins anew. */
export const Pages = () => {
  const [q, setQ] = useState(''); const [items, set] = useState<string[]>([]); const [page, setPage] = useState(0)
  const more = async () => { say('ask ' + q + page); await new Promise((y) => setTimeout(y, 250)); set((x) => [...x, ...Array.from({ length: 30 }, (_, i) => `${q || 'all'} ${page * 30 + i}`)]); setPage((p) => p + 1) }
  return <div className="p-4"><GlassButton onClick={() => { setQ('b'); set([]); setPage(0) }}>B</GlassButton><i>{items.length}</i><GlassVirtualList aria-label="Pages" items={items} itemKey={(x) => x} onReachEnd={page < 4 ? more : undefined} className="h-72">{(x) => <GlassItem title={x} />}</GlassVirtualList></div>
}
type F = { id: string; name: string; size: number; children?: F[] }
const cols: GlassTreeTableColumn<F>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'size', header: 'Size', align: 'end', width: 90 }, { header: ' ', id: 'more', cell: (f) => <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm" iconOnly variant="bare" aria-label={`More ${f.name}`}>…</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => w.del(f.id)}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu> }]
const start: F[] = [{ id: 'a', name: 'Alpha', size: 3, children: [{ id: 'a1', name: 'Apple', size: 1 }, { id: 'a2', name: 'Avocado', size: 2, children: [{ id: 'a21', name: 'Seed', size: 1 }] }] }, { id: 'b', name: 'Beta', size: 5, children: [] }, { id: 'c', name: 'Gamma', size: 9 }]
const without = (all: F[], id: string): F[] => all.filter((f) => f.id !== id).map((f) => (f.children ? { ...f, children: without(f.children, id) } : f))
export const Tree = () => {
  const [data, set] = useState(start); const [sel, setSel] = useState<string[]>([]); w.del = (id: string) => { say('del ' + id); set((d) => without(d, id)) }
  w.fresh = () => set((d) => JSON.parse(JSON.stringify(d)))
  return <div className="p-4"><i>{sel.join()}</i><GlassTreeTable aria-label="Files" columns={cols} data={data} selectable selected={sel} onSelectedChange={(s) => { say('sel ' + s); setSel(s) }} defaultExpanded={['a']} loadChildren={async (f) => { say('load ' + f.id); await new Promise((y) => setTimeout(y, 200)); return [{ id: f.id + '1', name: 'Fetched', size: 1 }] }} stickyHeader className="max-h-80" /></div>
}
const opts = ['Name', 'City', 'Total', 'Date', 'Phone', 'Mail', 'Notes'].map((l) => ({ value: l.toLowerCase(), label: l }))
export const Transfer = () => {
  const [o, setO] = useState<typeof opts>([]); const [v, setV] = useState<string[]>(['total'])
  useEffect(() => { const t = setTimeout(() => setO(opts), 300); return () => clearTimeout(t) }, [])
  return <form onSubmit={(e) => { e.preventDefault(); say('sent ' + new FormData(e.currentTarget).getAll('cols')) }} className="p-4"><GlassTransferList aria-label="Columns" name="cols" filterable options={o} value={v} onValueChange={(x) => { say('v ' + x); setV(x) }} /><GlassButton type="submit">Send</GlassButton><button type="reset">Reset</button></form>
}
export const InForm = () => <GlassForm className="p-4" onSubmit={(d: any) => { say('form ' + JSON.stringify(d instanceof FormData ? [...d] : d)) }}><GlassField name="team"><GlassFieldLabel>Team</GlassFieldLabel><GlassTransferList options={opts} required /><GlassFieldError /></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>
