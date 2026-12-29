import { useEffect, useMemo, useState } from 'react'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)

// Masonry: a teacher's quotes board, searched, starred, removed, more loaded
const Q = Array.from({ length: 12 }, (_, i) => ({ id: `q${i}`, who: ['Ada', 'Bea', 'Cem'][i % 3], text: Array(1 + ((i * 7) % 5)).fill('A line somebody said in class that day.').join(' ') }))
export const Board = () => {
  const [all, setAll] = useState(Q), [q, setQ] = useState(''), [star, setStar] = useState<string[]>([]), [open, setOpen] = useState<string[]>([])
  const shown = all.filter((x) => (x.who + x.text).toLowerCase().includes(q.toLowerCase())).sort((a, b) => Number(star.includes(b.id)) - Number(star.includes(a.id)))
  return <main className="mx-auto max-w-4xl p-4">
    <GlassInput aria-label="Search" value={q} onChange={(e: any) => setQ(e.target.value)} />
    <GlassMasonryGrid className="mt-4 gap-4" data-grid="">{shown.map((x) => <GlassPanel key={x.id} className="p-4" data-id={x.id}><b>{x.who}</b><p>{open.includes(x.id) ? x.text + x.text + x.text : x.text}</p>
      <div className="mt-2 flex gap-1"><GlassSoftButton size="sm" onClick={() => setStar((s) => s.includes(x.id) ? s.filter((y) => y !== x.id) : [...s, x.id])}>{star.includes(x.id) ? 'Unstar' : 'Star'}</GlassSoftButton><GlassSoftButton size="sm" onClick={() => setOpen((s) => s.includes(x.id) ? s.filter((y) => y !== x.id) : [...s, x.id])}>More</GlassSoftButton><GlassSoftButton size="sm" onClick={() => setAll((s) => s.filter((y) => y.id !== x.id))}>Remove</GlassSoftButton></div></GlassPanel>)}</GlassMasonryGrid>
    <GlassButton className="mt-4" onClick={() => setAll((s) => [...s, ...Q.slice(0, 4).map((x) => ({ ...x, id: x.id + s.length }))])}>Load more</GlassButton>
  </main>
}

// Browser tabs: a help desk. A press on a ticket opens it; its subject is renamed in its panel; close others; reopen
export const Desk = () => {
  const T = ['Refund for order 1042', 'Cannot sign in', 'Where is my parcel', 'Change of address', 'Invoice missing', 'Broken lid', 'Wrong size', 'Gift card', 'Late delivery', 'Two charges'].map((label, i) => ({ value: `t${i}`, label }))
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([]), [tab, setTab] = useState<string | null>(null), [gone, setGone] = useState<GlassBrowserTab[]>([])
  const open = (t: GlassBrowserTab) => { if (!tabs.some((x) => x.value === t.value)) { setTabs((a) => [...a, { ...t, loading: true }]); setTimeout(() => setTabs((a) => a.map((x) => x.value === t.value ? { ...x, loading: false } : x)), 300) } setTab(t.value) }
  useEffect(() => { log('state', tabs.map((t) => t.value).join(','), tab) }, [tabs, tab])
  return <main className="flex flex-col gap-3 p-4">
    <ul className="flex flex-wrap gap-1">{T.map((t) => <li key={t.value}><GlassSoftButton size="sm" data-open={t.value} onClick={() => open(t)}>{t.label}</GlassSoftButton></li>)}</ul>
    <GlassBrowserTabs aria-label="Open tickets" items={tabs} onItemsChange={(next) => { const lost = tabs.filter((t) => !next.includes(t)); setGone((g) => [...lost, ...g]); setTabs(next) }} value={tab} onValueChange={setTab} onAdd={() => { const v = 'n' + Math.random(); setTabs((a) => [...a, { value: v, label: 'Untitled' }]); setTab(v) }}>
      {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted data-panel={t.value}>
        <GlassInput aria-label={`Subject ${t.value}`} value={t.label} onChange={(e: any) => setTabs((a) => a.map((x) => x.value === t.value ? { ...x, label: e.target.value, unsaved: true } : x))} />
        <textarea aria-label={`Answer ${t.value}`} className="block w-full border" />
        <GlassSoftButton onClick={() => setTabs((a) => a.filter((x) => x.value === t.value))}>Close others</GlassSoftButton>
      </GlassBrowserTabsPanel>)}
    </GlassBrowserTabs>
    <GlassSoftButton data-reopen="" disabled={!gone.length} onClick={() => { setTabs((a) => [gone[0], ...a]); setTab(gone[0].value); setGone((g) => g.slice(1)) }}>Reopen</GlassSoftButton>
  </main>
}

