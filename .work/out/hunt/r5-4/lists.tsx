// @ts-nocheck
import { useEffect, useRef, useState } from 'react'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassSortableList, GlassSortableGroup } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
const mk = (n, k = 0) => Array.from({ length: n }, (_, i) => ({ value: 'r' + (i + k), id: 'r' + (i + k), label: 'Row number ' + (i + k), name: 'Name ' + (i + k), n: (i * 7919) % 1000 }))
const useRows = (name, n, o = {}) => { const [rows, set] = useState(() => mk(n)); const w = window as any; useEffect(() => { w[name] = { set, del: (v) => set((o) => o.filter((r) => r.value !== v)), add: (i, r) => set((o) => [...o.slice(0, i), r, ...o.slice(i)]), many: (n) => set(mk(n)) } }, []); return [rows, set] }
const Under = ({ id }) => <p data-under={id} className="mt-3">What stands under it</p>
const Items = ({ name = 'it', n = 4, refuse, ...p }) => { const [rows, set] = useRows(name, n); const [log, say] = useState(''); return <div className="w-96" data-case={name}><GlassItemGroup aria-label="x" {...p}>{rows.map((r) => <GlassItem key={r.value} title={r.label} description="Some words" onClick={() => {}} swipeActions={[{ label: 'Archive', removes: true, onSelect: () => { say((l) => l + 'a' + r.value); set((o) => o.filter((x) => x.value !== r.value)) } }, { label: 'Pin', onSelect: () => say((l) => l + 'p' + r.value) }, { label: 'Delete', tone: 'red', onSelect: () => { say((l) => l + 'd' + r.value); refuse || set((o) => o.filter((x) => x.value !== r.value)) } }]} />)}</GlassItemGroup><Under id={name} /><output>{log}</output></div> }
const items = () => <div className="flex flex-col gap-6"><Items /><Items name="ref" refuse /></div>
const cols = [{ accessor: 'name', header: 'Name', sortable: true }, { accessor: 'n', header: 'Amount', align: 'end', sortable: true }]
const Data = ({ name, n, ...p }) => { const [rows] = useRows(name, n); return <div className="w-full" data-case={name}><GlassDataTable aria-label="t" columns={cols} data={rows} {...p} /><Under id={name} /></div> }
const data = () => <Data name="dt" n={6} selectable />
const data0 = () => <Data name="dt" n={0} />
const data2000 = () => <Data name="dt" n={2000} />
const data2000s = () => <Data name="dt" n={2000} stickyHeader className="max-h-96" selectable />
const Sort = ({ name, n, ...p }) => { const [rows, set] = useRows(name, n); return <div className="w-80" data-case={name}><GlassSortableList aria-label={name} items={rows} onItemsChange={p.refuse ? () => {} : set} empty="Nothing here" {...p} refuse={undefined} /><Under id={name} /></div> }
const sort = () => <div className="flex gap-6"><Sort name="so" n={5} /><Sort name="sr" n={5} refuse /></div>
const sort2000 = () => <Sort name="so" n={2000} className="max-h-96" />
const Hide = ({ children }) => { const [on, set] = useState(false); useEffect(() => { (window as any).show = set }, []); return <div data-box style={{ display: on ? undefined : 'none' }}>{children}</div> }
const Chips = ({ name = 'ch', n = 14, wrap = '', dir, ...p }) => { const [rows, set] = useRows(name, n); return <div dir={dir} className={'w-96 ' + wrap} data-case={name}><GlassChipGroup aria-label={name} {...p}>{rows.map((r) => <GlassChip key={r.value} onRemove={() => set((o) => o.filter((x) => x.value !== r.value))}>{r.label}</GlassChip>)}</GlassChipGroup><Under id={name} /></div> }
const chips = () => <div className="flex flex-col gap-8"><Chips /><Chips name="cr" dir="rtl" n={9} /><Chips name="cc" n={9} className="justify-center" /></div>
const hidden = () => <Hide><div className="flex w-full flex-col gap-6"><Items name="hi" /><Data name="hd" n={5} /><Sort name="hs" n={5} /><Chips name="hc" n={8} /><Tree name="ht" /></div></Hide>
const T0 = () => [{ value: 'a', label: 'Folder A', children: [{ value: 'a1', label: 'A one' }, { value: 'a2', label: 'A two' }] }, { value: 'b', label: 'Folder B', children: [{ value: 'b1', label: 'B one' }] }, { value: 'c', label: 'Leaf C' }, { value: 'd', label: 'Leaf D' }]
const Tree = ({ name = 'tr', refuse, ...p }) => { const [items, set] = useState(T0); useEffect(() => { (window as any)[name] = { set, T0 } }, []); const move = (v, to) => { if (refuse) return; set((all) => { let it; const cut = (l) => l.filter((x) => (x.value === v ? ((it = x), false) : true)).map((x) => (x.children ? { ...x, children: cut(x.children) } : x)); const rest = cut(all); const put = (l, id) => id === to.parent ? [...l.slice(0, to.index), it, ...l.slice(to.index)] : l.map((x) => x.children ? { ...x, children: put(x.children, x.value) } : x); return put(rest, null) }) }; return <div className="w-80" data-case={name}><GlassTreeView aria-label="t" items={items} onMove={move} {...p} /><Under id={name} /></div> }
const tree = () => <div className="flex gap-6"><Tree /><Tree name="tf" refuse /></div>
const kcols = [{ value: 'a', label: 'To do' }, { value: 'b', label: 'Doing' }, { value: 'c', label: 'Done' }]
const kcards = (n) => Array.from({ length: n }, (_, i) => ({ value: 'w' + i, label: 'Card ' + i, column: i % 3 === 2 ? 'b' : 'a' }))
const kan = () => <div className="flex h-[420px] w-full gap-4"><nav className="w-24 shrink-0">Menu</nav><GlassKanban aria-label="k" className="flex-1" defaultColumns={kcols} defaultCards={kcards(30)} /></div>
const sort40 = () => <Sort name="so" n={40} className="max-h-96" />
const sort12 = () => <Sort name="so" n={12} />
export default { sort40, sort12, items, data, data0, data2000, data2000s, sort, sort2000, chips, hidden, tree, kan }
