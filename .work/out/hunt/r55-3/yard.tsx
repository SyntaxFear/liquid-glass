// A boat yard's office: the plan of the winter, what each boat costs, who asked and who came, the berths, and the crane by the tide.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const PLAN: GlassGanttTask[] = [
  { value: 'lift', label: 'Lift the Petrel out', start: '2026-11-02', end: '2026-11-02', progress: 100, locked: true },
  { value: 'wash', label: 'Wash the hull', start: '2026-11-03', end: '2026-11-04', after: 'lift', progress: 50 },
  { value: 'sand', label: 'Sand and fill', start: '2026-11-05', end: '2026-11-11', after: 'wash' },
  { value: 'paint', label: 'Two coats of paint', start: '2026-11-12', end: '2026-11-17', after: 'sand', tone: 'orange' },
  { value: 'engine', label: 'Engine out and back', start: '2026-11-09', end: '2026-11-20', after: 'lift', tone: 'purple' },
  { value: 'float', label: 'Afloat again', start: '2026-11-24', after: ['paint', 'engine'], milestone: true, tone: 'green' },
]
type Cost = { id: string; name: string; hours?: number | null; cost: number; children?: Cost[] }
const COSTS: Cost[] = [
  { id: 'petrel', name: 'Petrel', cost: 0, children: [
    { id: 'petrel-work', name: 'Work', cost: 0, children: [{ id: 'pw1', name: 'Washing', hours: 6, cost: 330 }, { id: 'pw2', name: 'Sanding', hours: 31, cost: 1705 }, { id: 'pw3', name: 'Painting', hours: 22, cost: 1210 }] },
    { id: 'petrel-parts', name: 'Paint and parts', cost: 0, children: [{ id: 'pp1', name: 'Primer, 5 l', cost: 184.5 }, { id: 'pp2', name: 'Anodes', cost: 46 }] },
  ] },
  { id: 'dunlin', name: 'Dunlin', cost: 0, children: [] },
  { id: 'skua', name: 'Skua', cost: 0, children: [] },
]
const sum = (c: Cost): number => c.cost + (c.children ?? []).reduce((s, x) => s + sum(x), 0)
const hours = (c: Cost): number => (c.hours ?? 0) + (c.children ?? []).reduce((s, x) => s + hours(x), 0)
const leaves = (c: Cost): Cost[] => (c.children ? c.children.flatMap(leaves) : [c])
const money = (n: number) => n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP' })
const COLUMNS: GlassTreeTableColumn<Cost>[] = [
  { accessor: 'name', header: 'Boat' },
  { accessor: 'hours', header: 'Hours', align: 'end', width: 80, cell: (c) => hours(c) || '–' },
  { accessor: 'cost', header: 'Cost', align: 'end', width: 110, cell: (c) => money(sum(c)) },
]
const SEASON = { this: [{ label: 'Asked for a price', value: 148 }, { label: 'Came to see', value: 61 }, { label: 'Signed', value: 34 }, { label: 'In the yard', value: 29 }], last: [{ label: 'Asked for a price', value: 120 }, { label: 'Came to see', value: 74 }, { label: 'Signed', value: 31 }, { label: 'In the yard', value: null }] }
const BERTHS = [
  { id: 'petrel', label: 'Petrel', lat: 50.3502, lng: -4.1302, detail: 'On the slip' },
  { id: 'dunlin', label: 'Dunlin', lat: 50.3509, lng: -4.1284, detail: 'Berth 4' },
  { id: 'skua', label: 'Skua', lat: 50.3496, lng: -4.1271, detail: 'Berth 11', color: '#d97706' },
]
type Page = 'plan' | 'costs' | 'people' | 'berths'
const NAMES: Record<Page, string> = { plan: 'The winter', costs: 'Costs', people: 'Who asked', berths: 'Berths' }

