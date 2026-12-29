// Any part of list 7, by ?part=, in any frame of the kit, by ?frame=. State is kept above the whole page; every callback is written down.
import { useState, type ReactNode } from 'react'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCarousel, GlassCarouselItem, GlassCarouselSlides, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldset } from '@/components/liquid-glass/glass-field'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

const w = globalThis as any; w.log = []; const say = (...a: unknown[]) => void w.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const q = new URLSearchParams(location.search), text = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const tile = ({ z, x, y }: { z: number; x: number; y: number }) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${(x + y) % 2 ? '#dfe6da' : '#cfe0ea'}" d="M0 0h256v256H0z"/><text x="20" y="40">${z}/${x}/${y}</text></svg>`)}`
const FILES = [{ name: 'Letter.txt', size: 300, src: text('Dear harbour,\n'.repeat(80)) }, { name: 'days.ts', size: 90, src: text('export const a = 1\n'.repeat(90)) }, { name: 'Old.zip', size: 9000, src: text('x') }]
const TASKS = [{ value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100 }, { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' }, { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', after: 'roof' }]
const ORG = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'kai', label: 'Kai Ito' }, { value: 'noa', label: 'Noa Levi' }] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }] }]
const PLACES = [{ id: 'a', label: 'Lantern Hotel', lat: 38.2027, lng: -32.982 }, { id: 'b', label: 'Pier House', lat: 38.2193, lng: -32.9966 }, { id: 'c', label: 'Garden Rooms', lat: 38.2105, lng: -33.0232 }]
const TEAM = [{ id: 'yuki', name: 'Yuki Ono', score: 1204 }, { id: 'ana', name: 'Ana Beridze', score: 1130 }, { id: 'kwame', name: 'Kwame Mensah', score: 1088 }, { id: 'priya', name: 'Priya Raman', score: 1042 }, { id: 'mina', name: 'Mina Sato', score: 702, me: true }]

