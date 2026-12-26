// @ts-nocheck
import { useState } from 'react'
import { wait, log, page } from './shared'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
const start = ['Call the bank', 'Book the ferry', 'Water the plants', 'Send the photos'].map((t, i) => ({ id: 't' + i, t }))
export function Undo() {
  const [list, setList] = useState(start), [sel, setSel] = useState([]), [picked, setPicked] = useState([])
  const drop = (id) => { const was = list; log('drop', id); setList((l) => l.filter((x) => x.id !== id)); toast('Deleted ' + was.find((x) => x.id === id).t, { action: { label: 'Undo', onAction: () => { log('undo'); setList(was) } } }) }
  return <div className={page + ' mx-auto flex max-w-lg flex-col gap-10 py-10'}><GlassToaster /><h1 className="text-2xl font-semibold">Tasks</h1>
    <GlassItemGroup aria-label="Tasks">{list.map((x) => <GlassItem key={x.id} title={x.t} onClick={() => log('open', x.id)} swipeActions={[{ label: 'Pin', icon: <i />, onSelect: () => { log('pin', x.id); toast('Pinned') } }, { label: 'Delete', icon: <i />, tone: 'red', removes: true, onSelect: () => drop(x.id) }]} />)}</GlassItemGroup>
    <ul data-plain className="flex flex-col gap-2">{list.map((x) => <li key={x.id} className="flex items-center gap-2"><Checkbox label={x.t} checked={picked.includes(x.id)} onChange={(on) => setPicked((p) => on ? [...p, x.id] : p.filter((y) => y !== x.id))} /><GlassButton size="sm" aria-label={'Delete ' + x.t} className="ms-auto" onClick={() => drop(x.id)}>Delete</GlassButton><GlassPopconfirm size="sm" title="Archive it?" onConfirm={async () => { await wait(300); drop(x.id) }}>Archive</GlassPopconfirm></li>)}</ul>
    <GlassActionBar count={picked.length} onClear={() => setPicked([])} aria-label="Chosen"><GlassToolbarButton label="Delete all" onSelect={() => { const was = list; setList((l) => l.filter((x) => !picked.includes(x.id))); setPicked([]); toast('Deleted', { action: { label: 'Undo', onAction: () => setList(was) } }) }} /></GlassActionBar>
  </div>
}
