import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
type Row = { id: string; name: string; size: number; children?: Row[] }
const row = (id: string, children?: Row[]): Row => ({ id, name: `Row ${id}`, size: id.length * 100, children })
const TREE = [row('a', [row('a1', [row('a11'), row('a12')]), row('a2'), row('a3', [])]), row('b', [row('b1'), row('b2')]), row('c')]
const COLUMNS: GlassTreeTableColumn<Row>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'size', header: 'Size', align: 'end' },
]

export const Basic = () => <GlassTreeTable aria-label="Files" columns={COLUMNS} data={TREE} defaultExpanded={['a']} onExpandedChange={log('opened')} />
export const Many = () => {
  const [data] = useState(() => Array.from({ length: 40 }, (_, i) => row(`${i}`, Array.from({ length: 30 }, (_, k) => row(`${i}.${k}`)))))
  return <GlassTreeTable aria-label="Files" columns={COLUMNS} data={data} defaultExpanded={data.map((one) => one.id)} stickyHeader selectable className="max-h-96" />
}
export const Empty = () => (
  <>
    <GlassTreeTable aria-label="Files" columns={COLUMNS} data={[]} selectable />
    <GlassTreeTable aria-label="Own" columns={COLUMNS} data={[]} empty={<p id="own">No files</p>} />
  </>
)
export const Long = () => (
  <GlassTreeTable
    aria-label="Files"
    stickyColumn
    selectable
    defaultExpanded={['0', '0.0', '0.0.0', '0.0.0.0']}
    columns={[
      { accessor: 'name', header: 'Donaudampfschifffahrt' },
      { accessor: 'more', header: 'الحجم', cell: () => 'A line that goes on and on' },
    ]}
    data={[{ name: 'Donaudampfschifffahrtsgesellschaft', more: '', children: [{ name: 'مرحبا بكم', children: [{ name: 'Deep', children: [{ name: 'Deeper', children: [{ name: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch' }] }] }] }] } as any]}
  />
)
/** Data, what is open and what is ticked are the test's. */
export const Ticks = () => {
  const [data, set] = useState(TREE)
  w.data = set
  w.TREE = TREE
  return <GlassTreeTable aria-label="Files" columns={COLUMNS} data={data} defaultExpanded={['a', 'a1']} selectable defaultSelected={['a11', 'gone']} onSelectedChange={log('ticked')} />
}
/** A parent that keeps everything as it is. */
export const Refusing = () => <GlassTreeTable aria-label="Files" columns={COLUMNS} data={TREE} expanded={['a']} selectable selected={['b1']} onExpandedChange={log('opened')} onSelectedChange={log('ticked')} />
export const Late = () => {
  const [open, setOpen] = useState<string[]>([])
  const [on, setOn] = useState<string[]>([])
  return <GlassTreeTable aria-label="Files" columns={COLUMNS} data={TREE} expanded={open} onExpandedChange={(v) => setTimeout(setOpen, 80, v)} selectable selected={on} onSelectedChange={(v) => setTimeout(setOn, 80, v)} />
}
/** Each answer is the test's. */
export const Load = () => {
  w.asked ??= []
  w.aborted ??= []
  w.answer ??= {}
  return (
    <GlassTreeTable
      aria-label="Files"
      columns={COLUMNS}
      selectable
      data={[row('x', []), row('y', []), row('z', [])]}
      loadChildren={({ id }, { signal }) =>
        new Promise((done, fail) => {
          w.asked.push(id)
          signal.addEventListener('abort', () => w.aborted.push(id))
          w.answer[id] = (ids?: string[], bad?: boolean) => (bad ? fail(new Error('offline')) : done(ids?.map((one) => row(one))))
        })
      }
    />
  )
}
/** Controls of yours in a cell. */
export const Controls = () => (
  <form onSubmit={(e) => (e.preventDefault(), (w.sent = [...new FormData(e.currentTarget).entries()]))}>
    <GlassTreeTable
      aria-label="Files"
      columns={[...COLUMNS, { header: 'Note', cell: (r) => <input name={r.id} aria-label={`Note ${r.id}`} className="w-20 bg-transparent" /> }]}
      data={TREE}
      selectable
    />
    <GlassButton type="submit">Send</GlassButton>
  </form>
)
export const Own = () => <GlassTreeTable id="mine" data-mine="1" aria-label="Files" density="compact" className="w-80 rounded-2xl" columns={COLUMNS} data={TREE} onKeyDown={() => (w.key = true)} childRows={(r) => (r.id === 'a' ? undefined : r.children)} rowId={(r) => `my-${r.id}`} defaultExpanded={['my-b']} />
export const OnCard = () => (
  <GlassCard className="w-80">
    <GlassTreeTable variant="bare" aria-label="Files" columns={COLUMNS} data={TREE} stickyColumn defaultExpanded={['a']} />
  </GlassCard>
)
/** Three open at first, and no network. */
export const Offline = () => <GlassTreeTable aria-label="Files" columns={COLUMNS} data={[row('x', []), row('y', []), row('z', [])]} defaultExpanded={['x', 'y', 'z']} onExpandedChange={log('opened')} loadChildren={() => new Promise((_, fail) => setTimeout(fail, 100))} />
/** A link, a button and one that says so itself, beside the name. */
export const Within = () => (
  <GlassTreeTable
    aria-label="Files"
    columns={[{ header: 'Name', cell: (r) => <>{r.name} <a href="#there">Link {r.id}</a> <button type="button" onClick={() => log('mine')(r.id)}>Do {r.id}</button> <span onClick={(e) => e.preventDefault()}>Own {r.id}</span></> }, COLUMNS[1]]}
    data={TREE}
    selectable
    onExpandedChange={log('opened')}
    onSelectedChange={log('ticked')}
  />
)
