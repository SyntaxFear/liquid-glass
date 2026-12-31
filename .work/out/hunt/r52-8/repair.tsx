'use client'
// A repair desk: bikes come in, a job is booked into the calendar, worked on, signed for and given back.
import { useEffect, useState } from 'react'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassBarChart, GlassDonutChart } from '@/components/liquid-glass/glass-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassEventCalendar, type GlassEventCalendarEvent } from '@/components/liquid-glass/glass-event-calendar'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Job = { id: string; bike: string; who: string; state: 'In' | 'Working' | 'Ready' | 'Back'; done: number; note: string; log: { id: string; title: string; time: number }[] }
const NOW = Date.now()
const start: Job[] = [['Red tandem', 'Ana'], ['Folding bike', 'Kofi'], ['City bike', 'Mei'], ['Cargo bike', 'Mateo'], ['Racer', 'Yuki']].map(([bike, who], i) => ({ id: `R-10${i}`, bike, who, state: (['In', 'Working', 'Ready', 'In', 'Back'] as const)[i], done: [0, 40, 100, 0, 100][i], note: '', log: [{ id: 'in', title: 'Came in', time: NOW - (i + 1) * 864e5 }] }))
const TONE = { In: 'neutral', Working: 'orange', Ready: 'green', Back: 'neutral' } as const
const Dot = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><circle cx="12" cy="12" r="6" /></svg>
const items = [{ value: 'jobs', label: 'Jobs', icon: <Dot /> }, { value: 'week', label: 'Week', icon: <Dot /> }, { value: 'sums', label: 'Sums', icon: <Dot /> }] as const
export function App() {
  const [jobs, setJobs] = useState<Job[] | null>(null)
  const [at, setAt] = useState<string | null>('R-100')
  const [page, setPage] = useState<(typeof items)[number]['value']>('jobs')
  const [events, setEvents] = useState<GlassEventCalendarEvent[]>([{ value: 'R-101', label: 'Folding bike', start: '2026-10-14T09:00', end: '2026-10-14T11:00', tone: 'orange' }, { value: 'fair', label: 'Bike fair', start: '2026-10-15', end: '2026-10-16', tone: 'green' }])
  const [back, setBack] = useState<string | null>(null)
  const [range, setRange] = useState<GlassDateRange | null>(null)
  const [tries, setTries] = useState(0)
  const [tool, setTool] = useState(false)
  const [bar, setBar] = useState(3)
  useEffect(() => { const t = setTimeout(() => setJobs(start), 600); return () => clearTimeout(t) }, [])
  const job = jobs?.find((j) => j.id === at) ?? null
  const put = (id: string, now: Partial<Job>, log?: string) => setJobs((all) => all!.map((j) => (j.id === id ? { ...j, ...now, log: log ? [...j.log, { id: String(j.log.length), title: log, time: Date.now() }] : j.log } : j)))
  const count = (s: Job['state']) => jobs?.filter((j) => j.state === s).length ?? 0
  return <main className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-5 p-4 pb-28">
    <h1 className="text-2xl font-semibold">Spoke & Chain</h1>
    {!jobs ? <GlassSpinner label="Fetching the jobs" /> : page === 'jobs' ? (
      <GlassPanel className="h-[34rem]"><GlassResizablePanels orientation="horizontal">
        <GlassResizablePanel defaultSize={35} minSize="150px" collapsible><GlassListbox aria-label="Jobs" className="h-full rounded-s-[20px]" value={at} onValueChange={setAt} options={jobs.map((j) => ({ value: j.id, label: j.bike, description: j.who }))} /></GlassResizablePanel>
        <GlassResizableHandle label="Resize the list" />
        <GlassResizablePanel minSize={40}><div className="h-full overflow-y-auto p-4">{job ? <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
          <div className="flex flex-wrap items-center gap-3"><h2 className="text-lg font-semibold">{job.bike}</h2><GlassStatusDot tone={TONE[job.state]} label={job.state} /><GlassCopyButton size="sm" value={job.id} label={job.id} variant="soft" /></div>
          <div className="flex items-center gap-4"><GlassProgressCircle value={job.done} label="Done" /><div className="min-w-0 flex-1"><RangeSlider label="Done" value={job.done} step={10} onChange={(n) => put(job.id, { done: n, state: n === 0 ? 'In' : n === 100 ? 'Ready' : 'Working' })} /></div></div>
          <GlassTimeline aria-label="What happened" items={job.log} size="sm" />
          <div className="flex flex-wrap gap-2"><GlassButton onClick={() => setBack(job.id)} disabled={job.state !== 'Ready'}>Give back</GlassButton><GlassButton onClick={() => setTool(true)}>Tyre pressure</GlassButton></div>
        </div> : <p>Choose a job</p>}</div></GlassResizablePanel>
      </GlassResizablePanels></GlassPanel>
    ) : page === 'week' ? (
      <GlassEventCalendar aria-label="Workshop" className="h-[34rem]" events={events} onEventsChange={setEvents} now="2026-10-14T09:40" weekStartsOn={1} from="08:00" to="18:00" onCreate={(slot) => ({ value: crypto.randomUUID(), label: job?.bike ?? 'New job', ...slot })}
        renderEvent={(e) => <div className="grid gap-3"><b>{e.label}</b><GlassNativeSelect aria-label="Which bike" options={jobs.map((j) => ({ value: j.bike, label: j.bike }))} value={e.label} onValueChange={(v) => setEvents((all) => all.map((x) => (x.value === e.value ? { ...x, label: v! } : x)))} /><GlassPopoverClose onClick={() => { const was = events; setEvents(events.filter((x) => x.value !== e.value)); toast('Taken out', { action: { label: 'Undo', onAction: () => setEvents(was) } }) }}>Remove</GlassPopoverClose></div>} />
    ) : <>
      <GlassField name="span" className="max-w-sm"><GlassFieldLabel>Between</GlassFieldLabel><GlassDateRangePicker value={range} onValueChange={setRange} className="w-full" /></GlassField>
      <div className="grid gap-5 md:grid-cols-2"><GlassBarChart aria-label="By state" data={(['In', 'Working', 'Ready', 'Back'] as const).map((s) => ({ s, n: count(s) }))} x="s" series={[{ key: 'n', label: 'Jobs' }]} height={220} /><GlassDonutChart aria-label="Shares" data={(['In', 'Working', 'Ready', 'Back'] as const).map((s) => ({ label: s, value: count(s) }))} height={220} /></div>
      <GlassTable aria-label="All jobs"><GlassTableHeader><GlassTableRow><GlassTableHead>Bike</GlassTableHead><GlassTableHead>Owner</GlassTableHead><GlassTableHead>State</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{jobs.map((j) => <GlassTableRow key={j.id}><GlassTableCell>{j.bike}</GlassTableCell><GlassTableCell>{j.who}</GlassTableCell><GlassTableCell><GlassStatusDot tone={TONE[j.state]} label={j.state} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
    </>}
    <GlassTabBar className="fixed inset-x-0 bottom-4 z-10 mx-auto w-fit" aria-label="Pages" items={items} value={page} onValueChange={setPage} />
    <GlassFloatingWindow title="Tyre pressure" open={tool} onOpenChange={setTool} corner="bottom-end" width={260}><div className="grid justify-items-center gap-3"><GlassKnob aria-label="Pressure" min={1} max={9} step={0.5} value={bar} onValueChange={setBar} /><p>{bar} bar</p></div></GlassFloatingWindow>
    <GlassSheet side="right" open={!!back} onOpenChange={(o) => !o && setBack(null)}><GlassSheetContent><GlassSheetTitle>Give back {jobs?.find((j) => j.id === back)?.bike}</GlassSheetTitle><GlassSheetBody>
      <GlassForm onSubmit={async (v: any) => { await wait(500); if (!tries) { setTries(1); return { form: 'The till did not answer. Try once more.' } } if (v.at < '08:00') return { at: 'We open at eight.' }; put(back!, { state: 'Back', note: v.note }, 'Given back'); setBack(null); toast.success('Given back') }}>
        <GlassField name="pay"><RadioGroup label="Paid" name="pay" required options={[{ value: 'cash', label: 'Cash' }, { value: 'card', label: 'Card' }]} /><GlassFieldError match="valueMissing">How was it paid?</GlassFieldError></GlassField>
        <GlassField name="at"><GlassFieldLabel>Fetched at</GlassFieldLabel><GlassTimePicker required className="w-full" /><GlassFieldError match="valueMissing">Say when.</GlassFieldError></GlassField>
        <GlassField name="sign"><GlassFieldLabel>Signature</GlassFieldLabel><GlassSignaturePad required className="w-full" /><GlassFieldError match="valueMissing">Please sign.</GlassFieldError></GlassField>
        <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea className="w-full" /></GlassField>
        <GlassFormMessage /><GlassFormSubmit>Hand over</GlassFormSubmit>
      </GlassForm>
      <GlassCard className="mt-4 grid justify-items-center p-4"><GlassQrCode value={`https://spoke.example/${back}`} label="The receipt" className="w-32" /></GlassCard>
      <GlassSlideToConfirm onConfirm={async () => { await wait(300); setJobs((all) => all!.filter((j) => j.id !== back)); setBack(null); toast('Written off') }}>Slide to write off</GlassSlideToConfirm>
    </GlassSheetBody></GlassSheetContent></GlassSheet>
    <output data-state="" className="hidden">{JSON.stringify({ page, at, jobs: jobs?.map((j) => j.state + j.done).join(), events: events.map((e) => `${e.label} ${e.start}-${e.end}`), back, range, bar, tool })}</output>
    <GlassToaster />
  </main>
}
