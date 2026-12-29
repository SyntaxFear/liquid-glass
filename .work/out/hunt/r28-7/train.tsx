// A trainer's session: a stopwatch, the runs in a table, a shape of the week, keys of one's own; tasks with their time in tabs.
import { useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = globalThis as any; w.log = []
const min = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`
export const Train = () => {
  const [running, setRunning] = useState(false), [laps, setLaps] = useState<number[]>([]), [saved, setSaved] = useState<{ n: number; laps: number[] }[]>([]), [key, setKey] = useState('space'), [at, setAt] = useState(0), [part, setPart] = useState<'watch' | 'tasks'>('watch')
  const [tasks, setTasks] = useState([{ value: 'a', label: 'Draw the invitation', spent: 5025000 }, { value: 'b', label: 'Call the hall', spent: 0 }]), [task, setTask] = useState<string | null>('a')
  useShortcut(key, (e: any) => { e?.preventDefault?.(); setRunning((r) => !r) })
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24">
      <GlassPageHeader title="Tuesday" description={running ? 'On the track' : `${laps.length} laps, ${saved.length} runs kept`} back={<GlassBreadcrumb><GlassBreadcrumbItem href="#w">Weeks</GlassBreadcrumbItem><GlassBreadcrumbItem href="#w9">Week 9</GlassBreadcrumbItem><GlassBreadcrumbItem>Tuesday</GlassBreadcrumbItem></GlassBreadcrumb>}
        actions={<GlassSoftButton size="lg" variant="solid" disabled={running || !laps.length} onClick={() => setSaved((s) => [{ n: s.length + 1, laps }, ...s])}>Keep the run</GlassSoftButton>}><GlassTabs aria-label="Part" value={part} onValueChange={setPart} options={[{ value: 'watch', label: 'Track' }, { value: 'tasks', label: 'Tasks' }]} /></GlassPageHeader>
      {part === 'watch' ? <div className="grid items-start gap-6 md:grid-cols-[auto_1fr]">
        <div className="grid gap-4"><GlassStopwatch aria-label="Run" className="w-full md:w-80" running={running} onRunningChange={(r, ms) => { w.log.push(`${r ? 'start' : 'stop'} ${Math.round(ms / 100) / 10}`); setRunning(r); setAt(ms) }} laps={laps} onLapsChange={(l) => { w.log.push('laps ' + l.length); setLaps(l) }} onReset={() => { w.log.push('reset'); setAt(0) }} />
          <GlassShortcutRecorder bare aria-label="Start and stop" value={key} onValueChange={setKey} className="w-full" /></div>
        <GlassPanel className="p-4"><GlassRadarChart aria-label="Laps by day" height={240} data={['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => ({ d, laps: d === 'Tue' ? laps.length + saved.reduce((n, s) => n + s.laps.length, 0) : [4, 0, 7, 3, 6][i] }))} x="d" series={[{ key: 'laps', label: 'Laps' }]} /></GlassPanel>
        <GlassTable aria-label="Runs" className="md:col-span-2"><GlassTableHeader><GlassTableRow><GlassTableHead>Run</GlassTableHead><GlassTableHead numeric>Laps</GlassTableHead><GlassTableHead numeric>Time</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{saved.map((s) => <GlassTableRow key={s.n}><GlassTableCell>Run {s.n}</GlassTableCell><GlassTableCell numeric>{s.laps.length}</GlassTableCell><GlassTableCell numeric>{(s.laps.reduce((a, b) => a + b, 0) / 1000).toFixed(2)}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
      </div> : <GlassBrowserTabs aria-label="Tasks" items={tasks} onItemsChange={(i) => setTasks(i as any)} value={task} onValueChange={setTask} onAdd={() => { const value = 't' + Date.now(); setTasks((t) => [...t, { value, label: 'New task', spent: 0 }]); setTask(value) }}>
        {tasks.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} keepMounted className="mt-4"><GlassPanel className="flex w-80 max-w-full flex-col gap-4 p-5"><div><div className="font-semibold">{t.label}</div><p data-spent="" className="text-sm opacity-70">{min(t.spent)} so far</p></div><GlassStopwatch variant="plain" size="sm" precision={0} lappable={false} aria-label={t.label} defaultValue={t.spent} onRunningChange={(r, ms) => { w.log.push(`${t.value} ${r} ${Math.round(ms / 1000)}`); if (!r) setTasks((all) => all.map((x) => (x.value === t.value ? { ...x, spent: ms } : x))) }} onReset={() => setTasks((all) => all.map((x) => (x.value === t.value ? { ...x, spent: 0 } : x)))} className="w-full" /></GlassPanel></GlassBrowserTabsPanel>)}</GlassBrowserTabs>}
      <GlassDialog><GlassDialogTrigger asChild><GlassButton className="mt-4">Quick time</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Quick time</GlassDialogTitle><GlassStopwatch variant="plain" aria-label="Quick" className="w-full" /><GlassDialogFooter><GlassDialogClose>Shut</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><p data-at="" className="mt-3 text-sm">Last stop {min(at)}</p><div className="h-[700px]" />
    </main>
  )
}
