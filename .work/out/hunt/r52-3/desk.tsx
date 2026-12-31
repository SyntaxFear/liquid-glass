// A bicycle repair desk: jobs on a plan, parts in a tree, an order to the supplier, a price worked out, keys of one's own.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { HugeiconsIcon } from '@hugeicons/react'
import { AlarmClockIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(r, ms, v as T))
type Part = { id: string; name: string; price: number; left: number; children?: Part[] }
const PARTS: Part[] = [
  { id: 'brakes', name: 'Brakes', price: 0, left: 43, children: [{ id: 'pads', name: 'Brake pads', price: 9.5, left: 31 }, { id: 'cable', name: 'Brake cable', price: 4, left: 12 }] },
  { id: 'wheels', name: 'Wheels', price: 0, left: 18, children: [] },
  { id: 'chains', name: 'Chains', price: 0, left: 6, children: [] },
  { id: 'bell', name: 'Bell', price: 7, left: 2 },
]
const INSIDE: Record<string, Part[]> = { wheels: [{ id: 'spoke', name: 'Spoke, 262 mm', price: 0.8, left: 11 }, { id: 'tyre', name: 'Tyre 700 × 32', price: 28, left: 7 }], chains: [{ id: 'ch9', name: 'Chain, 9 gears', price: 19, left: 6 }] }
const COLS: GlassTreeTableColumn<Part>[] = [
  { accessor: 'name', header: 'Part' },
  { accessor: 'left', header: 'Left', align: 'end', width: 56 },
  { accessor: 'price', header: 'Price', align: 'end', width: 72, cell: (p) => (p.price ? `$${p.price.toFixed(2)}` : '') },
]
const FIRST: GlassGanttTask[] = [
  { value: 'gazelle', label: 'Gazelle, new chain', start: '2026-10-12', end: '2026-10-13', progress: 60 },
  { value: 'brompton', label: 'Brompton, brakes', start: '2026-10-14', end: '2026-10-15', after: 'gazelle', progress: 0 },
  { value: 'cargo', label: 'Cargo bike, wheel', start: '2026-10-16', end: '2026-10-20', after: 'brompton', progress: 0 },
]
const NAMES: Record<string, string> = { add: 'New job', parts: 'Parts', theme: 'Turn the light' }
type Page = 'plan' | 'job' | 'parts' | 'settings'
export function Desk() {
  const [page, setPage] = useState<Page>('plan')
  const [jobs, setJobs] = useState(FIRST)
  const [past, setPast] = useState<GlassGanttTask[][]>([])
  const [active, setActive] = useState<string | null>(null)
  const [job, setJob] = useState('gazelle')
  const [price, setPrice] = useState<Record<string, number | null>>({ gazelle: 64 })
  const [parts, setParts] = useState(PARTS)
  const [ticked, setTicked] = useState<string[]>([])
  const [qty, setQty] = useState<Record<string, number>>({})
  const [add, setAdd] = useState(false)
  const [keys, setKeys] = useState<Record<string, string>>({ add: 'mod+j', parts: 'mod+shift+p', theme: '' })
  const [tape, setTape] = useState<string[]>([])
  const [dark, setDark] = useState<'light' | 'dark' | 'system'>('light')
  const failed = useRef(false)
  useShortcut(keys.add, () => setAdd(true)); useShortcut(keys.parts, () => setPage('parts')); useShortcut(keys.theme, () => setDark((d) => (d === 'dark' ? 'light' : 'dark')))
  useEffect(() => { document.documentElement.dataset.theme = dark === 'system' ? 'light' : dark }, [dark])
  useEffect(() => { w().stock = () => setParts((p) => p.map((x) => (x.id === 'brakes' ? { ...x, children: x.children!.filter((c) => c.id !== 'cable') } : x))) }, [])
  const all = useMemo(() => { const out: Part[] = []; const walk = (l: Part[]) => l.forEach((p) => { out.push(p); if (p.children) walk(p.children) }); walk(parts); return out }, [parts])
  const order = ticked.map((id) => all.find((p) => p.id === id)).filter((p): p is Part => !!p)
  const it = jobs.find((j) => j.value === job)
  const change = (next: GlassGanttTask[]) => { log('tasks', next.map((t) => `${t.start}..${t.end}`)); setPast((p) => [...p, jobs]); setJobs(next); toast('The plan is changed', { action: { label: 'Undo', onAction: () => setJobs(jobs) } }) }
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassToaster />
      <GlassSidebar>
        <GlassSidebarContent aria-label="Desk"><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>
          {([['plan', 'Plan'], ['parts', 'Parts'], ['settings', 'Settings']] as const).map(([id, name]) => <GlassSidebarMenuItem key={id}><GlassSidebarMenuButton current={page === id} onClick={() => setPage(id)}>{name}</GlassSidebarMenuButton>{id === 'parts' && order.length > 0 && <GlassSidebarMenuBadge>{order.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}
        </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
        <GlassSidebarFooter><GlassThemeSwitcher variant="plain" size="sm" value={dark} onValueChange={setDark} /></GlassSidebarFooter>
      </GlassSidebar>
      <GlassSidebarInset className="min-w-0 px-5 py-4">
        <GlassSidebarTrigger className="mb-3" />
        {page === 'plan' && <>
          <GlassPageHeader title="This week" description={`${jobs.length} bicycles, two hands.`} actions={<GlassSoftButton size="lg" variant="solid" onClick={() => setAdd(true)}>New job {keys.add && <GlassKbd keys={keys.add} />}</GlassSoftButton>} />
          <GlassPanel className="p-4"><GlassGanttChart aria-label="Jobs" now="2026-10-14" tasks={jobs} onTasksChange={change} active={active} onActiveChange={(a) => { log('active', a); setActive(a) }} /></GlassPanel>
          <div className="mt-4 flex flex-wrap gap-2">{jobs.map((j) => <GlassButton key={j.value} size="sm" onClick={() => { setJob(j.value); setPage('job') }}>{String(j.label)}</GlassButton>)}</div>
          <div className="mt-6 h-[600px]"><GlassAnalogClock seconds size="md" label="In the shop" /></div>
        </>}
        {page === 'job' && it && <>
          <GlassPageHeader title={String(it.label)} description={`From ${it.start} to ${it.end}`} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setPage('plan')}>This week</button></GlassPageHeaderBack>}
            actions={<><GlassSoftButton size="lg" iconOnly aria-label="Remind" onClick={() => toast('Reminded')}><HugeiconsIcon icon={AlarmClockIcon} /></GlassSoftButton><GlassSoftButton size="lg" onClick={() => { const was = jobs; setJobs((j) => j.filter((x) => x.value !== it.value).map((x) => (x.after === it.value ? { ...x, after: undefined } : x))); setPage('plan'); toast(`${it.label} is off the plan`, { action: { label: 'Undo', onAction: () => setJobs(was) } }) }}>Delete</GlassSoftButton></>} />
          <GlassPanel className="flex max-w-md flex-col gap-5 p-5">
            <GlassField><GlassFieldLabel>Price</GlassFieldLabel>
              <div className="flex items-center gap-2">
                <GlassNumberInput value={price[job] ?? null} onValueChange={(v) => { log('price', v); setPrice((p) => ({ ...p, [job]: v })) }} min={0} className="min-w-0 flex-1" />
                <GlassPopover><GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger><GlassPopoverContent aria-label="Work out the price"><GlassCalculator size="sm" className="w-full" defaultValue={price[job] ?? 0} onResult={(r, sum) => { log('result', r, sum); setPrice((p) => ({ ...p, [job]: Math.max(0, r) })); setTape((t) => [...t, `${sum} = ${r}`]) }} /></GlassPopoverContent></GlassPopover>
              </div>
            </GlassField>
            <ul data-testid="tape">{tape.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </GlassPanel>
          <p className="mt-4 h-[700px]">Bring the lights along.</p>
        </>}
        {page === 'parts' && <>
          <GlassPageHeader title="Parts" description="What lies in the drawers." actions={<GlassSoftButton size="lg" onClick={() => setTicked([])} disabled={!order.length}>Untick</GlassSoftButton>} />
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[1fr_22rem]">
            <GlassTreeTable aria-label="Parts" columns={COLS} data={parts} selectable selected={ticked} onSelectedChange={(s) => { log('ticked', s); setTicked(s) }} defaultExpanded={['brakes']}
              loadChildren={async (row) => { log('load', row.id); await later(500); if (row.id === 'chains' && !failed.current) { failed.current = true; throw new Error('offline') } setParts((p) => p.map((x) => (x.id === row.id ? { ...x, children: INSIDE[row.id] } : x))) }} />
            <GlassShoppingCart title="Order" items={order.map((p) => ({ id: p.id, title: p.name, price: p.price, quantity: qty[p.id] ?? 1 }))} onQuantityChange={(id, n) => setQty((q) => ({ ...q, [id]: n }))} onRemove={(id) => setTicked((t) => t.filter((x) => x !== id))}
              adjustments={[{ label: 'Delivery', amount: order.length > 2 ? 'Free' : 6 }]} onCheckout={async () => { log('order', order.map((o) => `${o.id}×${qty[o.id] ?? 1}`)); await later(700) }} />
          </div>
        </>}
        {page === 'settings' && <>
          <GlassPageHeader sticky={false} title="Settings" />
          <GlassPanel className="flex max-w-lg flex-col gap-3 p-5">
            {Object.entries(NAMES).map(([id, name]) => <div key={id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,14rem)] items-center gap-3"><span id={`k-${id}`}>{name}</span><GlassShortcutRecorder aria-labelledby={`k-${id}`} className="w-full" value={keys[id]} onValueChange={(k) => { log('keys', id, k); setKeys((a) => ({ ...a, [id]: k })) }} refuse={(k) => { const o = Object.keys(keys).find((x) => x !== id && keys[x] === k); return o ? `That is “${NAMES[o]}”` : null }} /></div>)}
          </GlassPanel>
        </>}
      </GlassSidebarInset>
      <GlassDialog open={add} onOpenChange={setAdd}>
        <GlassDialogContent><GlassDialogTitle>New job</GlassDialogTitle><GlassDialogDescription>It is put behind the last one.</GlassDialogDescription>
          <GlassForm onSubmit={async ({ bike, work }: { bike: string; work: string }) => { await later(500); if (bike === 'Gazelle') return { bike: 'That one is here already.' }; const last = jobs.at(-1); const d = (n: number) => new Date(Date.parse((last?.end ?? '2026-10-12') as string) + n * 864e5).toISOString().slice(0, 10); setJobs((j) => [...j, { value: bike.toLowerCase(), label: `${bike}, ${work}`, start: d(1), end: d(2), after: last?.value }]); setAdd(false); setPage('plan'); toast.success(`${bike} is on the plan`) }}>
            <GlassField name="bike"><GlassFieldLabel>Bicycle</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Which one?</GlassFieldError></GlassField>
            <GlassField name="work"><GlassFieldLabel>What to do</GlassFieldLabel><GlassSelect placeholder="Choose" required className="w-full" options={['brakes', 'wheel', 'all of it'].map((v) => ({ value: v, label: v }))} /><GlassFieldError match="valueMissing">Choose something.</GlassFieldError></GlassField>
            <div className="flex items-center gap-3"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Put on the plan</GlassFormSubmit></div>
          </GlassForm>
        </GlassDialogContent>
      </GlassDialog>
    </GlassSidebarProvider>
  )
}
