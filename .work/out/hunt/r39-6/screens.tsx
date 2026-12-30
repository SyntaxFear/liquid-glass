import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Call02Icon, CallEnd01Icon, Clock01Icon, File01Icon, Home01Icon, Mail01Icon, MusicNote03Icon, Note01Icon, Share08Icon, StarIcon } from '@hugeicons/core-free-icons'
import { useEffect, useState, type FormEvent } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, createConfirm } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'

/** State of the page, kept over a reload (as a router or a store does). */
function useKept<T>(key: string, first: T) {
  const [value, set] = useState<T>(() => { const was = localStorage.getItem(key); return was ? JSON.parse(was) : first })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, set] as const
}
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const svg = (body: string, w = 400, h = 300) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">${body}</svg>`)}`
const land = (sky: string, far: string, near: string, sun: string) => svg(`<path fill="${sky}" d="M0 0h400v300H0z"/><circle cx="290" cy="90" r="46" fill="${sun}"/><path fill="${far}" d="M0 210 110 90l90 100 70-60 130 110v60H0z"/><path fill="${near}" d="M0 250q120-60 230 0t170-10v60H0z"/>`)
const PHOTOS = { day: land('#8ec5e8', '#5b87a6', '#2f5d46', '#fff3c4'), night: land('#141a33', '#2a3158', '#0b0f1e', '#d7dcf5'), dusk: land('#f2b5a7', '#b9695a', '#5d3344', '#ffe08a') }

