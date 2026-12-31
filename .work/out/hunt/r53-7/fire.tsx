'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Call02Icon, MapsIcon, Clock01Icon, ChampionIcon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap, type GlassMapHandle, type GlassMapPlace, type GlassMapShape } from '@/components/liquid-glass/glass-map'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Call = { id: string; what: string; street: string; lat: number; lng: number; state: 'new' | 'sent' | 'done'; crew?: string; raw: unknown }
const CALLS: Call[] = [
  { id: 'c1', what: 'Smoke in a kitchen', street: '4 Mill Lane', lat: 41.712, lng: 44.79, state: 'new', raw: { id: 'c1', phone: '+995 555 01 02 03', heard: ['smoke', 'stove'], floor: 3, people: { in: 2, out: 1 }, note: 'The door is locked from the inside and the neighbour has the other key, but he is at work until six and does not pick up.' } },
  { id: 'c2', what: 'Cat on a roof', street: '11 Church Street', lat: 41.7, lng: 44.803, state: 'new', raw: { id: 'c2', phone: null, heard: ['cat'], floor: 5 } },
  { id: 'c3', what: 'Lift stands still', street: 'Tower B', lat: 41.722, lng: 44.76, state: 'sent', crew: 'North', raw: { id: 'c3', people: { in: 4 } } },
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], HOURS = Array.from({ length: 8 }, (_, i) => `${i * 3}:00`)
const seen = (week: number) => DAYS.map((_, d) => HOURS.map((_, h) => (week === 2 && d > 3 ? null : Math.round(4 + 4 * Math.sin(d * 1.7 + h + week)))))
const CREWS: GlassLeaderboardEntry[] = [{ id: 'North', name: 'North', score: 412 }, { id: 'Harbour', name: 'Harbour', score: 388 }, { id: 'Hill', name: 'Hill', score: 455 }, { id: 'South', name: 'South', score: null, me: true }]
const SHIFTS: GlassGanttTask[] = [{ value: 'a', label: 'North', start: '2026-10-12T06:00', end: '2026-10-12T18:00' }, { value: 'b', label: 'Hill', start: '2026-10-12T12:00', end: '2026-10-13T00:00', tone: 'orange' }, { value: 'c', label: 'Night', start: '2026-10-13T00:00', end: '2026-10-13T06:00', after: ['b'], tone: 'purple' }]
const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
const COLOR = { new: '#c81e2a', sent: '#b84a00', done: '#168529' }
let sends = 0
export const App = () => {
  const [tab, setTab] = useState<'map' | 'hours' | 'crews'>('map')
  const [calls, setCalls] = useState<Call[]>([])
  const [at, setAt] = useState<string | null>(null)
  const [raw, setRaw] = useState<Call | null>(null)
  const [week, setWeek] = useState('0')
  const [cell, setCell] = useState<{ row: number; column: number } | null>(null)
  const [kept, setKept] = useState<{ row: number; column: number } | null>(null)
  const [crews, setCrews] = useState(CREWS)
  const [crew, setCrew] = useState<string | null>(null)
  const [shifts, setShifts] = useState(SHIFTS)
  const [open, setOpen] = useState<string[]>(['', '/people'])
  const map = useRef<GlassMapHandle>(null)
  useEffect(() => { const a = setTimeout(() => setCalls(CALLS.slice(0, 2)), 900), b = setTimeout(() => { setCalls((c) => [...c, CALLS[2]]) }, 2500); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  const send = async (c: Call, who: string) => {
    if (++sends === 1) { await wait(500); toast.error(`${who} does not answer`); throw new Error('no') }
    await wait(500); setCalls((all) => all.map((x) => (x.id === c.id ? { ...x, state: 'sent', crew: who } : x)))
    toast.success(`${who} is on the way`, { action: { label: 'Call back', onAction: () => setCalls((all) => all.map((x) => (x.id === c.id ? { ...x, state: 'new', crew: undefined } : x))) } })
  }
  const done = (c: Call) => { setCalls((all) => all.filter((x) => x.id !== c.id)); setCrews((all) => all.map((x) => (x.id === c.crew ? { ...x, score: x.score === null ? 300 : x.score! - 60 } : x))); toast(`${c.what}: closed`, { action: { label: 'Undo', onAction: () => { setCalls((all) => [...all, c]); setCrews(CREWS) } } }) }
  const places: GlassMapPlace[] = calls.map((c) => ({ id: c.id, label: c.what, lat: c.lat, lng: c.lng, color: COLOR[c.state], detail: <span className="grid gap-2">{c.street}{c.crew && `, ${c.crew}`}<span className="flex gap-2">{c.state === 'new' ? <GlassSoftButton size="sm" onClick={() => setCrew(c.id)}>Send</GlassSoftButton> : <GlassSoftButton size="sm" onClick={() => done(c)}>Close</GlassSoftButton>}<GlassSoftButton size="sm" onClick={() => setRaw(c)}>Report</GlassSoftButton></span></span> }))
  const shapes: GlassMapShape[] = useMemo(() => calls.filter((c) => c.crew).map((c) => ({ label: `${c.crew} to ${c.what}`, color: '#0088ff', points: [[41.705, 44.775], [c.lat, c.lng]] })), [calls])
  const data = useMemo(() => seen(+week), [week])
  const read = cell ?? kept
  return <><main id="main" className="mx-auto flex max-w-4xl flex-col gap-5 px-4 pt-6 pb-40">
    <GlassTabBar aria-label="Control room" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2" items={[{ value: 'map', label: 'Calls', icon: <HugeiconsIcon icon={MapsIcon} /> }, { value: 'hours', label: 'Hours', icon: <HugeiconsIcon icon={Clock01Icon} /> }, { value: 'crews', label: 'Crews', icon: <HugeiconsIcon icon={ChampionIcon} /> }]}>
      <GlassTabBarPanel value="map"><h1 className="mb-4 text-2xl font-semibold">{calls.filter((c) => c.state === 'new').length} waiting</h1><div className="flex flex-col gap-4 md:flex-row">
        <GlassMap ref={map} aria-label="Calls in town" places={places} shapes={shapes} selected={at} onSelectedChange={(v) => { log('sel ' + v); setAt(v) }} className="h-96 md:flex-1" actions={<GlassButtonGroupItem aria-label="All calls" onClick={() => map.current?.fit()}><HugeiconsIcon icon={Call02Icon} /></GlassButtonGroupItem>} />
        <GlassItemGroup className="md:w-72">{calls.map((c) => <GlassItem key={c.id} title={c.what} description={c.street} meta={c.state} onClick={() => setAt(c.id)} />)}</GlassItemGroup></div></GlassTabBarPanel>
      <GlassTabBarPanel value="hours"><div className="flex flex-col gap-5"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-[17px] font-semibold">Calls by the hour</h2><GlassTabs size="sm" aria-label="Week" value={week} onValueChange={setWeek} options={[{ value: '0', label: 'Last week' }, { value: '1', label: 'Before' }, { value: '2', label: 'This week' }]} /></div>
        <GlassHeatmap aria-label="Calls by the hour" tone="red" rows={DAYS} columns={HOURS} data={data} emptyLabel="Not yet" active={cell} onActiveChange={(c) => { setCell(c); if (c) setKept(c) }} />
        <p data-testid="read">{read ? `${DAYS[read.row]} ${HOURS[read.column]}: ${data[read.row][read.column] ?? 'not yet'}` : 'Nothing read'}</p>
        <GlassGanttChart aria-label="Shifts" tasks={shifts} onTasksChange={(t) => { log('shifts ' + t.map((x) => x.start.slice(8)).join(' ')); setShifts(t) }} now="2026-10-12T15:00" /></div></GlassTabBarPanel>
      <GlassTabBarPanel value="crews"><GlassLeaderboard aria-label="First at the door" podium goodWhen="down" format={time} items={crews.map((c) => ({ ...c, onSelect: () => { log('crew ' + c.id); setCrews((all) => all.map((x) => (x.id === c.id ? { ...x, score: (x.score ?? 500) - 45 } : x))) } }))} /></GlassTabBarPanel>
    </GlassTabBar></main>
    <GlassSheet side="right" open={!!raw} onOpenChange={(o) => !o && setRaw(null)}><GlassSheetContent><GlassSheetTitle>Report</GlassSheetTitle><GlassSheetBody>{raw && <GlassJsonViewer title={`${raw.id}.json`} data={raw.raw} search="Find" expanded={open} onExpandedChange={(e) => { log('open ' + e.join(',')); setOpen(e) }} />}</GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid" onClick={() => raw && setCrew(raw.id)}>Send</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!crew} onOpenChange={(o) => !o && setCrew(null)}><GlassDialogContent><GlassDialogTitle>Who goes?</GlassDialogTitle><GlassDialogDescription>{calls.find((c) => c.id === crew)?.what}</GlassDialogDescription><GlassLeaderboard aria-label="Who is quick" variant="bare" goodWhen="down" format={time} size="sm" items={crews.map((c) => ({ ...c, onSelect: () => void send(calls.find((x) => x.id === crew)!, c.id).then(() => setCrew(null), () => {}) }))} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster /></>
}
