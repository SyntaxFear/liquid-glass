import { useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassQuickLook } from '@/components/liquid-glass/glass-quick-look'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
const L = ((window as any).L ??= []) as any[]
const log = (...a: any[]) => void L.push(a.join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

type F = { id: string; name: string; size: number; children?: F[] }
const FILES: F[] = [{ id: 'photos', name: 'Photos', size: 40, children: [{ id: 'summer', name: 'Summer', size: 30, children: [{ id: 'boat', name: 'Boat.txt', size: 20 }, { id: 'pier', name: 'Pier.txt', size: 10 }] }, { id: 'jeep', name: 'Jeep.txt', size: 10 }] }, { id: 'map', name: 'Map.txt', size: 3 }, { id: 'plan', name: 'Plan.txt', size: 5 }]
const cut = (all: F[], q: string): F[] => all.flatMap((f) => { const kids = f.children && cut(f.children, q); return f.name.toLowerCase().includes(q) ? [f] : kids?.length ? [{ ...f, children: kids }] : [] })
const without = (all: F[], ids: string[]): F[] => all.filter((f) => !ids.includes(f.id)).map((f) => (f.children ? { ...f, children: without(f.children, ids) } : f))
const flat = (all: F[]): F[] => all.flatMap((f) => (f.children ? flat(f.children) : [f]))
/** Files one searches, looks at, ticks, throws away and gets back. */
export function Files() {
  const [files, setFiles] = useState(FILES); const [q, setQ] = useState(''); const [open, setOpen] = useState<string[]>([]); const [ticked, setTicked] = useState<string[]>([]); const [look, setLook] = useState<number | null>(null)
  const shown = useMemo(() => (q ? cut(files, q.toLowerCase()) : files), [files, q]); const list = useMemo(() => flat(shown), [shown])
  const at = useRef<(id: string) => void>(() => {}); at.current = (id) => setLook(list.findIndex((f) => f.id === id))
  const columns = useMemo<GlassTreeTableColumn<F>[]>(() => [{ accessor: 'name', header: 'Name' }, { accessor: 'size', header: 'Size', align: 'end' }, { id: 'look', header: 'Look', cell: (f) => (f.children ? null : <GlassSoftButton size="sm" onClick={() => at.current(f.id)}>Look</GlassSoftButton>) }], [])
  const all = q ? ['photos', 'summer'] : open
  return <div className="flex max-w-lg flex-col gap-3"><GlassToaster /><GlassInput aria-label="Find" value={q} onValueChange={(v) => setQ(v)} />
    <GlassTreeTable aria-label="Files" columns={columns} data={shown} selectable selected={ticked} onSelectedChange={(s) => { log('ticked', s); setTicked(s) }} expanded={all} onExpandedChange={(e) => { log('open', e); setOpen(e) }} stickyHeader className="max-h-80" />
    <GlassPopconfirm title={`Delete ${ticked.length}?`} confirmLabel="Delete" tone="red" disabled={!ticked.length} onConfirm={async () => { await wait(150); const was = files; setFiles(without(files, ticked)); setTicked([]); toast('Gone', { action: { label: 'Undo', onAction: () => { log('undo'); setFiles(was) } } } as any) }}>Delete</GlassPopconfirm>
    <GlassQuickLook files={list.map((f) => ({ name: f.name, size: f.size, src: `data:text/plain,${f.name}` }))} open={look !== null} onOpenChange={(o) => !o && setLook(null)} index={look ?? 0} onIndexChange={(i) => { log('look', i); setLook(i) }} />
  </div>
}
const HOUSE: GlassGanttTask[] = [{ value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100 }, { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' }, { value: 'walls', label: 'Walls', start: '2026-10-22', end: '2026-10-30', progress: 0, after: 'roof' }, { value: 'in', label: 'Move in', start: '2026-11-02', milestone: true, after: 'walls' }]
const cols: GlassTreeTableColumn<any>[] = [{ accessor: 'label', header: 'Task' }, { accessor: 'start', header: 'From' }]
/** A plan with its undo and redo, how far the read task has come in a slider, the same tasks as a table under a tab. */
export function Plan() {
  const [steps, setSteps] = useState([HOUSE]); const [at, setAt] = useState(0); const [on, setOn] = useState<string | null>(null); const [last, setLast] = useState<string>('roof'); const [tab, setTab] = useState('chart')
  const tasks = steps[at], put = (t: GlassGanttTask[]) => { log('put', t.map((x) => x.start.slice(5) + (x.end ? '/' + x.end.slice(5) : '')).join()); setSteps([...steps.slice(0, at + 1), t]); setAt(at + 1) }
  return <div className="flex max-w-3xl flex-col gap-3" onKeyDown={(e) => { if (e.ctrlKey && e.key === 'z') { e.preventDefault(); setAt((n) => Math.max(0, n - 1)) } }}>
    <div className="flex gap-2"><GlassTabs aria-label="As" value={tab} onValueChange={setTab} options={[{ value: 'chart', label: 'Chart' }, { value: 'list', label: 'List' }]} /><GlassButton disabled={!at} onClick={() => setAt(at - 1)}>Undo</GlassButton><GlassButton disabled={at === steps.length - 1} onClick={() => setAt(at + 1)}>Redo</GlassButton></div>
    {tab === 'chart' ? <GlassGanttChart aria-label="House" tasks={tasks} onTasksChange={put} now="2026-10-16" active={on} onActiveChange={(v) => { log('on', v); setOn(v); if (v) setLast(v) }} /> : <GlassTreeTable aria-label="Tasks" columns={cols} data={tasks as any} rowId={(r: any) => r.value} />}
    <RangeSlider label={tasks.find((t) => t.value === last)!.label} min={0} max={100} value={tasks.find((t) => t.value === last)!.progress ?? 0} onChange={(v: number) => setSteps((s) => s.map((x, i) => (i === at ? x.map((t) => (t.value === last ? { ...t, progress: v } : t)) : x)))} />
    <p data-now="">{tasks.map((t) => t.start.slice(5) + (t.end ? '/' + t.end.slice(5) : '')).join(' ')}</p>
  </div>
}
const NOW = Date.now(), H = 36e5
const make = (i: number, x: Partial<GlassActivityEntry> = {}): GlassActivityEntry => ({ id: `e${i}`, people: [{ name: ['Ana', 'Kwame', 'Yuki'][i % 3] + ' ' + i }], action: 'did ' + i, time: NOW - i * 3 * H, ...x })
/** What has happened, out of the bell: all or what names me, a poll and a follow in it, more that fails at first. */
export function Bell() {
  const [items, setItems] = useState(() => Array.from({ length: 5 }, (_, i) => make(i + 1))); const [tab, setTab] = useState('all'); const [n, setN] = useState(0); const [follows, setFollows] = useState(false); const [vote, setVote] = useState<string | null>(null); const [tries, setTries] = useState(0)
  const full = items.map((x) => (x.id === 'e2' ? { ...x, body: <GlassPoll question="Lunch?" options={[{ value: 'a', label: 'Noodles', votes: 3 }, { value: 'b', label: 'Soup', votes: 1 }]} value={vote} onValueChange={(v) => { log('vote', v); setVote(v) }} /> } : x.id === 'e3' ? { ...x, body: <GlassFollowButton variant="soft" size="sm" pressed={follows} onPressedChange={async (p) => { log('follow', p); await wait(150); setFollows(p) }} /> } : x))
  return <div className="flex min-h-[700px] flex-col gap-3"><div className="flex gap-2"><GlassButton onClick={() => { setN(n + 1); setItems((a) => [make(-n - 1, { time: Date.now() }), ...a]) }}>Something happens</GlassButton>
    <GlassPopover><GlassPopoverTrigger>Bell</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>What is new</GlassPopoverTitle><GlassTabs aria-label="Which" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'odd', label: 'Mine' }]} />
      <GlassButton size="sm" onClick={() => { setN(n + 1); setItems((a) => [make(-n - 1, { time: Date.now() }), ...a]) }}>One more</GlassButton>
      <div className="max-h-96 overflow-auto p-2" data-box=""><GlassActivityFeed aria-label="Feed" hold size="sm" items={tab === 'all' ? full : full.filter((x) => Math.abs(+x.id.slice(1)) % 2)} onLoadMore={items.length > 12 ? undefined : async () => { log('more'); await wait(200); setTries((t) => t + 1); if (!tries) throw new Error('off'); setItems((a) => [...a, ...[10, 11, 12, 13].map((i) => make(i + tries * 10))]) }} /></div></GlassPopoverContent></GlassPopover></div></div>
}
