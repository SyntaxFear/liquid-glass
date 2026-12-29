import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const tile = ({ z, x, y, dark }: { z: number; x: number; y: number; dark: boolean }) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${dark ? '#26303a' : '#dfe8d8'}"/><path d="M0 ${(x * 37) % 200}L256 ${(y * 53) % 200}M${(x * 71) % 200} 0L${(z * 40) % 200} 256" stroke="${dark ? '#4a5a68' : '#fff'}" stroke-width="10"/></svg>`)
const useTick = () => { const [, set] = useState(0); useEffect(() => { const t = setInterval(() => (window as any).tick && set((n) => n + 1), 100); return () => clearInterval(t) }, []) }
const hotels = [{ id: 'old', label: 'Old Town House', lat: 41.6934, lng: 44.8015 }, { id: 'st', label: 'Station Rooms', lat: 41.7215, lng: 44.7985 }, { id: 'river', label: 'River Hotel with a very long name indeed', lat: 41.7, lng: 44.79 }]
export const Travel = () => {
  useTick()
  const [place, setPlace] = useState<string | null>(null), [country, setCountry] = useState<string | null>(null), [month, setMonth] = useState<string | null>('2026-10')
  const [slots, setSlots] = useState<string[]>([]), [slot, setSlot] = useState<string | null>(null), [loading, setLoading] = useState(true)
  const [coach, setCoach] = useState('1'), [seats, setSeats] = useState<string[]>([])
  const map = useRef<GlassMapHandle>(null)
  const load = async (m: string) => { setLoading(true); await wait(400); setSlots((all) => [...new Set([...all, ...[5, 6, 9, 16, 23].flatMap((d) => ['09:00', '11:30', '15:00', '19:15'].map((t) => `${m}-${String(d).padStart(2, '0')}T${t}`))])]); setLoading(false) }
  useEffect(() => { void load('2026-10') }, [])
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 text-neutral-900 dark:text-white">
      <header className="flex items-center justify-between gap-3"><h1 className="text-2xl font-semibold">Wayfare</h1>
        <GlassShareSheet><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title="Autumn in Tbilisi" url="/trips/tbilisi" description="Three nights"><GlassShareSheetRow label="People">{['Ana', 'Kofi', 'Yuki', 'Maximiliana-Elisabeth', 'Bo'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={() => wait(300)} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></header>
      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <GlassMap ref={map} aria-label="Hotels" tiles={(t) => tile(t as never)} places={hotels.map((h) => ({ ...h, detail: <GlassSoftButton onClick={() => setPlace(null)}>Book</GlassSoftButton> }))} selected={place} onSelectedChange={setPlace} className="h-96" />
        <GlassWeatherCard place="Tbilisi" temperature={16} condition="partly-cloudy" high={21} low={11} hours={[15, 16, 17, 18, 19, 20].map((h) => ({ time: `2026-10-16T${h}:00`, temperature: 30 - h, condition: 'cloudy' as const, rain: h / 40 }))} days={[17, 18, 19, 20].map((d) => ({ date: `2026-10-${d}`, condition: 'rain' as const, high: d, low: d - 9 }))} />
      </div>
      <GlassPanel className="grid gap-5 p-5 sm:grid-cols-2">
        <GlassField name="country"><GlassFieldLabel>Passport</GlassFieldLabel><GlassCountryPicker value={country} onValueChange={setCountry} suggested={['GE', 'TR']} className="w-full" /></GlassField>
        <GlassField name="month"><GlassFieldLabel>Month</GlassFieldLabel><GlassMonthPicker value={month} onValueChange={setMonth} min="2026-03" className="w-full" /></GlassField>
      </GlassPanel>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <GlassBookingSlots aria-label="Tour" slots={[...slots]} value={slot} onValueChange={setSlot} loading={loading} onMonthChange={(m) => void load(m)} today="2026-10-01" variant="glass" />
        <GlassPanel className="flex min-w-0 flex-col items-center gap-4 p-5"><GlassTabs aria-label="Coach" options={['1', '2'].map((value) => ({ value, label: `Coach ${value}` }))} value={coach} onValueChange={(v) => v && setCoach(v)} />
          <GlassSeatPicker aria-label="Seats" stage="Front" rows={['A', 'B', 'C', 'D', 'E'].map((r) => ({ label: r, seats: [1, 2, null, 3, 4].map((n) => (n ? { id: `${coach}-${r}${n}`, label: `${r}${n}` } : null)) }))} taken={[`${coach}-B1`]} value={seats} onValueChange={setSeats} max={4} /><p id="seats">{seats.join(', ')}</p></GlassPanel>
      </div>
      <GlassTicket title="Night train to Batumi" description="Coach 4" details={[{ label: 'Date', value: '16 Oct' }, { label: 'Leaves', value: '23:05' }, { label: 'Seat', value: seats.join(' ') || 'None' }]} code="https://wayfare.example/t/1" number="WF-1" />
    </main>
  )
}

type Row = { id: string; name: string; hours: number; cost: string; children?: Row[] }
const columns: GlassTreeTableColumn<Row>[] = [{ accessor: 'name', header: 'Task' }, { accessor: 'hours', header: 'Hours', align: 'end' }, { accessor: 'cost', header: 'Cost', align: 'end' }]
export const Team = () => {
  useTick()
  const [tasks, setTasks] = useState<GlassGanttTask[]>([{ value: 'd', label: 'Design', start: '2026-10-05', end: '2026-10-09', progress: 80 }, { value: 'b', label: 'Build the booking page', start: '2026-10-12', end: '2026-10-23', after: 'd', progress: 20 }, { value: 't', label: 'Tests', start: '2026-10-26', end: '2026-10-28', after: 'b', tone: 'orange' }] as GlassGanttTask[])
  const [comments, setComments] = useState([{ id: '1', parentId: null as string | null, author: 'Ana Beridze', time: '2026-10-05T09:00:00Z', body: 'Can we ship on Friday?', mine: false }, { id: '2', parentId: '1' as string | null, author: 'You', time: '2026-10-05T10:00:00Z', body: 'If the tests are green.', mine: true }])
  const [space, setSpace] = useState('harbour'), [keys, setKeys] = useState('mod+k'), [done, setDone] = useState<string[]>(['a']), [picked, setPicked] = useState<string[]>([])
  const [news, setNews] = useToastNotifications()
  const data = useMemo<Row[]>(() => [{ id: 'w', name: 'Website', hours: 120, cost: '€9,600', children: [{ id: 'w1', name: 'Booking page', hours: 80, cost: '€6,400' }, { id: 'w2', name: 'Donaudampfschifffahrtsgesellschaft', hours: 40, cost: '€3,200' }] }, { id: 'o', name: 'Office', hours: 0, cost: '€0' }], [])
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 text-neutral-900 dark:text-white">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <GlassWorkspaceSwitcher workspaces={[{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'home', name: 'Personal', detail: 'Just you' }]} value={space} onValueChange={(v) => wait(400).then(() => setSpace(v))} onAdd={() => {}} />
        <span className="flex gap-2"><GlassDialog><GlassDialogTrigger>Shortcuts</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Shortcuts</GlassDialogTitle><GlassShortcutRecorder aria-label="Open search" value={keys} onValueChange={setKeys} /></GlassDialogContent></GlassDialog>
        <GlassNotificationBell items={news} onItemsChange={setNews} /></span>
      </header>
      <GlassOnboardingChecklist title="Set up your team" value={done} onValueChange={(v) => { void wait(300).then(() => setDone(v)) }} steps={[{ value: 'a', label: 'Name it' }, { value: 'b', label: 'Bring your people', description: 'They can plan too.', action: <GlassSoftButton onClick={() => { setDone((d) => [...d, 'b']); toast('Invitation sent', { description: 'To Kofi' }) }}>Invite</GlassSoftButton> }, { value: 'c', label: 'Plan the first week', action: <GlassSoftButton>Plan</GlassSoftButton> }]} />
      <GlassPanel className="p-4"><GlassGanttChart aria-label="Plan" tasks={tasks} onTasksChange={setTasks} now="2026-10-14" /></GlassPanel>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <GlassTreeTable aria-label="Budget" columns={columns} data={data} defaultExpanded={['w']} selectable selected={picked} onSelectedChange={setPicked} />
        <GlassPanel className="min-w-0 p-4"><GlassOrgChart aria-label="Team" items={[{ value: 'ana', label: 'Ana Beridze', description: 'Lead', children: [{ value: 'kofi', label: 'Kofi Mensah', description: 'Build' }, { value: 'yuki', label: 'Yuki Ono', description: 'Design', children: [{ value: 'bo', label: 'Bo', description: 'Intern' }] }] }]} /></GlassPanel>
        <GlassPanel className="p-4"><GlassCommentThread aria-label="Comments" comments={toCommentTree(comments)} onSend={async (body, to) => { await wait(300); setComments((all) => [...all, { id: String(all.length + 1), parentId: to?.id ?? null, author: 'You', time: '2026-10-06T10:00:00Z', body, mine: true }]) }} onEdit={(c, body) => setComments((all) => all.map((x) => (x.id === c.id ? { ...x, body } : x)))} onRemove={(c) => setComments((all) => all.filter((x) => x.id !== c.id))} onLike={() => {}} /></GlassPanel>
        <GlassPanel className="p-4"><GlassActivityFeed aria-label="Activity" items={[{ id: '3', people: [{ name: 'Yuki Ono' }], action: 'moved Boat list to Done', time: '2026-10-06T08:02:11.123456' }, { id: '2', people: [{ name: 'Ana Beridze' }], action: 'liked the plan', group: 'l', time: '2026-10-05T08:00:00Z' }, { id: '1', people: [{ name: 'Kofi Mensah' }], action: 'liked the plan', group: 'l', time: '2026-10-05T07:00:00Z' }]} /></GlassPanel>
      </div>
      <GlassToaster side="bottom" />
    </main>
  )
}