/* ── 1. The home screen of a tablet ── */
const CITIES: GlassWorldClockCity[] = [{ timeZone: 'Asia/Tokyo' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'America/New_York' }]
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
export function Home() {
  const [photo, setPhoto] = useKept<keyof typeof PHOTOS>('photo', 'day')
  const [cities, setCities] = useKept('cities', CITIES)
  const [open, setOpen] = useKept<string[]>('open', ['calendar'])
  const [news, setNews] = useKept<Record<string, number>>('news', { mail: 12, music: 1 })
  const [front, setFront] = useKept<string | null>('front', null)
  const [call, setCall] = useState<'none' | 'rings' | 'runs'>('none')
  const [song, setSong] = useKept('song', false)
  const [seconds, setSeconds] = useState(0)
  const [expanded, setExpanded] = useState<string | null>(null)
  useEffect(() => { if (call !== 'runs') return; const t = setInterval(() => setSeconds((n) => n + 1), 1000); return () => clearInterval(t) }, [call])
  const end = () => { setCall('none'); setExpanded(null) }
  const start = (id: string) => { setOpen((was) => (was.includes(id) ? was : [...was, id])); setNews((was) => ({ ...was, [id]: 0 })); setFront(id); if (id === 'music') setSong(true) }
  const activities: GlassActivity[] = []
  if (call !== 'none') activities.push({ id: 'call', label: call === 'rings' ? 'Mina is calling' : 'Call with Mina', leading: <HugeiconsIcon icon={Call02Icon} />, trailing: call === 'rings' ? 'Mina' : clock(seconds), content: (
    <div className="flex items-center gap-3"><GlassAvatar name="Mina Okafor" size="lg" /><div className="min-w-0 flex-1"><p className="truncate font-semibold">Mina Okafor</p><p className="text-sm tabular-nums opacity-70">{call === 'rings' ? 'Calling from work' : clock(seconds)}</p></div>
      <GlassSoftButton iconOnly size="lg" variant="destructive" aria-label={call === 'rings' ? 'Decline' : 'Hang up'} onClick={end}><HugeiconsIcon icon={CallEnd01Icon} /></GlassSoftButton>
      {call === 'rings' && <GlassSoftButton iconOnly size="lg" variant="solid" aria-label="Answer" onClick={() => { setSeconds(0); setCall('runs'); setExpanded(null) }}><HugeiconsIcon icon={Call02Icon} /></GlassSoftButton>}</div>) })
  if (song) activities.push({ id: 'song', label: 'Now playing', leading: <HugeiconsIcon icon={MusicNote03Icon} />, trailing: 'Side B', content: <><p className="font-semibold">Side B, third song</p><GlassSoftButton size="lg" onClick={() => setSong(false)}>Stop the song</GlassSoftButton></> })
  return (
    <main className="relative isolate flex min-h-dvh flex-col items-center gap-6 overflow-clip p-4 pb-28">
      <img src={PHOTOS[photo]} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
      <GlassDynamicIsland size="lg" activities={activities} expanded={expanded} onExpandedChange={setExpanded} />
      <div className="flex flex-wrap items-center justify-center gap-6">
        <GlassAnalogClock seconds label="Here" className={photo === 'night' ? 'text-white' : undefined} />
        <GlassCard className="flex gap-4 p-4">{cities.slice(0, 2).map((c) => <GlassAnalogClock key={c.timeZone} variant="bare" size="md" timeZone={c.timeZone} label={c.name ?? c.timeZone.split('/')[1].replace('_', ' ')} />)}</GlassCard>
      </div>
      <GlassWorldClock aria-label="Family" cities={cities} onRemove={(gone) => setCities((all) => all.filter((c) => c.timeZone !== gone.timeZone))} className="w-96 max-w-full" />
      <div className="flex flex-wrap justify-center gap-2">
        <GlassButton size="sm" disabled={cities.some((c) => c.name === 'Mumbai')} onClick={() => setCities((all) => [...all, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }])}>Add Mumbai</GlassButton>
        <GlassButton size="sm" onClick={() => setPhoto(photo === 'day' ? 'dusk' : photo === 'dusk' ? 'night' : 'day')}>Next wallpaper</GlassButton>
        <GlassButton size="sm" onClick={() => { setCall('rings'); setExpanded('call') }}>Let Mina call</GlassButton>
      </div>
      <p data-front="" className="rounded-full bg-white px-3 text-sm text-black">{front ? `${front} is open` : 'Nothing is open'}</p>
      <GlassDock aria-label="Apps" className="fixed bottom-4 left-1/2 -translate-x-1/2">
        <GlassDockItem label="Mail" color="#1e6ef4" icon={<HugeiconsIcon icon={Mail01Icon} />} badge={news.mail} running={open.includes('mail')} onSelect={() => start('mail')} />
        <GlassDockItem label="Calendar" color="#df2530" icon={<HugeiconsIcon icon={Calendar03Icon} />} running={open.includes('calendar')} onSelect={() => start('calendar')} />
        <GlassDockItem label="Music" color="#be185d" icon={<HugeiconsIcon icon={MusicNote03Icon} />} badge={news.music} running={open.includes('music')} onSelect={() => wait(600).then(() => start('music'))} />
        <GlassDockSeparator />
        <GlassDockItem label="Notes" color="#b45309" icon={<HugeiconsIcon icon={Note01Icon} />} running={open.includes('notes')} onSelect={() => start('notes')} />
        {open.includes('notes') && <GlassDockItem label="Close Notes" icon={<HugeiconsIcon icon={Clock01Icon} />} onSelect={() => { setOpen((was) => was.filter((o) => o !== 'notes')); setFront(null) }} />}
      </GlassDock>
    </main>
  )
}

