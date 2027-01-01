// A mountain hut: who sleeps there, the works of the summer, the crew, its papers, and a screen in the hall that is locked when somebody else takes over.
import { useEffect, useRef, useState } from 'react'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5"><path d={d} /></svg>
const ICON = { guests: 'M3 19V6m0 9h18v4M7 11h10a4 4 0 0 1 4 4', works: 'M4 6h8M8 12h9M12 18h8', crew: 'M12 4v5M5 20v-5h14v5M12 9v6', papers: 'M6 3h9l4 4v14H6z' }
const PEOPLE = ['Ana Beridze', 'Mateo Silva', 'Lena Vogt', 'Yuki Tanaka', 'Omar Haddad', 'Nora Lindqvist', 'Tomás Oliveira']
const ACCOUNTS = [{ value: 'ana', name: 'Ana Beridze', email: 'ana@hut.example' }, { value: 'lena', name: 'Lena Vogt', email: 'lena@hut.example', status: 'busy' as const }]
const SKILL: Record<string, number[]> = { ana: [6, 9, 4, 8], mateo: [9, 5, 7, 3], lena: [4, 6, 9, 7], yuki: [8, 3, 6, 9], omar: [5, 7, 8, 4] }
const START: GlassGanttTask[] = [
  { value: 'roof', label: 'Roof', start: '2026-06-01', end: '2026-06-05', progress: 100 },
  { value: 'solar', label: 'Solar panels', start: '2026-06-08', end: '2026-06-12', after: 'roof', progress: 20 },
  { value: 'water', label: 'Water tank', start: '2026-06-10', end: '2026-06-16', tone: 'green' },
  { value: 'beds', label: 'New bunks in the north room', start: '2026-06-17', end: '2026-06-19', after: ['water', 'solar'] },
  { value: 'open', label: 'We open', start: '2026-06-22', milestone: true, after: 'beds' },
]
type Guest = { id: number; name: string; country: string; nights: string }
export function App() {
  const [me, setMe] = useState('ana'), user = ACCOUNTS.find((a) => a.value === me)!
  const [view, setView] = useState<'guests' | 'works' | 'crew' | 'papers'>('guests')
  const [guests, setGuests] = useState<Guest[] | null>(null), [adding, setAdding] = useState(false), [country, setCountry] = useState<string | null>(null)
  const [tasks, setTasks] = useState(START), [task, setTask] = useState<string | null>(null), [edit, setEdit] = useState<string | null>(null), [hands, setHands] = useState<Record<string, string[]>>({ solar: ['Mateo Silva'] }), [pick, setPick] = useState<string[]>([])
  const [who, setWho] = useState<string | null>(null), [boss, setBoss] = useState('lena')
  const [skills, setSkills] = useState<any[]>([])
  const [locked, setLocked] = useState(false), [next, setNext] = useState<string | null>(null)
  const [spent, setSpent] = useState(0)
  const regs = useRef(0), codes = useRef(0), files = useRef(0), before = useRef(START)
  useEffect(() => { const t = setTimeout(() => setGuests([{ id: 1, name: 'Ines Duarte', country: 'PT', nights: '2' }, { id: 2, name: 'Jonas Weber', country: 'DE', nights: '1' }]), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { setSkills([]); if (!who) return; const t = setTimeout(() => setSkills(['Cooking', 'Rescue', 'Repairs', 'Languages'].map((of, i) => ({ of, mark: SKILL[who]?.[i] ?? null }))), 600); return () => clearTimeout(t) }, [who])
  const names = new Intl.DisplayNames('en', { type: 'region' })
  const mateo: GlassOrgItem = { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen' }
  const crew: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Warden', children: [{ value: 'lena', label: 'Lena Vogt', description: 'House', children: [...(boss === 'lena' ? [mateo] : []), { value: 'yuki', label: 'Yuki Tanaka', description: 'Guests' }] }, { value: 'omar', label: 'Omar Haddad', description: 'Paths', children: boss === 'omar' ? [mateo] : [] }, { value: 'free', label: 'Open position', icon: <I d="M12 5v14M5 12h14" />, disabled: true }] }]
  const readOnly = me !== 'ana', current = tasks.find((t) => t.value === edit)
  const swap = (v: string) => { say('account ' + v); setNext(v); setLocked(true) }
  return (
    <GlassSidebarProvider storageKey={null} className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassSidebar><GlassSidebarContent aria-label="Hut"><GlassSidebarMenu>{([['guests', 'Guests'], ['works', 'Works'], ['crew', 'Crew'], ['papers', 'Papers']] as const).map(([v, l]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={view === v} onClick={() => setView(v)}><I d={ICON[v]} />{l}</GlassSidebarMenuButton>{v === 'guests' && guests && <GlassSidebarMenuBadge>{guests.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
        <GlassSidebarFooter><GlassUserMenu user={user} side="top" align="start" trigger={<GlassSidebarMenuButton size="lg" tooltip={user.name}><GlassAvatar name={user.name} className="size-8" aria-hidden /><span className="truncate">{user.name}</span></GlassSidebarMenuButton>}><GlassMenuItem onSelect={() => setLocked(true)}>Lock</GlassMenuItem><GlassMenuItem onSelect={() => setView('papers')}>Papers</GlassMenuItem><GlassMenuSeparator /><GlassUserMenuAccounts accounts={ACCOUNTS} value={me} onValueChange={swap} /></GlassUserMenu></GlassSidebarFooter><GlassSidebarRail /></GlassSidebar>
      <GlassSidebarInset className="min-w-0 p-4"><div className="mb-4 flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-2xl font-semibold capitalize">{view}</h1><div className="flex-1" />{view === 'guests' && <GlassButton onClick={() => setAdding(true)}>Check in</GlassButton>}{view === 'works' && <GlassDownloadButton label="Plan" filename="plan.json" onDownload={() => { say('plan ' + tasks.find((t) => t.value === 'beds')!.start); return new Blob([JSON.stringify(tasks)]) }} resetAfter={2500} />}</div>
        {view === 'guests' && (guests ? <GlassTable stack><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead>From</GlassTableHead><GlassTableHead numeric>Nights</GlassTableHead><GlassTableHead>Invoice</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{guests.map((g) => <GlassTableRow key={g.id}><GlassTableCell label="Guest">{g.name}</GlassTableCell><GlassTableCell label="From">{names.of(g.country)}</GlassTableCell><GlassTableCell label="Nights" numeric>{g.nights}</GlassTableCell><GlassTableCell label="Invoice"><GlassDownloadButton variant="soft" size="sm" iconOnly label={`Invoice of ${g.name}`} filename={`${g.id}.txt`} onDownload={async ({ signal, progress }) => { for (let i = 1; i <= 5; i++) { await wait(250); signal.throwIfAborted(); progress(i / 5) } if (++files.current === 1) throw new Error('printer'); return new Blob(['x']) }} onDownloadError={() => toast.error(`No invoice for ${g.name}`)} /></GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable> : <p>Fetching the book…</p>)}
        {view === 'works' && <div className="flex flex-col gap-4"><div onClick={() => { if (task && !readOnly) { setPick(hands[task] ?? []); setEdit(task) } }}><GlassGanttChart aria-label="Works" tasks={tasks.map((t) => ({ ...t, description: hands[t.value]?.join(', ') }))} now="2026-06-09" readOnly={readOnly} active={task} onActiveChange={(a) => { say('active ' + a); setTask(a) }} onTasksChange={(t) => { before.current = tasks; setTasks(t); say('moved'); toast('The plan has changed', { action: { label: 'Undo', onAction: () => setTasks(before.current) } }) }} onTaskChange={(t, was) => say(`${t.value} ${was.start}>${t.start}`)} /></div>
          <GlassPanel className="flex flex-wrap items-center justify-between gap-3 p-4"><div><h2 className="font-semibold">Time on the roof</h2><p className="text-sm">{Math.round(spent / 1000)} s written down</p></div><GlassStopwatch variant="plain" size="sm" precision={0} lappable={false} defaultValue={spent} onRunningChange={(r, ms) => r || setSpent(ms)} onReset={() => setSpent(0)} aria-label="Roof" /></GlassPanel></div>}
        {view === 'crew' && <div className="grid gap-4 lg:grid-cols-[2fr_1fr]"><div className="min-w-0"><GlassOrgChart aria-label="Crew" items={crew} value={who} onValueChange={(v) => { say('who ' + v); setWho(v) }} /></div>
          <GlassPanel className="min-w-0 self-start p-4">{who ? <><h2 className="font-semibold">{who === 'free' ? 'Open' : [...ACCOUNTS.map((a) => [a.value, a.name]), ['mateo', 'Mateo Silva'], ['yuki', 'Yuki Tanaka'], ['omar', 'Omar Haddad']].find(([v]) => v === who)?.[1]}</h2><GlassRadarChart key={who} aria-label="Skills" data={skills} x="of" max={10} height={220} series={[{ key: 'mark', label: 'Mark' }]} empty="Fetching" />{who === 'mateo' && <div className="mt-3"><GlassTabs aria-label="Reports to" value={boss} onValueChange={setBoss} options={[{ value: 'lena', label: 'House' }, { value: 'omar', label: 'Paths' }]} /></div>}</> : <p className="text-sm">Choose somebody.</p>}</GlassPanel></div>}
        {view === 'papers' && <div className="max-w-xl"><GlassItemGroup aria-label="Papers">{['Fire safety', 'Water, June', 'Insurance of the hut and of everything that stands in it'].map((n, i) => <GlassItem key={n} title={n} meta="1.2 MB" actions={<GlassDownloadButton variant="soft" size="sm" iconOnly label={`Download ${n}`} filename={`${n}.txt`} onDownload={async ({ signal, progress }) => { for (let k = 1; k <= 12; k++) { await wait(300); signal.throwIfAborted(); if (i !== 1) progress(k / 12) } return new Blob([n]) }} onDownloaded={() => toast.success(`${n} is there`)} />} />)}</GlassItemGroup></div>}
      </GlassSidebarInset>
      <GlassSheet open={adding} onOpenChange={setAdding}><GlassSheetContent><GlassSheetTitle>Check in</GlassSheetTitle><GlassSheetBody><GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(700); if (++regs.current === 1) return { country: 'The border book has no such country today.' }; setGuests((g) => [...(g ?? []), { id: Date.now(), name: v.name, country: v.country, nights: v.nights }]); setAdding(false); setCountry(null); toast.success(`${v.name} is in`) }}>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">A name, please.</GlassFieldError></GlassField>
        <GlassField name="country"><GlassFieldLabel>Country of the passport</GlassFieldLabel><GlassCountryPicker required value={country} onValueChange={(c) => { say('country ' + c); setCountry(c) }} suggested={['GE', 'TR']} className="w-full" /><GlassFieldError /></GlassField>
        <GlassField name="nights"><GlassFieldLabel>Nights</GlassFieldLabel><GlassInput inputMode="numeric" defaultValue="1" className="w-full" /></GlassField><GlassFormMessage /><GlassFormSubmit>Check in</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={!!edit} onOpenChange={(o) => { if (!o) setEdit(null) }}><GlassDialogContent className="w-[min(44rem,calc(100%-2rem))]"><GlassDialogTitle>Who does it: {current?.label}</GlassDialogTitle><GlassTransferList aria-label="Hands" className="h-96" filterable options={PEOPLE.map((p) => ({ value: p, label: p, disabled: p === 'Nora Lindqvist', description: p === 'Nora Lindqvist' ? 'Away' : undefined }))} value={pick} onValueChange={(v) => { say('hands ' + v.length); setPick(v) }} toLabel="On the job" />
        <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => setHands((h) => ({ ...h, [edit!]: pick }))}>Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassLockScreen locked={locked} onLockedChange={(l) => { say('locked ' + l); setLocked(l); if (!l && next) { setMe(next); setNext(null); toast(`Hello, ${ACCOUNTS.find((a) => a.value === next)!.name}`) } }} check={async (c) => { await wait(500); return ++codes.current > 1 && c === '0000' }} wallpaper={<div className="size-full bg-[#21424a]"><div className="absolute bottom-0 h-1/3 w-full bg-[#7a5b3c]" /></div>} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch" onClick={() => say('torch')}>T</GlassButton>}><GlassItemGroup><GlassItem title={next ? `${ACCOUNTS.find((a) => a.value === next)!.name} takes over` : 'Back soon'} description="Ring the bell twice" /></GlassItemGroup></GlassLockScreen><GlassToaster />
    </GlassSidebarProvider>
  )
}
export function Wall() { const [p, setP] = useState('hut'); return <div className="flex min-h-dvh flex-col items-center gap-6 p-6"><GlassFlipClock className="w-full max-w-2xl" label={p === 'hut' ? 'In the hut' : 'In Tokyo'} timeZone={p === 'hut' ? undefined : 'Asia/Tokyo'} hour12={false} /><GlassTabs aria-label="Where" value={p} onValueChange={setP} options={[{ value: 'hut', label: 'Hut' }, { value: 'tokyo', label: 'Tokyo' }]} /></div> }
