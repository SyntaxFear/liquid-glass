// A vineyard's office: a plan, what it costs, how it goes; and the coffee desk: prices, beans, traders.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassCandlestickChart, type GlassCandle } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassNotificationBell, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'

const PLAN: GlassGanttTask[] = [
  { value: 'prune', label: 'Pruning', start: '2026-10-05', end: '2026-10-09', progress: 100 },
  { value: 'tie', label: 'Tying the vines', start: '2026-10-12', end: '2026-10-16', progress: 40, after: 'prune' },
  { value: 'harvest', label: 'Harvest', start: '2026-10-19', end: '2026-10-28', after: 'tie', tone: 'purple', description: 'Forty people' },
  { value: 'press', label: 'Pressing', start: '2026-10-29', end: '2026-10-30', after: 'harvest' },
  { value: 'taste', label: 'First tasting', start: '2026-11-04', milestone: true, after: 'press', tone: 'pink' },
]
const DAY = 864e5, days = (t: GlassGanttTask) => Math.round((+new Date(t.end ?? t.start) - +new Date(t.start)) / DAY) + 1
const RATE: Record<string, number> = { prune: 300, tie: 240, harvest: 2100, press: 900, taste: 400 }
type Row = { id: string; name: string; days: number; cost: number; children?: Row[] }
const money = (v: number) => v.toLocaleString('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const COLUMNS: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Work' }, { accessor: 'days', header: 'Days', align: 'end', width: 64 }, { accessor: 'cost', header: 'Cost', align: 'end', width: 92, cell: (r) => money(r.cost) }]
const say = (s: string) => ((window as any).said ??= []).push(s)
const candles = (seed: number, n = 30): (GlassCandle & { day: string })[] => Array.from({ length: n }, (_, i) => { const at = (k: number) => 3 + seed / 5 + 0.3 * Math.sin((k + seed) / 4); const [open, close] = [at(i), at(i + 1)]; return { day: new Date(Date.UTC(2026, 8, 1 + i)).toISOString().slice(0, 10), open, close, high: Math.max(open, close) + 0.05, low: Math.min(open, close) - 0.05 } })
const BEANS = ['Mill', 'Orchard', 'Harbour', 'Attic', 'Garden', 'Tower', 'Barn', 'Bridge'].map((name, i) => ({ name, height: 900 + i * 130, marks: 80 + ((i * 7) % 11), kind: i % 2 ? 'Washed' : 'Natural' }))
type Page = 'plan' | 'cost' | 'how' | 'desk'
export function App() {
  const [page, setPage] = useState<Page>('plan')
  const [tasks, setTasks] = useState<GlassGanttTask[] | null>(null)
  const [task, setTask] = useState<string | null>(null)
  const [edit, setEdit] = useState<string | null>(null)
  const [ticked, setTicked] = useState<string[]>([])
  const [ask, setAsk] = useState(false)
  const [news, setNews] = useState<readonly GlassNotification[]>([])
  const [bean, setBean] = useState<number | null>(null)
  const [range, setRange] = useState<string>('30')
  const [kind, setKind] = useState<string | null>(null)
  const saves = useRef(0)
  useEffect(() => { const t = setTimeout(() => setTasks(PLAN), 800); return () => clearTimeout(t) }, [])
  const tell = (title: string, description?: string) => setNews((all) => [{ id: `${Date.now()}-${all.length}`, title, description, time: new Date() }, ...all])
  const save = (next: GlassGanttTask[]) => {
    const was = tasks!; setTasks(next); say('tasks')
    setTimeout(() => { if (++saves.current === 2) { setTasks(was); toast.error('Not saved', { description: 'It is as it was' }); tell('Not saved') } else tell('The plan has changed') }, 900)
  }
  const costs = useMemo<Row[]>(() => { const row = (t: GlassGanttTask): Row => ({ id: t.value, name: String(t.label), days: days(t), cost: days(t) * (RATE[t.value] ?? 100) }); const all = (tasks ?? []).map(row); const sum = (id: string, name: string, c: Row[]): Row => ({ id, name, children: c, days: c.reduce((a, b) => a + b.days, 0), cost: c.reduce((a, b) => a + b.cost, 0) }); return tasks ? [sum('field', 'In the field', all.filter((r) => ['prune', 'tie', 'harvest'].includes(r.id))), sum('cellar', 'In the cellar', all.filter((r) => !['prune', 'tie', 'harvest'].includes(r.id)))] : [] }, [tasks])
  const flow = (tasks ?? []).flatMap((t) => ([] as string[]).concat((t.after as any) ?? []).map((from) => ({ from, to: t.value })))
  const editing = tasks?.find((t) => t.value === edit)
  const beans = kind && kind !== 'all' ? BEANS.filter((b) => b.kind === kind) : BEANS
  const PAGES: [Page, string, any][] = [['plan', 'Plan', 'calendar'], ['cost', 'Costs', 'file'], ['how', 'How it goes', 'arrow-up'], ['desk', 'Coffee desk', 'star']]
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassSidebar><GlassSidebarContent aria-label="Office"><GlassSidebarMenu>{PAGES.map(([id, name, icon]) => <GlassSidebarMenuItem key={id}><GlassSidebarMenuButton current={page === id} onClick={() => setPage(id)}><Glyph name={icon} /> {name}</GlassSidebarMenuButton>{id === 'cost' && ticked.length > 0 && <GlassSidebarMenuBadge>{ticked.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset className="p-4">
        <header className="mb-5 flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-xl font-semibold">{PAGES.find(([id]) => id === page)![1]}</h1><GlassNotificationBell className="ms-auto" items={news} onItemsChange={setNews} /></header>
        {page === 'plan' && <div className="flex flex-col gap-4">
          <GlassGanttChart aria-label="The vineyard" now="2026-10-14" tasks={tasks ?? []} onTasksChange={save} onTaskChange={(t, was) => say(`${t.value} ${was.start}>${t.start}..${t.end}`)} active={task} onActiveChange={(t) => t && setTask(t)} />
          <div className="flex items-center gap-3"><GlassButton disabled={!task} onClick={() => setEdit(task)}>{task ? `Edit ${tasks?.find((t) => t.value === task)?.label}` : 'Choose a task'}</GlassButton><GlassButton onClick={() => { const was = tasks!; setTasks(was.filter((t) => t.value !== 'press')); toast('Pressing is off', { action: { label: 'Undo', onAction: () => setTasks(was) } }) }}>Drop pressing</GlassButton></div>
        </div>}
        {page === 'cost' && <div className="flex max-w-xl flex-col gap-4">
          <GlassTreeTable aria-label="Costs" columns={COLUMNS} data={costs} defaultExpanded={['field']} selectable selected={ticked} onSelectedChange={(s) => { say('ticked ' + s); setTicked(s) }} />
          <GlassButton disabled={!ticked.length} onClick={() => setAsk(true)}>Take out {ticked.length || ''}</GlassButton>
        </div>}
        {page === 'how' && <div className="max-w-md"><GlassFlowDiagram aria-label="What waits for what" nodes={(tasks ?? []).map((t) => ({ id: t.value, label: String(t.label), description: `${t.start}`, tone: t.progress === 100 ? 'green' : undefined }) as any)} data={flow} active={task} onActiveChange={(t) => t && setTask(t)} /><p className="mt-3 text-sm">Read: {task ?? 'nothing'}</p></div>}
        {page === 'desk' && <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassPanel className="flex min-w-0 flex-col gap-4 p-5"><GlassSelect label="Kind" value={kind} onValueChange={(v) => { setKind(v); setBean(null) }} placeholder="All beans" options={[{ value: 'all', label: 'All' }, { value: 'Washed', label: 'Washed' }, { value: 'Natural', label: 'Natural' }]} /><GlassScatterPlot aria-label="Beans" data={beans} x="height" xLabel="Height" y="marks" yLabel="Marks" label="name" group="kind" active={bean} onActiveChange={(b) => { if (b !== null) setBean(b) }} /></GlassPanel>
          <GlassPanel className="flex min-w-0 flex-col gap-4 p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">{bean === null ? 'All beans' : beans[bean]?.name}</h2><GlassTabs aria-label="Range" size="sm" value={range} onValueChange={(v) => setRange(v)} options={[{ value: '30', label: '30 days' }, { value: '7', label: '7 days' }]} /></div><GlassCandlestickChart aria-label="Price" data={candles(bean === null ? 9 : beans[bean]?.height % 9, 30).slice(-range)} x="day" format={{ style: 'currency', currency: 'USD' }} /><GlassButton onClick={() => { say('buy ' + (bean === null ? '-' : beans[bean].name)); toast.success('Bought') }}>Buy a sack</GlassButton></GlassPanel>
        </div>}
      </GlassSidebarInset>
      <GlassSheet side="right" open={!!editing} onOpenChange={(o) => !o && setEdit(null)}><GlassSheetContent><GlassSheetTitle>{editing?.label ?? ''}</GlassSheetTitle><GlassSheetBody>
        {editing && <GlassForm onSubmit={async ({ label, progress }: any) => { await new Promise((d) => setTimeout(d, 400)); if (label === 'No') return { label: 'That is no name.' }; setTasks((all) => all!.map((t) => (t.value === edit ? { ...t, label, progress: Number(progress) } : t))); setEdit(null); tell(`${label} was changed`) }}>
          <GlassField name="label"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={String(editing.label)} className="w-full" /><GlassFieldError match="valueMissing">It needs a name.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="progress"><GlassFieldLabel>Done, per cent</GlassFieldLabel><GlassNumberInput min={0} max={100} step={10} defaultValue={editing.progress ?? 0} /></GlassField><GlassFormMessage /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>}
      </GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={ask} onOpenChange={setAsk} alert><GlassDialogContent><GlassDialogTitle>Take out {ticked.length} works?</GlassDialogTitle><GlassDialogDescription>They leave the plan too.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = tasks!; const n = ticked; setTasks(was.filter((t) => !n.includes(t.value))); setTicked([]); toast(`${n.length} taken out`, { action: { label: 'Undo', onAction: () => { setTasks(was) } } }) }}>Take out</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </GlassSidebarProvider>
  )
}
