import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Mail01Icon, MusicNote03Icon, Note01Icon, Camera01Icon } from '@hugeicons/core-free-icons'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarHeader, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const I = ({ i }: { i: any }) => <HugeiconsIcon icon={i} />
const ZONES = ['Europe/London', 'Asia/Tbilisi', 'Asia/Tokyo', 'America/New_York']
const SLOTS = ['2027-01-05T09:00', '2027-01-05T10:00', '2027-01-05T16:00', '2027-01-06T09:30', '2027-02-02T09:00']
const FEED: Record<string, GlassActivityEntry[]> = { harbour: [{ id: 'c', people: [{ name: 'Yuki Ono' }], action: 'liked the plan', group: 'like', time: '2026-12-31T09:00' }, { id: 'b', people: [{ name: 'Tom Hale' }], action: 'liked the plan', group: 'like', time: '2026-12-31T08:40' }, { id: 'a2', people: [{ name: 'Ana Beridze' }], action: 'liked the plan', group: 'like', time: '2026-12-31T08:30' }, { id: 'a1', people: [{ name: 'Leo Marsh' }], action: 'liked the plan', group: 'like', time: '2026-12-31T08:20' }], solo: [] }
/** A team's tool: a board, a call with a vote in it, the clocks of everybody at a moment one chooses. */
export function App() {
  const [space, setSpace] = useState('harbour'); const [page, setPage] = useState<'home' | 'call'>('home')
  const [cities, setCities] = useState([{ timeZone: 'Europe/London' }, { timeZone: 'Asia/Tbilisi' }, { timeZone: 'Asia/Tokyo' }]); const [slot, setSlot] = useState<string | null>(null); const [plan, setPlan] = useState(false); const [draft, setDraft] = useState<string | null>(null)
  const [feeds, setFeeds] = useState<Record<string, GlassActivityEntry[]>>({}); const [load, setLoad] = useState<number | null>(null)
  const [vote, setVote] = useState(false); const [picks, setPicks] = useState<string[]>([]); const [over, setOver] = useState(false)
  const [since, setSince] = useState<number | null>(null); const [st, setSt] = useState<any>({}); const [status, setStatus] = useState<string>(); const n = useRef(0); const tries = useRef(0)
  useEffect(() => { setLoad(null); const t = setTimeout(() => { setFeeds((f) => (f[space] ? f : { ...f, [space]: FEED[space] })); setLoad(space === 'solo' ? 20 : 70) }, 600); return () => clearTimeout(t) }, [space])
  const tell = (action: string) => setFeeds((f) => ({ ...f, [space]: [{ id: `n${n.current++}`, people: [{ name: 'You' }], action, time: Date.now() }, ...(f[space] ?? [])] }))
  const go = (p: 'home' | 'call') => { setPage(p); if (p === 'call' && !since) { setStatus('Calling'); void wait(900).then(() => { setStatus(undefined); setSince(Date.now()) }) } }
  const link = (p: 'home' | 'call', i: any, name: string, badge?: number) => <GlassSidebarMenuItem><GlassSidebarMenuButton current={page === p} onClick={() => go(p)}><I i={i} /> {name}</GlassSidebarMenuButton>{badge ? <GlassSidebarMenuBadge>{badge}</GlassSidebarMenuBadge> : null}</GlassSidebarMenuItem>
  return <GlassSidebarProvider storageKey={null}><GlassToaster />
    <GlassSidebar><GlassSidebarHeader><GlassWorkspaceSwitcher variant="plain" className="w-full" workspaces={[{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'solo', name: 'Personal', detail: 'Just you' }]} value={space} onValueChange={(v) => { log('space', v); setSpace(v) }}><GlassMenuItem onSelect={() => setPlan(true)}>Plan a call</GlassMenuItem></GlassWorkspaceSwitcher></GlassSidebarHeader>
      <GlassSidebarContent aria-label="Pages"><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>{link('home', Note01Icon, 'Board')}{link('call', Mail01Icon, 'Call', since ? 3 : 0)}</GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
    <GlassSidebarInset className="relative min-h-dvh p-4 pb-32"><div className="mb-3 flex items-center gap-2"><GlassSidebarTrigger /><h1 className="text-lg font-semibold">{page === 'home' ? 'Board' : 'Call'}</h1><GlassButton className="ms-auto" onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Dark</GlassButton></div>
      {page === 'home' ? <GlassBentoGrid columns={3}>
        <GlassBentoTile across={2} title={<h2>Our clocks</h2>} description={slot ? `At the call, ${slot.replace('T', ', ')} in London` : 'Now'}><GlassWorldClock variant="bare" aria-label="Offices" cities={cities} home="Europe/London" at={slot ? `${slot}Z` : undefined} onRemove={(c) => { log('gone', c.timeZone); const was = cities; setCities(was.filter((x) => x.timeZone !== c.timeZone)); toast(`${c.timeZone} taken away`, { action: { label: 'Undo', onAction: () => setCities(was) } }) }} /><GlassSelect className="mt-3 w-full" label="One more place" placeholder="Choose" value={null} onValueChange={(z) => z && setCities((c) => (c.some((x) => x.timeZone === z) ? c : [...c, { timeZone: z }]))} options={ZONES.map((z) => ({ value: z, label: z }))} /></GlassBentoTile>
        <GlassBentoTile title={<h2>Storage</h2>}><GlassGauge label="Used" value={load} format={(v) => `${v}%`} zones={[{ from: 0, label: 'Room', tone: 'green' }, { from: 60, label: 'Filling', tone: 'orange' }]} /></GlassBentoTile>
        <GlassBentoTile across={2} title={<h2>What happened</h2>}><GlassActivityFeed aria-label="Activity" items={feeds[space] ?? []} size="sm" /></GlassBentoTile>
        <GlassBentoTile title={<h2><a href="#call" className="after:absolute after:inset-0" onClick={(e) => { e.preventDefault(); go('call') }}>Join the call</a></h2>}><GlassButton size="sm" className="relative z-2" onClick={() => { setDraft(slot); setPlan(true) }}>{slot ? 'Move it' : 'Plan it'}</GlassButton></GlassBentoTile>
      </GlassBentoGrid> : <div className="relative flex h-[60vh] items-end justify-center overflow-clip rounded-[28px] bg-[#1d3557] p-6 text-white"><p className="absolute top-6">{st.captions ? 'Tom: can you all hear me?' : 'Four faces'}</p>
        <GlassCallControls size="lg" startedAt={since} status={status}><GlassCallControl kind="microphone" pressed={!!st.mic} onPressedChange={(mic) => setSt({ ...st, mic })} /><GlassCallControl kind="captions" pressed={!!st.captions} onPressedChange={(captions) => setSt({ ...st, captions })} /><GlassCallAction kind="leave" onAction={async () => { await wait(300); if (tries.current++ === 0) throw new Error('late') ; setSince(null); setVote(false); setPage('home'); tell('left the call'); toast('You left the call') }} onActionError={() => toast.error('Still in the call')} /></GlassCallControls></div>}
      <GlassRadialMenu label="New" className="fixed right-5 bottom-6" items={[{ label: 'Plan', icon: <I i={Calendar03Icon} />, onSelect: () => setPlan(true) }, { label: 'Vote', icon: <I i={Camera01Icon} />, onSelect: () => setVote(true) }, { label: 'Note', icon: <I i={Note01Icon} />, onSelect: () => tell('wrote a note') }]} />
      <GlassDock aria-label="Quick" size="md" className="fixed bottom-6 left-1/2 -translate-x-1/2">{[['Board', Note01Icon, 'home'], ['Call', MusicNote03Icon, 'call']].map(([l, i, p]: any) => <GlassDockItem key={l} label={l} icon={<I i={i} />} running={page === p} asChild><a href={`#${p}`} onClick={(e) => { e.preventDefault(); go(p) }} /></GlassDockItem>)}</GlassDock>
      <p data-s="" className="pt-3 text-xs break-all">{JSON.stringify({ space, page, cities: cities.map((c) => c.timeZone), slot, picks, since: !!since, over })}</p></GlassSidebarInset>
    <GlassDialog open={plan} onOpenChange={(o) => { setPlan(o); if (!o) setDraft(null) }}><GlassDialogContent className="w-[min(44rem,calc(100%-2rem))]"><GlassDialogTitle>When?</GlassDialogTitle><div className="-mx-2 min-h-0 overflow-y-auto px-2"><GlassBookingSlots variant="plain" aria-label="Call" slots={SLOTS} today="2026-12-31" value={draft} onValueChange={setDraft}>{draft ? <GlassWorldClock variant="bare" size="sm" aria-label="Then" cities={cities} home="Europe/London" at={`${draft}Z`} /> : 'London time'}</GlassBookingSlots></div><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" disabled={!draft} onClick={() => { setSlot(draft); tell('planned a call') }}>Plan</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={vote} onOpenChange={setVote}><GlassSheetContent><GlassSheetTitle>A vote</GlassSheetTitle><GlassSheetBody><GlassPoll multiple question="What next?" ended={over} voters={4} options={['Pier', 'Boats', 'Lights'].map((l, i) => ({ value: l, label: l, votes: i + 1 }))} value={picks} onValueChange={(v) => { log('picks', v); setPicks(v as string[]) }} /><GlassButton className="mt-3" onClick={() => setOver(!over)}>{over ? 'Open again' : 'End the vote'}</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet>
  </GlassSidebarProvider>
}
