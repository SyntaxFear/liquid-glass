import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w['L' + n] = [...(w['L' + n] ?? []), v])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const START: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Lena, with the town hall', locked: true },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'windows', label: 'Windows', start: '2026-10-14', end: '2026-10-23', progress: 20, after: 'plan', tone: 'orange' },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', progress: 0, after: ['roof', 'windows'] },
  { value: 'in', label: 'Move in', start: '2026-11-13', milestone: true, after: 'walls', tone: 'green' },
]
const CREW = ['Ana Beridze', 'Chidi Okafor', 'Farah Aziz', 'Ingrid Dahl', 'Kwame Mensah', 'Lucía Ortega', 'Mateo Silva', 'Mei Chen'].map((n, i) => ({ value: 'p' + i, label: n, group: i < 4 ? 'Carpenters' : 'Painters', disabled: i === 2, icon: <GlassAvatar name={n} size="xs" aria-hidden /> }))
const Plan = () => <svg role="img" aria-label="The flat from above" viewBox="0 0 480 260" className="block w-full bg-[#e4ebf2] text-[#3d5066]"><path d="M40 30h400v200H40zM200 30v70M200 150v80M290 230v-90M290 90V30" fill="none" stroke="currentColor" strokeWidth="6" /></svg>
type Report = { id: number; what: string; ink: GlassDrawing }
export const House = () => {
  const [toast] = useState(() => createToaster())
  const [tasks, setTasks] = useState(START)
  const was = useRef(START)
  const [on, setOn] = useState<string | null>(null)
  const [crew, setCrew] = useState<Record<string, string[]>>({ roof: ['p0', 'p1'] })
  const [team, setTeam] = useState(false)
  const [picked, setPicked] = useState<string[]>([])
  const [side, setSide] = useState(false)
  const [ink, setInk] = useState<GlassDrawing | null>(null)
  const [reports, setReports] = useState<Report[]>([])
  const [across, setAcross] = useState('vertical')
  w.state = { tasks: tasks.map((t) => `${t.value} ${t.start} ${t.end ?? ''}`), on, crew, reports: reports.map((r) => [r.what, r.ink.strokes.length]), ink: ink?.strokes.length ?? 0, picked, team, side }
  const task = tasks.find((t) => t.value === (on ?? 'roof'))!
  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 text-neutral-900 dark:text-white">
      <GlassPageHeader title="Mill House" description="Five weeks, and then we move in" actions={<><GlassSoftButton size="lg" onClick={() => { setPicked(crew[task.value] ?? []); setTeam(true) }}>Crew</GlassSoftButton><GlassSoftButton size="lg" variant="solid" onClick={() => setSide(true)}>Report</GlassSoftButton></>} />
      <main className="grid grid-cols-1 gap-8">
        <section id="plan"><GlassGanttChart aria-label="The house" now="2026-10-16" tasks={tasks} active={on} onActiveChange={(v) => v && setOn(v)}
          onTasksChange={async (next) => { const before = tasks; setTasks(next); log('moved', next.map((t) => t.start.slice(5)).join()); await wait(300); if (next.some((t) => t.value === 'in' && t.start > '2026-12-01')) { setTasks(before); toast('Too late', { description: 'The lease ends on 1 December' }) } else { was.current = before; toast('Moved', { action: { label: 'Undo', onAction: () => setTasks(before) } }) } }} /></section>
        <p id="who">{task.label}: {(crew[task.value] ?? []).map((p) => CREW[+p.slice(1)].label).join(', ') || 'nobody yet'}</p>
        <section id="flow"><div className="mb-3 flex justify-between"><h2 className="text-xl font-semibold">What waits for what</h2><GlassTabs aria-label="Way" size="sm" value={across} onValueChange={setAcross} options={[{ value: 'vertical', label: 'Down' }, { value: 'horizontal', label: 'Across' }]} /></div>
          <GlassPanel className="p-5"><GlassFlowDiagram aria-label="What waits for what" orientation={across as 'vertical'} active={on} onActiveChange={(v) => v && setOn(v)} nodes={tasks.map((t) => ({ id: t.value, label: t.label, description: `${t.start.slice(5)} to ${(t.end ?? t.start).slice(5)}`, tone: t.tone as 'orange' }))} data={tasks.flatMap((t) => [t.after ?? []].flat().map((from) => ({ from, to: t.value })))} /></GlassPanel></section>
        <section id="reports" className="grid gap-4 sm:grid-cols-3">{reports.map((r) => <GlassPanel key={r.id} className="grid gap-2 p-3"><GlassDrawingCanvas readOnly aria-label={r.what} value={r.ink}><Plan /></GlassDrawingCanvas><span className="text-sm">{r.what}</span></GlassPanel>)}</section>
      </main>
      <GlassDialog open={team} onOpenChange={setTeam}><GlassDialogContent className="w-[min(40rem,calc(100vw-2rem))]"><GlassDialogTitle>Crew for {task.label}</GlassDialogTitle>
        <GlassForm onSubmit={async () => { await wait(300); setCrew((c) => ({ ...c, [task.value]: picked })); setTeam(false); toast('Crew saved') }}><GlassField name="crew"><GlassFieldLabel>People</GlassFieldLabel><GlassTransferList className="h-80" options={CREW} value={picked} onValueChange={setPicked} filterable required size="sm" fromLabel="Free" toLabel="Crew" /><GlassFieldError match="valueMissing">Take one person at least.</GlassFieldError></GlassField>
          <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Save</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog>
      <GlassSheet open={side} onOpenChange={setSide}><GlassSheetContent><GlassSheetTitle>Something is wrong</GlassSheetTitle>
        <GlassSheetBody><GlassForm id="report" onSubmit={async (v: any) => { log('sent', String(v.where).slice(0, 22)); await wait(400); setReports((l) => [...l, { id: l.length, what: v.what, ink: ink! }]); setInk(null); setSide(false); toast('Thank you') }}>
          <GlassField name="where"><GlassFieldLabel>Where?</GlassFieldLabel><GlassDrawingCanvas required value={ink} onValueChange={setInk}><Plan /></GlassDrawingCanvas><GlassFieldHint>A circle will do.</GlassFieldHint><GlassFieldError match="valueMissing">Mark the place first.</GlassFieldError></GlassField>
          <GlassField name="what"><GlassFieldLabel>What?</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say what it is.</GlassFieldError></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster toaster={toast} title="Notes" />
    </div>
  )
}