// Gantt: a wedding, with undo, a form that adds, a filter, removing, an editor beside it
type Task = { value: string; label: string; start: string; end?: string; progress?: number; after?: string | string[]; milestone?: boolean }
const W: Task[] = [{ value: 'hall', label: 'Book the hall', start: '2027-01-04', end: '2027-01-08', progress: 100 }, { value: 'inv', label: 'Invitations', start: '2027-01-11', end: '2027-01-20', after: 'hall', progress: 40 }, { value: 'food', label: 'Tasting', start: '2027-01-21', end: '2027-01-22', after: 'inv' }, { value: 'dress', label: 'Dress', start: '2027-01-06', end: '2027-01-29' }, { value: 'day', label: 'The day', start: '2027-02-06', milestone: true, after: ['food', 'dress'] }]
export const Wedding = () => {
  const [past, setPast] = useState<Task[][]>([]), [tasks, setTasks] = useState(W), [active, setActive] = useState<string | null>(null), [open, setOpen] = useState(false)
  const put = (n: Task[]) => { setPast((p) => [...p, tasks]); setTasks(n) }
  useEffect(() => { (window as any).tasks = tasks }, [tasks])
  const one = tasks.find((t) => t.value === active)
  return <main className="flex flex-col gap-3 p-4"><div className="flex flex-wrap gap-2">
    <GlassSoftButton data-undo="" onClick={() => { setTasks(past.at(-1)!); setPast((p) => p.slice(0, -1)) }} disabled={!past.length}>Undo</GlassSoftButton>
    <GlassSoftButton data-add="" onClick={() => put([...tasks, { value: 'cake' + tasks.length, label: 'Cake', start: '2027-02-01', end: '2027-02-03', after: 'food' }])}>Add cake</GlassSoftButton>
    <GlassSoftButton data-del="" onClick={() => put(tasks.filter((t) => t.value !== 'inv'))}>Remove invitations</GlassSoftButton>
    <GlassSoftButton data-open="" onClick={() => setOpen(!open)}>Only open</GlassSoftButton></div>
    <GlassPanel className="p-4"><GlassGanttChart aria-label="Wedding" now="2027-01-14" tasks={open ? tasks.filter((t) => t.progress !== 100) : tasks} onTasksChange={(n) => { log('tasks', n.map((t) => `${t.value} ${t.start} ${t.end ?? '-'}`)); put(open ? tasks.map((t) => n.find((x) => x.value === t.value) ?? t) : n) }} onTaskChange={(t, w) => log('task', t.value, w.start, t.start)} active={active} onActiveChange={setActive} /></GlassPanel>
    <p data-read="">{one ? `${one.label} ${one.start}` : 'none'}</p></main>
}

// Stopwatch: a coach times three runners; a page's own Start and Space key; a time sheet of two jobs that saves
export const Coach = () => { const [laps, setLaps] = useState<number[]>([]), [run, setRun] = useState(false), [saved, setSaved] = useState<string[]>([])
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 's') setRun((r) => !r) }; addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [])
  return <main className="flex flex-wrap items-start gap-4 p-4">
    <GlassStopwatch aria-label="Heat" running={run} onRunningChange={(r, ms) => { log('run', r, Math.round(ms)); setRun(r) }} laps={laps} onLapsChange={(l) => { log('laps', l.map(Math.round)); setLaps(l) }} onReset={() => log('reset')} />
    <GlassSoftButton data-all="" onClick={() => setRun(true)}>Start all</GlassSoftButton>
    <GlassSoftButton data-save="" onClick={() => setSaved(laps.map((l) => (l / 1000).toFixed(2)))}>Save</GlassSoftButton><output data-out="">{saved.join(' ')}</output></main> }
export const Sheet = () => { const [job, setJob] = useState('a'), [ms, setMs] = useState<Record<string, number>>({ a: 3599000, b: 0 }), [on, setOn] = useState<string | null>(null)
  return <main className="p-4">{['a', 'b'].map((j) => <GlassPanel key={j} data-job={j} className="mb-3 flex items-center gap-3 p-4"><span className="flex-1">Job {j}</span><GlassStopwatch size="sm" variant="plain" aria-label={`Job ${j}`} precision={0} lappable={false} defaultValue={ms[j]} running={on === j} onRunningChange={(r, t) => { log(j, r, t); setOn(r ? j : null); if (!r) setMs((m) => ({ ...m, [j]: t })) }} onReset={() => setMs((m) => ({ ...m, [j]: 0 }))} /></GlassPanel>)}<span>{job}{JSON.stringify(ms)}<button onClick={() => setJob('b')} /></span></main> }

// Seats: a family, how many first, best seats, a hold that runs out, the sum
const TI = [{ id: 'f', label: 'Front', price: '$48', tone: 'orange' as const }, { id: 'b', label: 'Balcony', price: '$32' }]
export const Family = () => { const [n, setN] = useState(2), [seats, setSeats] = useState<string[]>([]), [taken, setTaken] = useState(['A3', 'C2']), [sent, setSent] = useState('')
  const rows = useMemo(() => ['A', 'B', 'C', 'D'].map((r, i) => ({ label: r, gap: i === 2, seats: [1, 2, 3, null, 4, 5, 6].map((s) => s === null ? null : { id: `${r}${s}`, tier: i < 2 ? 'f' : 'b' }) })), [])
  useEffect(() => { log('seats', seats.join(',')) }, [seats])
  return <form className="flex max-w-md flex-col gap-3 p-4" onSubmit={(e) => { e.preventDefault(); setSent(new FormData(e.currentTarget).getAll('seat').join(',')) }}>
    <label>Tickets<select data-n="" value={n} onChange={(e) => { const x = Number(e.target.value); setN(x); setSeats((s) => s.slice(0, x)) }}>{[1, 2, 3, 4].map((x) => <option key={x}>{x}</option>)}</select></label>
    <GlassPanel className="p-4"><GlassSeatPicker aria-label="Seats" name="seat" rows={rows} tiers={TI} taken={taken} max={n} value={seats} onValueChange={setSeats} /></GlassPanel>
    <GlassSoftButton data-best="" onClick={() => setSeats(['B4', 'B5', 'B6', 'A5'].slice(0, n))}>Best seats</GlassSoftButton>
    <GlassSoftButton data-lost="" onClick={() => setTaken((t) => [...t, 'B5'])}>Somebody</GlassSoftButton><GlassSoftButton data-hold="" onClick={() => setSeats([])}>Hold over</GlassSoftButton>
    <GlassButton type="submit" disabled={seats.length !== n}>Book {seats.length} of {n}</GlassButton><output data-sent="">{sent}</output></form> }
