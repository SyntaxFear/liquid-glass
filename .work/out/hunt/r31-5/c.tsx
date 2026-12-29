import { useEffect, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
// A phone: chapters of a recipe book as tabs in a page that scrolls; a swipe on the row, a tap, a long press
export const Chapters = () => { const [tabs, setTabs] = useState<GlassBrowserTab[]>(['Suppen und Eintöpfe', 'Brot', 'Kuchen und Torten', 'Eingemachtes', 'Getränke'].map((label) => ({ value: label, label }))), [tab, setTab] = useState<string | null>('Brot')
  useEffect(() => { log(tab, tabs.map((t) => t.value[0]).join('')) }, [tab, tabs])
  return <main className="p-4"><GlassBrowserTabs aria-label="Kapitel" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="h-[1400px]">{t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs></main> }
// A foreman edits the days of a task in fields beside the plan
export const Editor = () => { const [tasks, setTasks] = useState([{ value: 'dig', label: 'Dig', start: '2027-03-01', end: '2027-03-05' }, { value: 'pour', label: 'Pour', start: '2027-03-08', end: '2027-03-09', after: 'dig' }, { value: 'dry', label: 'Dry', start: '2027-03-10', end: '2027-03-24', after: 'pour' }])
  return <main className="p-4"><GlassPanel className="p-4"><GlassGanttChart aria-label="Site" now="2027-03-03" tasks={tasks} onTasksChange={(t) => { log(t.map((x) => x.start.slice(5) + '/' + x.end.slice(5)).join(' ')); setTasks(t) }} /></GlassPanel>
    {tasks.map((t) => <p key={t.value}><input type="date" aria-label={`${t.label} start`} value={t.start} onChange={(e) => setTasks((a) => a.map((x) => x.value === t.value ? { ...x, start: e.target.value } : x))} /><input type="date" aria-label={`${t.label} end`} value={t.end} onChange={(e) => setTasks((a) => a.map((x) => x.value === t.value ? { ...x, end: e.target.value } : x))} /></p>)}<div className="h-[900px]" /></main> }
// The clock goes on after the page was left: kept in the page's own state while its tab is shut
export const Away = () => { const [view, setView] = useState('clock'), [keep, setKeep] = useState<{ since: number | null; ms: number; laps: number[] }>({ since: null, ms: 0, laps: [] })
  return <main className="p-4"><GlassTabs aria-label="View" value={view} onValueChange={setView as any} options={[{ value: 'clock', label: 'Clock' }, { value: 'notes', label: 'Notes' }]} />
    {view === 'clock' ? <GlassStopwatch aria-label="Bread" defaultRunning={keep.since !== null} defaultValue={keep.since === null ? keep.ms : keep.ms + Date.now() - keep.since} onRunningChange={(r, ms) => setKeep((k) => ({ ...k, since: r ? Date.now() : null, ms }))} laps={keep.laps} onLapsChange={(laps) => setKeep((k) => ({ ...k, laps }))} onReset={() => setKeep({ since: null, ms: 0, laps: [] })} /> : <p>Notes</p>}</main> }
// Desks of an office by the day of the week
export const Desks = () => { const [day, setDay] = useState('Mon'), [mine, setMine] = useState<Record<string, string[]>>({}), T: Record<string, string[]> = { Mon: ['N1', 'N2'], Tue: ['S2', 'N3'] }
  useEffect(() => { log(mine) }, [mine])
  return <main className="p-4"><div className="flex gap-2">{['Mon', 'Tue'].map((d) => <GlassSoftButton key={d} onClick={() => setDay(d)}>{d}</GlassSoftButton>)}</div><GlassSeatPicker aria-label={`Desk on ${day}`} stage="Window" max={1} size="lg" rows={[{ label: 'N', seats: ['N1', 'N2', null, 'N3'] }, { label: 'S', seats: ['S1', 'S2', null, 'S3'] }]} taken={T[day]} value={mine[day] ?? []} onValueChange={(v) => setMine((m) => ({ ...m, [day]: v }))} /></main> }
export const PlainRow = () => { const [n, set] = useState(1); return <main className="p-4"><div role="tablist" className="flex gap-1 overflow-x-auto overflow-y-hidden" style={{ height: 40 }}>{['Suppen', 'Brot', 'Kuchen', 'Eingemachtes', 'Getränke'].map((t, i) => <button key={t} role="tab" onClick={() => set(i)} style={{ width: 140, flexShrink: 0, background: n === i ? '#ccc' : '' }}>{t}</button>)}</div><div className="h-[1400px]">{n}</div></main> }