/* ── 2. A walking club: its photos, its walkers ── */
type Shot = { id: string; place: string; high: string; src: string; likes: number; liked: boolean }
const SHOTS: Shot[] = [
  { id: 'a', place: 'Kazbegi', high: 'h-64', src: PHOTOS.day, likes: 1283, liked: false },
  { id: 'b', place: 'Batumi', high: 'h-44', src: PHOTOS.dusk, likes: 24, liked: true },
  { id: 'c', place: 'Mestia', high: 'h-56', src: PHOTOS.night, likes: 0, liked: false },
  { id: 'd', place: 'Borjomi', high: 'h-40', src: land('#cfe6c8', '#6fa07a', '#2c5a3f', '#fff'), likes: 999, liked: false },
]
const WALKERS: GlassLeaderboardEntry[] = [
  { id: 'yuki', name: 'Yuki Ono', score: 120.4 }, { id: 'ana', name: 'Ana Beridze', score: 113 }, { id: 'kwame', name: 'Kwame Mensah', score: 108.8 },
  { id: 'priya', name: 'Priya Raman', score: 104.2 }, { id: 'jonas', name: 'Jonas Weber', score: 99.6 }, { id: 'amara', name: 'Amara Osei', score: 97 }, { id: 'me', name: 'Mina Sato', score: 70.2, me: true },
]
export function Club() {
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 600); return () => clearTimeout(t) }, [])
  const [shots, setShots] = useKept('shots', SHOTS)
  const [walkers, setWalkers] = useKept('walkers', WALKERS)
  const [follows, setFollows] = useKept('follows', false)
  const [members, setMembers] = useKept('members', 4120)
  const [tab, setTab] = useKept('tab', 'photos')
  const [sent, setSent] = useState('')
  return (
    <main className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <header className="relative isolate flex flex-wrap items-end gap-3 overflow-clip rounded-3xl p-5 pt-32 text-white">
          <img src={PHOTOS.dusk} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
          <div className="min-w-0 flex-1"><h1 className="text-2xl font-semibold">Harbour walkers</h1><p data-members="">{members.toLocaleString('en-US')} members</p></div>
          <GlassFollowButton aria-label="Follow Harbour walkers" pressed={follows} onPressedChange={async (next) => { setFollows(next); setMembers((n) => n + (next ? 1 : -1)); await wait(500) }} />
          <GlassShareSheet>
            <GlassShareSheetTrigger icon={<HugeiconsIcon icon={Share08Icon} />}>Share</GlassShareSheetTrigger>
            <GlassShareSheetContent title="Harbour walkers" url="https://tide.app/clubs/harbour" image={PHOTOS.dusk}>
              <GlassShareSheetRow label="People">
                <GlassShareSheetTarget label="Ana Beridze" shape="circle" onSelect={() => wait(700).then(() => setSent('Ana Beridze'))} />
                <GlassShareSheetTarget label="Omar Haddad" shape="circle" onSelect={async () => { await wait(500); throw new Error('Nobody there') }} />
              </GlassShareSheetRow>
              <GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction icon={<HugeiconsIcon icon={StarIcon} />} onSelect={() => setSent('Favourites')} label="Add to favourites" /></GlassShareSheetActions>
            </GlassShareSheetContent>
          </GlassShareSheet>
        </header>
        <p data-sent="" role="status" className="text-sm">{sent ? `Sent to ${sent}` : 'Not sent yet'}</p>
        <GlassTabs aria-label="Part" value={tab} onValueChange={setTab} options={[{ value: 'photos', label: 'Photos' }, { value: 'walkers', label: 'Walkers' }]} />
        {!ready ? <p>Loading…</p> : tab === 'photos' ? (
          <>
            <GlassMasonryGrid columns={3} columnWidth={150}>
              {shots.map((s) => (
                <figure key={s.id} data-shot={s.id} className={`relative overflow-clip rounded-[20px] ${s.high}`}>
                  <img src={s.src} alt={s.place} className="absolute inset-0 size-full object-cover" />
                  <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-white"><span className="truncate font-medium">{s.place}</span>
                    <GlassLikeButton size="sm" label={`Like ${s.place}`} count={s.likes} pressed={s.liked} onPressedChange={(liked) => setShots((all) => all.map((o) => (o.id === s.id ? { ...o, liked, likes: o.likes + (liked ? 1 : -1) } : o)))} />
                  </figcaption>
                </figure>
              ))}
            </GlassMasonryGrid>
            <div className="flex gap-2">
              <GlassButton onClick={() => setShots((all) => [{ id: `n${all.length}`, place: `New ${all.length}`, high: 'h-48', src: PHOTOS.day, likes: 0, liked: false }, ...all])}>Add a photo</GlassButton>
              <GlassButton disabled={!shots.length} onClick={() => setShots((all) => all.slice(1))}>Remove the first</GlassButton>
            </div>
          </>
        ) : (
          <>
            <GlassLeaderboard aria-label="This month" podium max={5} items={walkers} format={{ style: 'unit', unit: 'kilometer', maximumFractionDigits: 1 }} className="max-w-110" />
            <div className="flex gap-2">
              <GlassButton onClick={() => setWalkers((all) => all.map((w) => (w.me ? { ...w, score: (w.score ?? 0) + 20, change: 2 } : w)))}>I walked 20 km</GlassButton>
              <GlassButton onClick={() => setWalkers((all) => all.filter((w) => w.id !== 'yuki'))}>Yuki leaves</GlassButton>
              <GlassButton onClick={() => setWalkers(WALKERS)}>Start over</GlassButton>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

/* ── 3. A shop for tickets: cart, payment, ticket ── */
const thing = (ground: string, ink: string) => svg(`<path fill="${ground}" d="M0 0h64v64H0z"/><path fill="${ink}" d="M20 22a12 12 0 0 1 24 0v30H20z"/>`, 64, 64)
const THINGS: GlassShoppingCartItem[] = [
  { id: 'seat', title: 'Harbour to Hill', description: 'Row F, 3 May', media: <GlassImage src={thing('#cfe3d6', '#2f7a5c')} alt="" placeholder="#cfe3d6" />, price: 42, quantity: 2, max: 6 },
  { id: 'book', title: 'Programme', description: 'Printed, 64 pages', media: <GlassImage src={thing('#26406b', '#ef8a4c')} alt="" placeholder="#26406b" />, price: 8.5 },
]
export function Shop() {
  const [counts, setCounts] = useKept<Record<string, number>>('counts', { seat: 2, book: 1 })
  const [code, setCode] = useState(''), [taken, setTaken] = useKept('taken', false), [wrong, setWrong] = useState(false)
  const [step, setStep] = useKept<'cart' | 'pending' | 'error' | 'done'>('step', 'cart')
  const [used, setUsed] = useKept('used', false)
  const [speed, setSpeed] = useKept<string | null>('speed', 'mail')
  const [tries, setTries] = useKept('tries', 0)
  const items = THINGS.filter((t) => counts[t.id]).map((t) => ({ ...t, quantity: counts[t.id] }))
  const sum = items.reduce((n, i) => n + (i.price ?? 0) * i.quantity, 0), off = taken ? sum / 10 : 0, post = speed === 'mail' ? 0 : 6, total = sum - off + post
  const euro = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR' }).format(n)
  useEffect(() => { if (step !== 'pending') return; const t = setTimeout(() => (setTries((n) => n + 1), setStep(tries ? 'done' : 'error')), 1200); return () => clearTimeout(t) }, [step, tries])
  return (
    <main className="min-h-dvh bg-[linear-gradient(160deg,#fdf3e1,#cfe3f5)] p-4 text-neutral-900 dark:bg-[linear-gradient(160deg,#1c1d30,#0b2b3a)] dark:text-white">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6">
        {step === 'cart' ? (
          <GlassShoppingCart items={items} currency="EUR" className="max-w-md"
            onQuantityChange={(id, n) => setCounts((all) => ({ ...all, [id]: n }))} onRemove={async (id) => { await wait(400); setCounts((all) => ({ ...all, [id]: 0 })) }}
            adjustments={[{ label: 'Delivery', amount: post || 'Free' }, ...(taken ? [{ label: 'HELLO, 10% off', amount: -off }] : [])]}
            onCheckout={async () => { await wait(700); setStep('pending') }}>
            <form onSubmit={(e: FormEvent) => { e.preventDefault(); const right = code.trim().toUpperCase() === 'HELLO'; setTaken(right); setWrong(!right) }}>
              <GlassInputGroup variant="soft" className="w-full"><GlassInputGroupInput aria-label="Code" placeholder="HELLO" value={code} onValueChange={(v) => (setCode(v), setWrong(false))} aria-invalid={wrong || undefined} autoComplete="off" /><GlassInputGroupButton type="submit">{taken ? 'Applied' : 'Apply'}</GlassInputGroupButton></GlassInputGroup>
              {wrong && <p role="status" className="mt-1.5 px-4 text-[13px] text-current/70">This code is not known.</p>}
            </form>
          </GlassShoppingCart>
        ) : (
          <GlassResultPage kind={step} title={step === 'pending' ? 'Waiting for your bank' : step === 'error' ? 'Your card was refused' : 'You are going'}
            details={<GlassDescriptionList><GlassDescriptionItem label="Amount">{euro(total)}</GlassDescriptionItem><GlassDescriptionItem label="Booking">{step === 'done' ? 'SV-2041' : null}</GlassDescriptionItem></GlassDescriptionList>}
            actions={step === 'done' ? <GlassResultPageAction variant="quiet" onClick={() => { setStep('cart'); setTries(0); setUsed(false); setCounts({ seat: 2, book: 1 }); setTaken(false); setCode('') }}>Buy more</GlassResultPageAction>
              : step === 'error' ? <><GlassResultPageAction onClick={() => setStep('pending')}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setStep('cart')}>Back to the cart</GlassResultPageAction></>
              : <GlassResultPageAction variant="quiet" onClick={() => setStep('cart')}>Cancel</GlassResultPageAction>}>
            {step === 'pending' ? 'This takes a few seconds.' : step === 'error' ? 'Nothing was paid.' : 'The tickets are under this.'}
          </GlassResultPage>
        )}
        {step === 'cart' && <GlassSelect label="Delivery" options={[{ value: 'mail', label: 'By mail' }, { value: 'post', label: 'By post' }]} value={speed} onValueChange={setSpeed} />}
        {step === 'cart' && !items.length && <GlassButton onClick={() => setCounts({ seat: 2, book: 1 })}>Fill it again</GlassButton>}
        {step === 'done' && (
          <section className="relative isolate w-full overflow-clip rounded-3xl p-5"><img src={PHOTOS.dusk} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
            <GlassTicket variant="glass" title="Harbour to Hill" description="North Pier" details={[{ label: 'Day', value: '3 May' }, { label: 'Seats', value: counts.seat }, { label: 'Guest', value: 'Maria Papadopoulou' }]} code="https://northpier.example/t/12" number="LH-0012" status={used ? 'used' : 'valid'}>
              <div className="flex gap-2"><GlassSoftButton onClick={() => setUsed(!used)}>{used ? 'Not used after all' : 'Use it'}</GlassSoftButton></div>
            </GlassTicket>
          </section>
        )}
        {step === 'done' && <GlassTicket title="Programme" details={[{ label: 'Pick up', value: 'At the door' }]} number="PR-7" status={used ? 'used' : 'valid'} />}
      </div>
    </main>
  )
}

/* ── 4. A workspace: files in tabs, a plan, a cover ── */
const PLAN: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100 },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'windows', label: 'Windows', start: '2026-10-14', end: '2026-10-23', progress: 20, after: 'plan', tone: 'orange' },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', after: ['roof', 'windows'] },
]
type Doc = { value: string; label: string; kind: 'home' | 'plan' | 'note'; unsaved?: boolean }
export function Desk() {
  const [docs, setDocs] = useKept<Doc[]>('docs', [{ value: 'home', label: 'Cover', kind: 'home' }, { value: 'plan', label: 'The house', kind: 'plan' }, { value: 'n1', label: 'Letter to Ada', kind: 'note', unsaved: true }])
  const [seen, setSeen] = useKept<string | null>('seen', 'home')
  const [plan, setPlan] = useState<GlassGanttTask[]>([])
  const [saved, setSaved] = useKept('plan', PLAN)
  useEffect(() => { const t = setTimeout(() => setPlan(saved), 600); return () => clearTimeout(t) }, []) // arrives after a while
  const put = (next: GlassGanttTask[]) => { setPlan(next); setSaved(next) }
  const [cover, setCover] = useKept('cover', 'linear-gradient(200deg, #1d2b64 0%, #8a3f8f 45%, #ffd8a8 100%)')
  const [text, setText] = useKept<Record<string, string>>('text', {})
  const [count, setCount] = useKept('count', 1)
  const [ask] = useState(() => createConfirm())
  const [name, setName] = useState('')
  const items: (Doc & GlassBrowserTab)[] = docs.map((d) => ({ ...d, pinned: d.kind === 'home', icon: <HugeiconsIcon icon={d.kind === 'home' ? Home01Icon : File01Icon} /> }))
  return (
    <main className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <div className="mx-auto max-w-4xl">
        <GlassBrowserTabs aria-label="Open files" items={items} onItemsChange={(next) => setDocs(next.map(({ value, label, kind, unsaved }) => ({ value, label, kind, unsaved })))} value={seen} onValueChange={setSeen}
          onAdd={() => { const value = `n${count + 1}`; setCount(count + 1); setDocs([...docs, { value, label: `Note ${count + 1}`, kind: 'note' }]); setSeen(value) }}
          onClose={async (item) => { if (!item.unsaved) return true; setName(item.label); return ask() }}>
          {docs.map((d) => (
            <GlassBrowserTabsPanel key={d.value} value={d.value} className="mt-5">
              {d.kind === 'home' ? (
                <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                  <div data-cover="" className="flex h-72 w-52 shrink-0 flex-col justify-between rounded-3xl p-5 text-white" style={{ background: cover }}><span className="text-3xl font-semibold">Our house</span><GlassButton size="sm" onClick={() => setCover('linear-gradient(90deg, #ff2d55, #6155f5)')}>Evening</GlassButton></div>
                  <GlassGradientPanel aria-label="Cover" alpha={false} value={cover} onValueChange={setCover} />
                  <GlassGradientPicker aria-label="Cover, small" value={cover} onValueChange={setCover} presets={[{ value: 'linear-gradient(90deg, #ff2d55, #6155f5)', label: 'Evening' }, { value: 'radial-gradient(circle, #fdf3e1, #ff8d28)', label: 'Lamp' }]} />
                </div>
              ) : d.kind === 'plan' ? (
                <div className="flex flex-col items-start gap-4">
                  <GlassGanttChart aria-label="The house" tasks={plan} onTasksChange={put} now="2026-10-16" />
                  <div className="flex flex-wrap gap-2"><GlassButton size="sm" onClick={() => put([...plan, { value: `t${plan.length}`, label: `Task ${plan.length + 1}`, start: '2026-11-05', end: '2026-11-11', after: plan.at(-1)?.value }])}>Add a task</GlassButton><GlassButton size="sm" disabled={!plan.length} onClick={() => put(plan.slice(0, -1))}>Take the last away</GlassButton><GlassButton size="sm" onClick={() => put(PLAN)}>Start over</GlassButton></div>
                </div>
              ) : (
                <GlassPanel className="p-4"><textarea aria-label={d.label} className="block h-32 w-full resize-none bg-transparent text-base outline-none" placeholder="Write…" value={text[d.value] ?? ''} onChange={(e) => { const v = e.target.value; setText((t) => ({ ...t, [d.value]: v })); setDocs((all) => all.map((o) => (o.value === d.value ? { ...o, unsaved: true } : o))) }} /><GlassSoftButton onClick={() => setDocs((all) => all.map((o) => (o.value === d.value ? { ...o, unsaved: false } : o)))}>Save</GlassSoftButton></GlassPanel>
              )}
            </GlassBrowserTabsPanel>
          ))}
        </GlassBrowserTabs>
        {!docs.length && <p>No file is open.</p>}
      </div>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Close {name}?</GlassDialogTitle><GlassDialogDescription>What you wrote is not saved yet.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Close it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </main>
  )
}
