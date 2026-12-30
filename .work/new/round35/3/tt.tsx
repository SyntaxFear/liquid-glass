import { useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
type R = { id: string; name: string; n: number; children?: R[] }
const data: R[] = [{ id: 'a', name: 'Travel', n: 1, children: [{ id: 'b', name: 'Flights', n: 2, children: [{ id: 'b1', name: 'Out', n: 5 }] }, { id: 'c', name: 'Trains', n: 3 }] }, { id: 'd', name: 'Gifts', n: 4 }, { id: 'e', name: 'Nothing in it', n: 0, children: [] }]
const cols: GlassTreeTableColumn<R>[] = [{ accessor: 'name', header: 'Trip' }, { accessor: 'n', header: 'Spent', align: 'end', width: 92 }]
export const Plain = () => <div className="p-4"><GlassTreeTable aria-label="B" columns={cols} data={data} defaultExpanded={['a']} onExpandedChange={(e) => say('e' + e)} /></div>
export const Tick = () => <div className="p-4"><GlassTreeTable aria-label="B" columns={cols} data={data} selectable defaultExpanded={['a']} onExpandedChange={(e) => say('e' + e)} onSelectedChange={(e) => say('s' + e)} /></div>
const Sw = ({ id }: { id: string }) => { const [on, s] = useState(false); return <Switch label={'On ' + id} checked={on} onChange={(v) => { s(v); say('switch ' + id) }} /> }
const rich: GlassTreeTableColumn<R>[] = [{ id: 'name', header: 'Trip', cell: (r) => <span className="flex items-center gap-2">{r.name} <a href={'#' + r.id} className="underline">open it</a></span> }, { id: 'on', header: 'On', width: 80, cell: (r) => <Sw id={r.id} /> }, { id: 'do', header: 'Do', width: 90, cell: (r) => <GlassSoftButton size="sm" onClick={() => say('do ' + r.id)}>Edit</GlassSoftButton> }, { id: 'z', header: 'Zero', cell: (r) => (r.n ? <GlassChip size="sm">x{r.n}</GlassChip> : 0) }]
export const Rich = () => <div className="p-4"><GlassTreeTable aria-label="B" columns={rich} data={data} defaultExpanded={['a', 'e']} onExpandedChange={(e) => say('e' + e)} icon={() => null} empty={<GlassSoftButton size="sm" onClick={() => say('add')}>Add one</GlassSoftButton>} /><GlassTreeTable className="mt-4" aria-label="E" columns={cols} data={[]} empty={<GlassSoftButton size="sm" onClick={() => say('add')}>Add first</GlassSoftButton>} /></div>
