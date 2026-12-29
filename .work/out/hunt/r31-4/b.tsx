import { useEffect, useMemo, useState } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogClose, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => { (w().log ??= []).push(x) }
const MIN = 60_000
const Svg = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20"><path d={d} /></svg>

/** An app shell: the body does not scroll, `main` does, with snapping sections, a sticky head and links into it. */
export const Shell = () => <div className="flex h-[calc(100dvh-2rem)] flex-col overflow-hidden"><nav className="flex gap-3"><a href="#s4">To four</a><a href="#s1">To one</a></nav><div className="flex min-h-0 flex-1"><aside className="w-24 overflow-y-auto">{Array.from({ length: 60 }, (_, i) => <p key={i}>{i}</p>)}</aside><main id="main" className="min-w-0 flex-1 snap-y snap-proximity overflow-y-auto scroll-smooth"><h1 className="sticky top-0 bg-stage">Guide</h1>{[1, 2, 3, 4, 5].map((i) => <section key={i} id={`s${i}`} className="h-[600px] snap-start"><a href={`#x${i}`}>Link {i}</a></section>)}</main></div><GlassBackToTop showProgress /></div>
/** A list that grows as its end comes near, and is filtered to nothing. */
export const Grows = () => { const [n, set] = useState(40), [q, setQ] = useState(''); useEffect(() => { const on = () => { if (innerHeight + scrollY > document.body.scrollHeight - 300) set((x) => Math.min(400, x + 40)) }; addEventListener('scroll', on); return () => removeEventListener('scroll', on) }, []); const all = Array.from({ length: n }, (_, i) => `Item ${i}`).filter((x) => x.includes(q)); return <div><div className="sticky top-0 z-10"><GlassInput aria-label="Filter" value={q} onChange={(e) => setQ(e.target.value)} /></div><ul>{all.map((x) => <li key={x} className="h-12"><a href="#i">{x}</a></li>)}</ul><GlassBackToTop extended position="bottom-center" /></div> }

