import { useEffect, useState } from 'react'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
const w = () => window as any
const useDrive = (first: any = {}) => { const [o, set] = useState<any>(first); useEffect(() => { w().told ??= []; w().use = set }, []); return o }
const tell = (name: string) => (...a: any[]) => w().told.push([name, ...a.map((x) => (x && typeof x === 'object' ? JSON.parse(JSON.stringify(x)) : x))])
const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
]
export const Tree = () => { const o = useDrive(); return <GlassTreemap id="x" aria-label="Spent" data={spent} onActiveChange={tell('active')} {...o} /> }
export const TreeAt = () => <GlassTreemap aria-label="Spent" data={spent} defaultActive={2} />
export const Forty = () => <GlassTreemap aria-label="Forty" data={Array.from({ length: 40 }, (_, i) => ({ label: `T${i}`, value: 100 - i }))} height={400} />
export const Eight = () => <GlassTreemap aria-label="Eight" data={Array.from({ length: 8 }, (_, g) => ({ label: `G${g}`, children: [{ label: 'a', value: 10 }, { label: 'deep', children: [{ label: 'b', value: 3 }, { label: 'c', value: 4 }] }] }))} />
export const Tall = () => <div><GlassTreemap aria-label="Spent" data={spent} /><div style={{ height: 1500 }} /></div>
const house: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Lena, with the town hall' },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'walls', label: 'Walls', start: '2026-10-22', end: '2026-11-04', after: ['roof'] },
  { value: 'day', label: 'One day', start: '2026-10-14' },
  { value: 'hour', label: 'Hours', start: '2026-10-14T09:00' },
  { value: 'in', label: 'Move in', start: '2026-11-06', milestone: true, after: 'walls', tone: 'green' },
]
export const Gantt = () => { const o = useDrive(); return <GlassGanttChart id="x" aria-label="The house" now="2026-10-16" defaultTasks={house} {...o} /> }
export const GanttOne = () => { const o = useDrive(); return <GlassGanttChart id="x" aria-label="The house" now="2026-10-16" tasks={house} onTaskChange={tell('one')} onActiveChange={tell('active')} {...o} /> }
export const GanttRead = () => { const o = useDrive(); return <GlassGanttChart id="x" aria-label="The house" now="2026-10-16" tasks={house} {...o} /> }
export const GanttKept = () => { const [t, s] = useState(house); useEffect(() => { w().told = [] }, []); return <GlassGanttChart id="x" aria-label="The house" now="2026-10-16" tasks={t} onTasksChange={(n) => { tell('all')(n); s(n) }} onTaskChange={tell('one')} /> }
const iso = (d: number) => { const t = new Date(Date.now() + d * 864e5); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}` }
export const GanttNow = () => <GlassGanttChart aria-label="Now" tasks={[{ value: 'a', label: 'A', start: iso(-2), end: iso(2) }]} />
type Post = { id: string; name: string; spent?: number; day?: Date; children?: Post[] }
const posts: Post[] = [
  { id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284, day: new Date('2026-12-24T00:00Z') }, { id: 'more', name: 'More', children: [] }] },
  { id: 'food', name: 'Food', spent: 7 },
]
const cols: GlassTreeTableColumn<Post>[] = [{ accessor: 'name', header: 'Name' }, { accessor: 'day', header: 'Day', width: 120 }, { accessor: 'spent', header: 'Spent', align: 'end', width: 84 }]
export const TT = () => { const o = useDrive(); return <GlassTreeTable id="x" aria-label="Budget" columns={cols} data={posts} defaultExpanded={['travel']} onExpandedChange={tell('open')} onSelectedChange={tell('ticked')} {...o} /> }
export const Loads = () => { const o = useDrive(); const [n] = useState({ n: 0 }); return <GlassTreeTable id="x" aria-label="Files" columns={cols} selectable stickyHeader className="max-h-60 max-w-lg" defaultExpanded={['a']} data={[{ id: 'a', name: 'A', children: [] }, { id: 'b', name: 'B', children: [] }, { id: 'c', name: 'C', children: [] }] as Post[]} loadChildren={({ id }) => { tell('load')(id); return new Promise((done, fail) => setTimeout(() => (id === 'b' && !n.n++ ? fail(new Error('off')) : id === 'c' ? done() : done(Array.from({ length: 12 }, (_, i) => ({ id: id + i, name: `${id} ${i}`, spent: i })))), 500)) }} onSelectedChange={tell('ticked')} {...o} /> }
const other = [{ key: 'k1', title: 'One', parts: [{ key: 'k2', title: 'Two' }] }]
export const Own = () => <GlassTreeTable aria-label="Own" columns={[{ accessor: (r: any) => r.title, header: 'Title' }, { header: 'K', cell: (r: any) => <b>{r.key}</b> }]} data={other as any[]} childRows={(r) => r.parts} rowId={(r) => r.key} defaultExpanded={['k1']} />
export const Fields = () => <GlassTreeTable aria-label="No ids" columns={[{ accessor: 'name', header: 'Name' }]} data={[{ name: 'P', children: [{ name: 'Q' }] }] as any[]} defaultExpanded={['0']} />
