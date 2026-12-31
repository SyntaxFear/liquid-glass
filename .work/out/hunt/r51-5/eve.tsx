import { useEffect, useRef, useState } from 'react'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogClose, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const svg = (hue: number, i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="hsl(${hue} 40% 80%)"/><circle cx="${200 + Math.sin(i / 24 * 6.283) * 120}" cy="150" r="46" fill="hsl(${hue} 60% 40%)"/><text x="20" y="280" font-size="24">${i}</text></svg>`)}`
const PHOTOS: Record<string, string[]> = { tides: Array.from({ length: 24 }, (_, i) => svg(200, i)), ash: Array.from({ length: 24 }, (_, i) => svg(20, i)) }
const SHOWS = [{ value: 'tides', label: 'Tides' }, { value: 'ash', label: 'Ash and Oak' }]
const TIERS = [{ id: 'floor', label: 'Floor', price: '$48', tone: 'neutral' as const }, { id: 'balcony', label: 'Balcony', price: '$32', tone: 'blue' as const }]
const ROWS = ['A', 'B', 'C', 'D', 'E'].map((r, i) => ({ label: r, seats: [1, 2, 3, 4, null, 5, 6, 7, 8].map((n) => (n === null ? null : { id: `${r}${n}`, label: `${n}`, tier: i > 2 ? 'balcony' : 'floor' })) }))
const month = (show: string, m: string) => (m > '2027-03' ? [] : [5, 6, 12, 19, 20].flatMap((d) => (show === 'ash' ? ['17:00'] : ['15:00', '19:30', '21:00']).map((t) => ({ value: `${m}-${String(d).padStart(2, '0')}T${t}`, disabled: d === 6 && t === '19:30' }))))
/** A theatre: choose the play, look at its stage from all sides, an evening, seats, pay (refused once), then the foyer with a poll and what others did. */
export function App() {
  const [page, setPage] = useState<'play' | 'book' | 'foyer'>('play')
  const [show, setShow] = useState('tides'); const [angle, setAngle] = useState(0)
  const [slots, setSlots] = useState<any[]>([]); const [loading, setLoading] = useState(true); const asked = useRef('')
  const [when, setWhen] = useState<string | null>(null); const [seats, setSeats] = useState<string[]>([]); const [taken, setTaken] = useState<string[] | null>(null)
  const [pay, setPay] = useState(false); const [done, setDone] = useState<string[]>([]); const [leave, setLeave] = useState(false); const tries = useRef(0)
  const [vote, setVote] = useState<string | null>(null); const [feed, setFeed] = useState<GlassActivityEntry[]>([]); const [more, setMore] = useState(true)
  const load = async (s: string, m: string) => { const key = s + m; asked.current = key; setLoading(true); log('load', s, m); await wait(500); if (asked.current !== key) return; setSlots((o) => [...o.filter((x) => !x.value.startsWith(m)), ...month(s, m)]); setLoading(false) }
  useEffect(() => { setSlots([]); setWhen(null); void load(show, '2027-01') }, [show])
  useEffect(() => { setSeats([]); setTaken(null); if (!when) return; let on = true; void wait(400).then(() => on && setTaken(when.endsWith('21:00') ? ['A1', 'A2', 'B4', 'B5'] : ['A3', 'A4', 'C5'])); return () => { on = false } }, [when])
  useEffect(() => { const t = setTimeout(() => setFeed([{ id: '2', people: [{ name: 'Yuki Ono' }], action: 'booked Tides', time: '2026-12-31T08:02' }, { id: '1', people: [{ name: 'Ana Beridze' }], action: 'liked Ash and Oak', time: '2026-12-30T08:02' }]), 700); return () => clearTimeout(t) }, [])
  const go = (p: typeof page) => (page === 'book' && seats.length ? setLeave(true) : setPage(p))
  return <div className="flow-root min-h-dvh pb-24"><GlassToaster />
    <GlassNavbar><GlassNavbarBrand href="#"><b>Harbour Stage</b></GlassNavbarBrand><GlassNavbarLinks>{(['play', 'book', 'foyer'] as const).map((p) => <GlassNavbarLink key={p} asChild current={page === p}><a href={`#${p}`} onClick={(e) => { e.preventDefault(); go(p) }}>{{ play: 'The play', book: 'Book', foyer: 'Foyer' }[p]}</a></GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? 'light' : 'dark' }}>Lights</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-6">
      {page === 'play' && <GlassBentoGrid columns={3}>
        <GlassBentoTile across={2} down={2} title={<h2>{SHOWS.find((s) => s.value === show)!.label}</h2>} description="The stage, from all sides"><GlassViewer360 alt="The stage" ratio={4 / 3} images={PHOTOS[show]} value={angle} onValueChange={(a) => { log('angle', a); setAngle(a) }} autoPlay /></GlassBentoTile>
        <GlassBentoTile title={<h3>What plays</h3>}><GlassSelect className="w-full" label="Play" value={show} onValueChange={(v) => v && setShow(v)} options={SHOWS} /></GlassBentoTile>
        <GlassBentoTile title={<h3>Sold</h3>}><GlassGauge label="January" value={taken ? 60 + taken.length : null} format={{ style: 'percent' }} target={90} zones={[{ from: 0, label: 'Free', tone: 'green' }, { from: 63, label: 'Nearly full', tone: 'orange' }]} /></GlassBentoTile>
        <GlassBentoTile across={3} title={<h3><a className="after:absolute after:inset-0" href="#book" onClick={(e) => { e.preventDefault(); setPage('book') }}>Choose an evening</a></h3>} />
      </GlassBentoGrid>}
      {page === 'book' && <><GlassTabs aria-label="Play" value={show} onValueChange={(v) => setShow(v as string)} options={SHOWS} />
        <GlassBookingSlots aria-label="Evening" className="w-full" slots={slots} loading={loading} min="2027-01-01" max="2027-04-30" today="2026-12-31" onMonthChange={(m) => { log('month', m); if (!slots.some((s) => s.value.startsWith(m))) void load(show, m) }} value={when} onValueChange={(v) => { log('when', v); setWhen(v) }}>Times are those of the harbour</GlassBookingSlots>
        {when && (taken ? <GlassSeatPicker aria-label="Seats" tiers={TIERS} rows={ROWS} taken={taken} max={3} value={seats} onValueChange={(s) => { log('seats', s); setSeats(s) }} /> : <p>Looking for seats</p>)}
        <GlassButton material="tinted" className="bg-[#0088ff] text-white" disabled={!seats.length} onClick={() => setPay(true)}>{seats.length ? `Pay for ${seats.length}` : 'Choose seats'}</GlassButton></>}
      {page === 'foyer' && <><GlassPoll question="Which one next?" options={[{ value: 'tides', label: 'Tides', votes: 20 }, { value: 'ash', label: 'Ash and Oak', votes: 13 }]} value={vote} onValueChange={async (v) => { log('vote', v); const was = vote; setVote(v as string); await wait(400); if (v === 'ash' && tries.current < 3) { tries.current = 3; setVote(was); toast.error('Your vote did not arrive') } else setFeed((f) => [{ id: `v${f.length}`, people: [{ name: 'You' }], action: `voted for ${v}`, time: Date.now(), unread: true }, ...f]) }} note="2 days left" />
        <GlassActivityFeed aria-label="Foyer" hold items={feed} onLoadMore={more ? async () => { await wait(500); setFeed((f) => [...f, { id: 'o1', people: [{ name: 'Tom' }], action: 'opened the house', time: '2026-12-01T08:00' }]); setMore(false) } : undefined} /><GlassButton onClick={() => setPage('book')}>Book again</GlassButton></>}
      <p data-s="" className="break-all">{JSON.stringify({ page, show, when, seats, done, vote })}</p>
    </main>
    <GlassSheet open={pay} onOpenChange={setPay}><GlassSheetContent><GlassSheetTitle>Pay for {seats.join(', ')}</GlassSheetTitle><GlassForm className="flex flex-col" onSubmit={async ({ name }: { name: string }) => { log('pay', name, seats); await wait(500); if (tries.current++ === 0) { setTaken((t) => [...(t ?? []), seats[0]]); return { name: `Somebody took ${seats[0]}` } } setDone((d) => [...d, ...seats]); setFeed((f) => [{ id: `p${Date.now()}`, people: [{ name }], action: `booked ${show}`, time: Date.now(), unread: true }, ...f]); setPay(false); setWhen(null); setPage('foyer'); toast.success('See you there', { action: { label: 'Undo', onAction: () => { setDone([]); setPage('book') } } }) }}><GlassSheetBody><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write your name.</GlassFieldError></GlassField><GlassFormMessage /></GlassSheetBody><div className="p-4"><GlassFormSubmit pendingLabel="Paying" successLabel="Paid">Pay</GlassFormSubmit></div></GlassForm></GlassSheetContent></GlassSheet>
    <GlassDialog alert open={leave} onOpenChange={setLeave}><GlassDialogContent><GlassDialogTitle>Let the seats go?</GlassDialogTitle><GlassDialogDescription>Somebody else can take them.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Stay</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => { setSeats([]); setPage('foyer') }}>Let go</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  </div>
}