/** Parking and a download, over a page with a head; in the pane a slider, a select, a button that adds time. */
export const Park = () => {
  const [left, setLeft] = useState(95), [zone, setZone] = useState<string | null>('a'), [vol, setVol] = useState(30), [on, set] = useState({ park: true, file: true }), [pc, setPc] = useState(97)
  useEffect(() => { const t = setInterval(() => { setLeft((x) => x - 1); setPc((x) => x + 1) }, 1000); return () => clearInterval(t) }, [])
  useEffect(() => { if (pc >= 104) set((o) => ({ ...o, file: false })) }, [pc])
  const time = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`
  const list: GlassActivity[] = [on.park && { id: 'park', label: 'Parking', leading: <Svg d="M8 20V4h5a4 4 0 0 1 0 9H8" />, trailing: time, content: <div className="grid gap-3"><p id="left">{time}</p><GlassSelect label="Zone" value={zone} onValueChange={setZone} options={[{ value: 'a', label: 'Harbour' }, { value: 'b', label: 'Station' }]} /><RangeSlider label="Remind" value={vol} onChange={setVol} /><GlassButton onClick={() => setLeft((x) => x + 900)}>Add 15 min</GlassButton><GlassButton onClick={() => set((o) => ({ ...o, park: false }))}>End</GlassButton></div> }, on.file && { id: 'file', label: 'Download', leading: <Svg d="M12 4v12m-5-5 5 5 5-5M5 20h14" />, trailing: `${Math.min(100, pc)} %`, content: <p>map.pdf {Math.min(100, pc)} %</p> }].filter(Boolean) as GlassActivity[]
  return <div className="h-[1400px]"><header className="sticky top-2 z-40 flex items-center gap-2"><b>Town</b><GlassDynamicIsland className="flex-1" activities={list} onExpandedChange={(id) => say(id)} /><button onClick={() => set((o) => ({ ...o, park: !o.park }))}>Park</button></header><p>text</p><button onClick={() => say('below')}>Below</button></div>
}

const PUPILS = Array.from({ length: 24 }, (_, i) => ({ id: i, name: `Pupil ${i + 1}`, hours: Math.round(((i * 7) % 24) / 2) - (i === 3 ? 0 : 0), mark: 30 + ((i * 13) % 60), form: ['7a', '7b', '7c'][i % 3] }))
/** A class: hours of study and marks; a row of the table reads its point and the other way round; a form is left out. */
export const Class = () => {
  const [at, setAt] = useState<number | null>(null), [form, setForm] = useState('all'); const rows = useMemo(() => PUPILS.filter((p) => form === 'all' || p.form === form), [form])
  return <div className="flex flex-wrap items-start gap-6"><div className="w-full max-w-lg"><GlassTabs aria-label="Form" size="sm" value={form} onValueChange={(f) => { setForm(f); setAt(null) }} options={['all', '7a', '7b', '7c'].map((f) => ({ value: f, label: f }))} /><GlassScatterPlot aria-label="Study and marks" data={rows} x="hours" y="mark" label="name" group="form" groups={[{ key: '7a', label: 'Form 7a' }, { key: '7b', tone: 'red' }, { key: '7c', color: '#0a7a5a' }]} xLabel="Hours" yLabel="Mark" active={at} onActiveChange={setAt} min={0} max={100} /></div>
    <GlassTable className="max-h-80 w-72"><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead numeric>Mark</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{rows.map((r, i) => <GlassTableRow key={r.id} selected={i === at} onClick={() => setAt(i)}><GlassTableCell>{r.name}</GlassTableCell><GlassTableCell numeric>{r.mark}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></div>
}
/** Days along the lower axis, under and over zero up the other. */
export const Money = () => <GlassScatterPlot aria-label="Money" data={Array.from({ length: 14 }, (_, i) => ({ t: Date.UTC(2026, 9, 1 + i * 2), v: Math.sin(i) * 300 }))} x="t" y="v" xLabel="Day" xFormat={(t) => new Date(t).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' })} yLabel="Balance" format={{ style: 'currency', currency: 'EUR' }} />

/** Screen time: kept in minutes by the page; a switch gives seconds; at least as long as the break. */
export const Screen = () => {
  const [mins, set] = useState(90), [fine, setFine] = useState(false), [least, setLeast] = useState(15)
  return <div className="grid justify-items-start gap-4"><Switch label="Exact" checked={fine} onChange={setFine} /><GlassDurationPicker aria-label="Screen time" units={fine ? ['hours', 'minutes', 'seconds'] : ['hours', 'minutes']} step={fine ? 1 : 5} min={least * MIN} max={4 * 60 * MIN} value={mins * MIN} onValueChange={(ms) => { say(ms); set(ms / MIN) }} /><output id="m">{mins}</output><button onClick={() => setLeast(120)}>At least two hours</button>
    <GlassDialog><GlassDialogTrigger>Loan</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>For how long</GlassDialogTitle><form id="loan" onSubmit={(e) => { e.preventDefault(); say('loan', new FormData(e.currentTarget).get('loan')) }}><GlassDurationPicker aria-label="Loan" name="loan" units={['days', 'hours']} defaultValue={26 * 60 * MIN} max={14 * 24 * 60 * MIN} /></form><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton type="submit" form="loan">Lend</GlassButton></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}

const PATHS: Record<string, string> = { sun: 'M12 4v2M12 18v2M4 12h2M18 12h2', drop: 'M12 4c4 6 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 6-11', run: 'M5 19l5-6 4 3 5-9', book: 'M4 5h7v14H4zM13 5h7v14h-7', cup: 'M5 7h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z' }
const make = (fill: boolean) => Object.entries(PATHS).flatMap(([n, d]) => Array.from({ length: 60 }, (_, i) => ({ name: i ? `${n}-${i}` : n, group: n === 'cup' ? 'Home' : 'Nature', icon: <svg viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d={d} /></svg> })))
const OUT = make(false), FULL = make(true)
/** Habits: each with an icon, the last ones used come first, outline or filled; a new row begins with none. */
export const Habits = () => {
  const [rows, set] = useState([{ id: 1, name: 'Water', icon: 'drop' as string | null }, { id: 2, name: 'Read', icon: 'book' }]), [recent, setRecent] = useState<string[]>([]), [full, setFull] = useState(false)
  return <GlassPanel className="grid w-full max-w-md gap-2 p-4"><Switch label="Filled" checked={full} onChange={setFull} />{rows.map((r) => <div key={r.id} className="flex items-center gap-3"><GlassIconPicker aria-label={`Icon of ${r.name}`} icons={full ? FULL : OUT} suggested={recent} value={r.icon} onValueChange={(icon) => { say(r.id, icon); set((all) => all.map((x) => (x.id === r.id ? { ...x, icon } : x))); if (icon) setRecent((x) => [icon, ...x.filter((y) => y !== icon)].slice(0, 6)) }} /><span className="flex-1">{r.name}</span></div>)}<GlassButton onClick={() => set((x) => [{ id: Date.now(), name: `New ${x.length}`, icon: null }, ...x])}>Add</GlassButton></GlassPanel>
}
export const Glass = () => <div className="grid gap-6"><Park2 /><div className="flex gap-6"><Screen /><Habits /></div><Class /></div>
const Park2 = () => <GlassDynamicIsland activities={[{ id: 'a', label: 'Parking', leading: <Svg d="M8 20V4h5a4 4 0 0 1 0 9H8" />, trailing: '4:32', content: <p>Harbour</p> }, { id: 'b', label: 'File', leading: <Svg d="M12 4v12m-5-5 5 5 5-5" />, content: <p>map.pdf</p> }]} />