const frame = q.get('frame') ?? 'page', part = q.get('part') ?? 'seat'
const useParts = () => {
  const [seats, setSeats] = useState<string[]>([]), [grad, setGrad] = useState('linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)'), [zone, setZone] = useState<string | null>(null), [tasks, setTasks] = useState<any[]>(TASKS), [who, setWho] = useState<string | null>(null), [open, setOpen] = useState<string[]>(['ana', 'mateo']), [spot, setSpot] = useState<string | null>(null), [view, setView] = useState<any>({ lat: 38.21, lng: -33, zoom: 13 }), [files, setFiles] = useState(FILES), [team, setTeam] = useState<any[]>(TEAM), [now, setNow] = useState<string | null>(null), [acts, setActs] = useState(['timer', 'song']), [last, setLast] = useState<string | null>(null), [err, setErr] = useState<string | null>(null), [ix, setIx] = useState(0)
  const all: Record<string, () => ReactNode> = {
    seat: () => <GlassSeatPicker aria-label={frame === 'form' ? undefined : 'Seats'} rows={['A', 'B', 'C', 'D'].map((r) => ({ label: r, seats: [r + 1, r + 2, null, r + 3, r + 4] }))} taken={['A3']} max={3} value={seats} onValueChange={(v) => { say('seats', v); setSeats(v) }} />,
    seatown: () => <GlassSeatPicker rows={['A', 'B', 'C', 'D'].map((r) => ({ label: r, seats: [r + 1, r + 2, null, r + 3, r + 4] }))} taken={['A3']} defaultValue={['B1']} max={3} />,
    gradient: () => <GlassGradientPicker aria-label={frame === 'form' ? undefined : 'Cover'} value={grad} onValueChange={(v) => { say('grad', v); setGrad(v) }} onValueCommit={(v) => say('commit', v)} presets={['linear-gradient(90deg, #00c3d0, #0088ff)']} />,
    gradpanel: () => <GlassGradientPanel presets={["linear-gradient(90deg, #00c3d0, #0088ff)"]} aria-label={frame === 'form' ? undefined : 'Cover'} value={grad} onValueChange={(v) => { say('grad', v); setGrad(v) }} onValueCommit={(v) => say('commit', v)} />,
    zone: () => <GlassTimeZonePicker required={q.has('required')} aria-label={frame === 'form' ? undefined : 'Zone'} value={zone} onValueChange={(v) => { say('zone', v); setZone(v) }} className="w-full" />,
    zonelocal: () => <GlassTimeZonePicker aria-label={frame === 'form' ? undefined : 'Zone'} defaultValue="local" className="w-full" />,
    gantt: () => <GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={(t) => { say('tasks', t.map((x: any) => x.start)); setTasks(q.has('sort') ? [...t].sort((a: any, b: any) => b.start.localeCompare(a.start)) : t) }} now="2026-10-16" />,
    org: () => <GlassOrgChart aria-label="The house" items={ORG} value={who} onValueChange={(v) => { say('who', v); setWho(v) }} expanded={open} onExpandedChange={(v) => { say('open', v); setOpen(v) }} />,
    map: () => <GlassMap aria-label="Hotels" tiles={tile} places={PLACES.map((p) => ({ ...p, detail: <GlassSoftButton onClick={() => say('book', p.id)}>Book {p.label}</GlassSoftButton> }))} selected={spot} onSelectedChange={(v) => { say('spot', v); setSpot(v) }} value={view} onValueChange={(v) => setView(v)} onValueCommit={(v) => say('view', +v.zoom.toFixed(1))} className="h-72" />,
    look: () => <GlassQuickLook files={files} index={ix} onIndexChange={(i) => { say('index', i); setIx(i) }} onOpenChange={(o) => say('look', o)} actions={(f) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${f.name}`} onClick={() => setFiles((a) => a.filter((x) => x !== f))}>D</GlassSoftButton>}><div className="flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>,
    signin: () => <GlassSignInButtons last={last} error={err} onSignIn={async (v) => { say('sign', v); setErr(null); await new Promise((y) => setTimeout(y, 500)); if (v === 'passkey') throw new Error('no'); setLast(v); if (v === 'work') setErr('Your office is closed') }}><GlassSignInButton value="email">Continue with email</GlassSignInButton><GlassSignInButton value="passkey">Continue with a passkey</GlassSignInButton><GlassSignInButton value="work">Continue with work</GlassSignInButton></GlassSignInButtons>,
    leader: () => <GlassLeaderboard aria-label="Week" podium items={team.map((t) => ({ ...t, onSelect: () => { say('lead', t.id); setTeam((a) => a.map((x) => (x.id === t.id ? { ...x, score: x.score + 150 } : x))) } }))} />,
    island: () => <GlassDynamicIsland activities={acts.map((id) => ({ id, label: id === 'timer' ? 'Pasta timer' : 'Now playing', leading: <span>o</span>, trailing: id === 'timer' ? '4:32' : 'Side B', content: <div className="grid gap-2"><p>Story of {id}</p><GlassSoftButton onClick={() => setActs((a) => a.filter((x) => x !== id))}>Stop {id}</GlassSoftButton><GlassInput aria-label={`note ${id}`} /></div> }))} expanded={now} onExpandedChange={(v) => { say('isle', v); setNow(v) }} />,
    analog: () => <GlassAnalogClock seconds label="Tokyo" timeZone="Asia/Tokyo" />,
    flip: () => <GlassFlipClock seconds label="Tokyo" timeZone="Asia/Tokyo" />,
  }
  return all[part]()
}
const Filler = ({ n = 12 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="text-sm">Line {i} of the page, which goes on for a while.</p>)}</>
const Body = ({ children }: { children: ReactNode }) => <div className="grid gap-4"><GlassInput aria-label="before" name="before" /><div data-part="" className="min-w-0">{children}</div><GlassInput aria-label="after" name="after" /></div>

export function F() {
  const it = useParts(), [tab, setTab] = useState('one'), [off, setOff] = useState(false), [sent, setSent] = useState('')
  const inside = <Body>{it}</Body>
  if (frame === 'form') return <main className="mx-auto max-w-lg p-4"><GlassButton size="sm" onClick={() => setOff((o) => !o)}>{off ? 'Turn on' : 'Turn off'}</GlassButton><GlassForm onSubmit={async (v: any) => { say('submit', v); setSent(JSON.stringify(v)); await new Promise((y) => setTimeout(y, 400)); if (v.before === 'bad') return { it: 'The server says no.' } }}><GlassFieldset disabled={off}>
    <GlassField name="before"><GlassFieldLabel>Before</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <GlassField name="it"><GlassFieldLabel>The part</GlassFieldLabel>{it}<GlassFieldHint>What it is for.</GlassFieldHint><GlassFieldError match="valueMissing">Choose one.</GlassFieldError></GlassField>
    <GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className="w-full" /></GlassField></GlassFieldset>
    <GlassFormMessage sent="Thank you." /><div className="flex gap-3"><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit></div></GlassForm><output id="sent">{sent}</output><Filler n={30} /></main>
  if (frame === 'bar') return <div><style>{'html{scroll-padding-top:5rem}'}</style><GlassNavbar><GlassNavbarBrand href="#top">Harbour</GlassNavbarBrand></GlassNavbar><main className="mx-auto max-w-3xl p-4"><Filler n={14} />{inside}<Filler n={50} /></main></div>
  if (frame === 'sheet') return <main className="p-4"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><Filler n={6} />{inside}<Filler n={16} /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
  if (frame === 'side') return <main className="p-4"><GlassSheet side="right"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{inside}<Filler n={16} /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
  if (frame === 'dialog') return <main className="p-4"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{inside}</GlassDialogContent></GlassDialog></main>
  if (frame === 'popover') return <main className="p-4"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Title</GlassPopoverTitle>{inside}</GlassPopoverContent></GlassPopover></main>
  if (frame === 'tabs') return <main className="grid max-w-xl gap-4 p-4"><GlassTabs aria-label="Views" options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]} value={tab} onValueChange={setTab} />{tab === 'one' ? <p>Nothing here</p> : inside}</main>
  if (frame === 'accordion') return <main className="max-w-xl p-4"><GlassAccordion><GlassAccordionItem value="a"><GlassAccordionTrigger>Open</GlassAccordionTrigger><GlassAccordionContent>{inside}</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Other</GlassAccordionTrigger><GlassAccordionContent>Words</GlassAccordionContent></GlassAccordionItem></GlassAccordion></main>
  if (frame === 'fold') return <main className="max-w-xl p-4"><GlassCollapsible><GlassCollapsibleTrigger>Open</GlassCollapsibleTrigger><GlassCollapsibleContent>{inside}</GlassCollapsibleContent></GlassCollapsible></main>
  if (frame === 'carousel') return <main className="p-4"><GlassCarousel aria-label="Slides" slideSize="min(80cqw, 420px)"><GlassCarouselSlides><GlassCarouselItem><p>First</p></GlassCarouselItem><GlassCarouselItem>{inside}</GlassCarouselItem><GlassCarouselItem><p>Third</p></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></main>
  if (frame === 'panes') return <main className="h-[680px] p-4"><GlassResizablePanels><GlassResizablePanel defaultSize={50}><div className="p-2">{inside}</div></GlassResizablePanel><GlassResizableHandle label="Resize" /><GlassResizablePanel><Filler /></GlassResizablePanel></GlassResizablePanels></main>
  if (frame === 'area') return <main className="p-4"><GlassScrollArea aria-label="Box" className="h-96 max-w-xl" contentClassName="p-3"><Filler n={8} />{inside}<Filler n={20} /></GlassScrollArea></main>
  if (frame === 'table') return <main className="p-4"><GlassTable aria-label="Rows"><GlassTableBody>{[0, 1].map((i) => <GlassTableRow key={i}><GlassTableCell>Row {i}</GlassTableCell><GlassTableCell>{i ? inside : 'words'}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main>
  return <main className="mx-auto max-w-2xl p-4">{inside}<Filler n={40} /></main>
}