export function App() {
  const [page, setPage] = useState<Page>('plan')
  const [tasks, setTasks] = useState(PLAN)
  const [read, setRead] = useState<string | null>(null)
  const [task, setTask] = useState<GlassGanttTask | null>(null)
  const [costs, setCosts] = useState(COSTS)
  const [ticked, setTicked] = useState<string[]>([])
  const [bill, setBill] = useState(false)
  const [season, setSeason] = useState<keyof typeof SEASON>('this')
  const [step, setStep] = useState<number | null>(null)
  const [boat, setBoat] = useState<string | null>(null)
  const [crane, setCrane] = useState(false)
  const [hour, setHour] = useState<string | number | null>(9)
  const [minute, setMinute] = useState<string | number | null>(30)
  const [lift, setLift] = useState('09:30')
  const map = useRef<GlassMapHandle>(null)
  const tries = useRef(0)
  const wasTask = useRef(task); if (task) wasTask.current = task
  const chosen = useMemo(() => costs.flatMap(leaves).filter((c) => ticked.includes(c.id)), [costs, ticked])
  return (
    <GlassSidebarProvider>
      <GlassSidebar>
        <GlassSidebarContent>
          <GlassSidebarGroup>
            <GlassSidebarGroupLabel>Hollis Yard</GlassSidebarGroupLabel>
            <GlassSidebarGroupContent><GlassSidebarMenu>
              {(Object.keys(NAMES) as Page[]).map((p) => <GlassSidebarMenuItem key={p}><GlassSidebarMenuButton current={page === p} onClick={() => setPage(p)}>{NAMES[p]}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}
            </GlassSidebarMenu></GlassSidebarGroupContent>
          </GlassSidebarGroup>
        </GlassSidebarContent>
        <GlassSidebarFooter>
          <GlassUserMenu variant="plain" details side="top" align="start" user={{ name: 'Tom Hollis', email: 'tom@hollis.example', status: 'online' }} className="w-full">
            <GlassMenuItem onSelect={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Light or dark</GlassMenuItem>
            <GlassMenuItem onSelect={() => setCrane(true)}>Set the crane</GlassMenuItem>
          </GlassUserMenu>
        </GlassSidebarFooter>
      </GlassSidebar>
      <GlassSidebarInset className="min-w-0">
        <div className="mx-auto max-w-5xl p-4 pb-24 text-neutral-900 dark:text-white">
          <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-[28px] leading-9 font-semibold">{NAMES[page]}</h1><GlassSoftButton className="ms-auto" onClick={() => setCrane(true)}>Crane at <span data-lift="">{lift}</span></GlassSoftButton></div>
          {page === 'plan' && (
            <>
              <div className="mt-6" onClick={() => read && setTask(tasks.find((t) => t.value === read) ?? null)}>
                <GlassPanel className="p-4"><GlassGanttChart aria-label="The winter" tasks={tasks} now="2026-11-06" active={read} onActiveChange={setRead}
                  onTasksChange={(next) => { const was = tasks; setTasks(next); const f = next.find((t) => t.value === 'float')!; if (f.start !== was.find((t) => t.value === 'float')!.start) toast(`Afloat on ${f.start}`, { action: { label: 'Undo', onAction: () => setTasks(was) } }) }} /></GlassPanel>
              </div>
              <p data-float="" className="mt-3 text-sm">{tasks.map((t) => `${t.value} ${t.start}–${t.end ?? ''}`).join(' | ')}</p>
            </>
          )}
          {page === 'costs' && (
            <>
              <GlassTreeTable aria-label="Costs" className="mt-6" columns={COLUMNS} data={costs} defaultExpanded={['petrel']} selectable selected={ticked} onSelectedChange={setTicked} loadChildren={async (row) => {
                await later(700)
                if (row.id === 'skua' && tries.current++ === 0) throw new Error('off')
                const more = [{ id: row.id + '1', name: 'Mooring', cost: 240 }, { id: row.id + '2', name: 'Rigging', hours: 4, cost: 220 }]
                setCosts((all) => all.map((c) => (c.id === row.id ? { ...c, children: more } : c)))
              }} />
              <div className="mt-4 flex items-center gap-4"><p data-chosen="" className="text-sm">{chosen.length} lines, {money(chosen.reduce((s, c) => s + c.cost, 0))}</p><GlassButton disabled={!chosen.length} onClick={() => setBill(true)}>Write the bill</GlassButton></div>
            </>
          )}
          {page === 'people' && (
            <GlassPanel className="mt-6 p-4">
              <div className="mb-4 flex justify-end"><GlassTabs size="sm" aria-label="Season" value={season} onValueChange={setSeason} options={[{ value: 'this', label: 'This winter' }, { value: 'last', label: 'Last winter' }]} /></div>
              <GlassFunnelChart aria-label="From a question to a boat" data={SEASON[season]} active={step} onActiveChange={setStep} valueLabel="Boats" />
              <p data-step="" className="mt-3 text-sm">{step == null ? 'Point at a step.' : SEASON[season][step].label}</p>
            </GlassPanel>
          )}
          {page === 'berths' && (
            <>
              <div className="mt-6 max-w-60"><GlassSelect label="Boat" options={BERTHS.map((b) => ({ value: b.id, label: b.label }))} value={boat} onValueChange={setBoat} /></div>
              <GlassMap ref={map} className="mt-4 h-96" aria-label="Berths" places={BERTHS} selected={boat} onSelectedChange={setBoat} shapes={[{ kind: 'area', label: 'The basin', color: '#38bdf8', points: [[50.3514, -4.1296], [50.3513, -4.1262], [50.3491, -4.126], [50.3492, -4.1292]] }]} actions={<GlassButtonGroupItem aria-label="All boats" onClick={() => map.current?.fit()}>All</GlassButtonGroupItem>} />
            </>
          )}
        </div>
      </GlassSidebarInset>
      <GlassSheet open={!!task} onOpenChange={(o) => !o && setTask(null)}>
        <GlassSheetContent>
          <GlassSheetTitle>{wasTask.current?.label}</GlassSheetTitle>
          <GlassSheetBody><p>From {wasTask.current?.start} to {wasTask.current?.end ?? wasTask.current?.start}.</p></GlassSheetBody>
          <GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => setTasks((all) => all.map((t) => (t.value === task?.value ? { ...t, progress: 100 } : t)))}>It is done</GlassSheetClose></GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
      <GlassDialog open={bill} onOpenChange={setBill}>
        <GlassDialogContent>
          <GlassDialogTitle>The bill</GlassDialogTitle>
          <GlassReceipt variant="bare" currency="GBP" title="Hollis Yard" description="Turnchapel, Plymouth" items={chosen.map((c) => ({ id: c.id, title: c.name, price: c.cost }))} adjustments={[{ label: 'VAT, 20 %', amount: chosen.reduce((s, c) => s + c.cost, 0) * 0.2 }]} />
          <GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setTicked([]); toast.success('Bill sent') }}>Send it</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassDialog open={crane} onOpenChange={setCrane}>
        <GlassDialogContent>
          <GlassDialogTitle>When the crane lifts</GlassDialogTitle>
          <GlassFlipClock size="sm" label="Now, in Plymouth" timeZone="Europe/London" hour12={false} className="self-center" />
          <GlassWheelPicker aria-label="The lift" className="w-full">
            <GlassWheel aria-label="Hours" unit="h" options={Array.from({ length: 11 }, (_, i) => i + 7)} value={hour} onValueChange={setHour} />
            <GlassWheel aria-label="Minutes" unit="min" loop options={[0, 10, 20, 30, 40, 50].map((v) => ({ value: v, label: String(v).padStart(2, '0') }))} value={minute} onValueChange={setMinute} />
          </GlassWheelPicker>
          <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setLift(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`)}>Set it</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassToaster side="bottom" />
    </GlassSidebarProvider>
  )
}
void useEffect
