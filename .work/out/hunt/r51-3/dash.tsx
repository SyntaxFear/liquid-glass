import { useEffect, useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(r, ms, v))
const PROJECTS = ['Harbour', 'Bakery', 'Museum', 'Ferry']
const KINDS = ['order.paid', 'mail.sent', 'page.view', 'photo.added']
type Event = { id: number; kind: string; project: string; at: Date; size: number; body: unknown }
const make = (from: number, n: number): Event[] => Array.from({ length: n }, (_, k) => { const i = from + k; return { id: i, kind: KINDS[(i * 7) % 4], project: PROJECTS[(i * 3) % 4], at: new Date(Date.UTC(2026, 6, 14, 20, 0) - i * 47 * 60000), size: 20 + ((i * 37) % 180), body: { id: 7000 + i, visitor: { city: ['Tbilisi', 'Oslo', 'Kyoto'][i % 3], back: i % 2 === 0 }, items: [{ sku: `S-${i}`, price: (i % 9) * 10 }], tags: ['first', KINDS[(i * 7) % 4]] } } })
const inZone = (d: Date, z: string | null) => new Intl.DateTimeFormat('en', { timeZone: z ?? undefined, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(d)

export function Dash() {
  const [page, setPage] = useState<'log' | 'room' | 'settings'>('log')
  const [events, setEvents] = useState<Event[]>([])
  const [gone, setGone] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<number | null>(null)
  const [zone, setZone] = useState<string | null>('Europe/London')
  const [font, setFont] = useState<string | null>(null)
  const [locked, setLocked] = useState(false)
  const [open, setOpen] = useState<string[] | undefined>(undefined)
  const [tile, setTile] = useState<number | null>(null)
  const [tries, setTries] = useState(0)
  const [list] = useState(createVirtualListController)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => { const m = matchMedia('(max-width: 800px)'); const f = () => setNarrow(m.matches); f(); m.addEventListener('change', f); later(500, 0).then(() => setEvents(make(0, 40))); w().lockLater = (ms: number) => setTimeout(() => setLocked(true), ms); w().newEvent = () => { setEvents((e) => [{ ...make(1000 + e.length, 1)[0], kind: 'NEW', at: new Date(Date.UTC(2026, 6, 15)) }, ...e]); toast('A new event') }; return () => m.removeEventListener('change', f) }, [])
  const shown = useMemo(() => events.filter((e) => !gone.includes(e.project) && `${e.kind} ${e.project}`.toLowerCase().includes(query.toLowerCase())), [events, gone, query])
  useEffect(() => list.scrollTo(0, { align: 'start' }), [query, list])
  const event = shown.find((e) => e.id === picked)
  const room = useMemo(() => PROJECTS.filter((p) => !gone.includes(p)).map((p) => ({ label: p, children: KINDS.map((k) => ({ label: k, value: events.filter((e) => e.project === p && e.kind === k).reduce((n, e) => n + e.size, 0) })) })), [events, gone])
  const flat = room.flatMap((r) => r.children.map((c) => ({ project: r.label, kind: c.label })))
  const more = async () => { log('more'); await later(500, 0); if (tries === 0) { setTries(1); toast.error('Could not load more'); throw new Error('offline') } setEvents((e) => [...e, ...make(e.length, 40)]) }
  const viewer = event && <GlassJsonViewer title={`${event.kind}.json`} data={event.body} search="Search in it" expanded={open} onExpandedChange={(e) => { log('open', e); setOpen(e) }} className="max-h-120 w-full" />
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassToaster />
      <GlassSidebar>
        <GlassSidebarContent aria-label="Pages"><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>
          {([['log', 'Events'], ['room', 'Room'], ['settings', 'Settings']] as const).map(([id, name]) => (
            <GlassSidebarMenuItem key={id}><GlassSidebarMenuButton current={page === id} onClick={() => setPage(id)}>{name}</GlassSidebarMenuButton>{id === 'log' && <GlassSidebarMenuBadge>{shown.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>
          ))}
        </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
        <GlassSidebarFooter><GlassButton size="sm" onClick={() => setLocked(true)}>Lock</GlassButton></GlassSidebarFooter>
      </GlassSidebar>
      <GlassSidebarInset className="flex min-w-0 flex-col gap-5 p-5" style={{ fontFamily: font ? `${font}, var(--font-sans)` : undefined }}>
        <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="text-xl font-semibold">{{ log: 'Events', room: 'What takes the room', settings: 'Settings' }[page]}</h1></div>
        {page === 'log' && (
          <div className="grid gap-5 min-[801px]:grid-cols-2">
            <div className="flex min-w-0 flex-col gap-3">
              <GlassInput aria-label="Filter" placeholder="Filter" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full" />
              <GlassVirtualList aria-label="Events" controller={list} items={shown} itemKey={(e) => e.id} estimatedSize={60} onReachEnd={events.length < 160 ? more : undefined} className="h-120 w-full" empty={events.length ? 'Nothing found' : 'Loading'}>
                {(e) => <GlassItem title={e.kind} description={`${e.project}, ${inZone(e.at, zone)}`} meta={`${e.size} MB`} onClick={() => setPicked(e.id)} aria-current={picked === e.id || undefined} />}
              </GlassVirtualList>
              <div className="flex gap-2"><GlassButton size="sm" onClick={() => list.scrollTo(shown.length - 1, { align: 'end' })}>To the oldest</GlassButton><GlassButton size="sm" onClick={() => list.scrollTo(0, { align: 'start' })}>To the newest</GlassButton></div>
            </div>
            {!narrow && <div className="min-w-0">{viewer ?? <GlassPanel className="p-6" data-testid="none">Choose an event</GlassPanel>}</div>}
          </div>
        )}
        {page === 'room' && (
          <>
            <GlassTreemap aria-label="Room by project" data={room} valueLabel="Room" format={(v) => `${v} MB`} active={tile} onActiveChange={(t) => { log('tile', t); setTile(t) }} />
            <p data-testid="tile">{tile !== null && flat[tile] ? `${flat[tile].project}: ${flat[tile].kind}` : 'Point at a tile'}</p>
            <GlassPanel className="p-1.5"><GlassItemGroup>{room.map((r) => <GlassItem key={r.label} title={r.label} description={`${r.children.reduce((n, c) => n + c.value, 0)} MB`} actions={<GlassHoldButton variant="soft" pendingLabel="Deleting" errorLabel="Not deleted" onConfirm={async () => { await later(600, 0); if (r.label === 'Museum') throw new Error('locked'); setGone((g) => [...g, r.label]); toast(`${r.label} is deleted`, { action: { label: 'Undo', onAction: () => setGone((g) => g.filter((x) => x !== r.label)) } }) }}>{`Hold to delete`}</GlassHoldButton>} />)}</GlassItemGroup></GlassPanel>
          </>
        )}
        {page === 'settings' && (
          <GlassPanel className="flex max-w-md flex-col gap-5 p-6">
            <GlassField><GlassFieldLabel>Times are shown in</GlassFieldLabel><GlassTimeZonePicker date="2026-07-14" value={zone} onValueChange={(z) => { log('zone', z); setZone(z) }} suggested={['local', 'Asia/Tbilisi']} className="w-full" /><GlassFieldHint>{shown[0] ? `The newest event: ${inZone(shown[0].at, zone)}` : 'No events'}</GlassFieldHint></GlassField>
            <GlassField><GlassFieldLabel>Letters</GlassFieldLabel><GlassFontPicker value={font} onValueChange={setFont} className="w-full" /></GlassField>
            <GlassDialog><GlassDialogTrigger>About</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Relay</GlassDialogTitle><GlassInput aria-label="Key" /><GlassDialogFooter><GlassDialogClose>Shut</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
          </GlassPanel>
        )}
      </GlassSidebarInset>
      <GlassSheet open={narrow && !!event && page === 'log'} onOpenChange={(o) => !o && setPicked(null)}><GlassSheetContent><GlassSheetTitle>Event</GlassSheetTitle><GlassSheetBody>{viewer}</GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassLockScreen locked={locked} onLockedChange={(l) => { log('locked', l); setLocked(l) }} check={async (code) => { await later(400, 0); return code === '2468' }} timeZone={zone ?? undefined}>
        <GlassItemGroup><GlassItem title={shown[0]?.kind ?? 'Nothing'} description={shown[0]?.project} /></GlassItemGroup>
      </GlassLockScreen>
    </GlassSidebarProvider>
  )
}
