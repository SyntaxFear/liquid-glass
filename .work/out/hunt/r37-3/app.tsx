import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSeatPicker, type GlassSeat } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetContent, GlassSheetDescription, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

// ── The server ───────────────────────────────────────────────────────────
type Db = Record<string, any>
const w = (typeof window === 'undefined' ? {} : window) as any
const START = Date.now()
const FIRST: Db = {
  user: null,
  taken: { lantern: ['A3', 'A4', 'B1', 'C5', 'D7', 'D8', 'E2'] },
  mine: {},
  cart: {},
  wish: [],
  cities: [{ timeZone: 'Asia/Tbilisi' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }],
  comments: [
    { id: 'c1', author: 'Nino Lomidze', time: START - 9e6, body: 'Row C is the best one: the projector is right behind you, and you still see the whole screen.', likes: 7 },
    { id: 'c2', parentId: 'c1', author: 'Tomás Oliveira', time: START - 7e6, body: 'Is there room for a pram at the side?', likes: 1 },
    { id: 'c3', author: 'Ana Beridze', mine: true, time: START - 5e6, body: 'We went on Friday. Bring a jumper, the hall is cold.' },
  ],
  light: { x: 40, y: 65 },
  camera: { x: 0, y: 0 },
  trip: 'booked',
}
const load = (): Db => { try { return JSON.parse(sessionStorage.getItem('db') ?? '') } catch { return structuredClone(FIRST) } }
const db: Db = typeof sessionStorage === 'undefined' ? structuredClone(FIRST) : load()
w.db = db; w.log = []; w.fail = []; w.wait = 300
export const call = (what: string, body?: any, run?: () => any) => {
  w.log.push(what + (body === undefined ? '' : ' ' + JSON.stringify(body)))
  return new Promise<any>((yes, no) => setTimeout(() => {
    const i = w.fail.indexOf(what.split(' ')[0])
    if (i >= 0) { w.fail.splice(i, 1); w.log.push('✗ ' + what); return no(new Error('503')) }
    const answer = run?.()
    sessionStorage.setItem('db', JSON.stringify(db))
    yes(answer === undefined ? undefined : structuredClone(answer))
  }, w.wait))
}
const useLoad = <T,>(what: string, get: () => T) => {
  const [data, set] = useState<T | null>(null)
  const [failed, fail] = useState(false)
  const [n, again] = useState(0)
  useEffect(() => { let on = true; fail(false); call('get-' + what, undefined, get).then((d) => on && set(d), () => on && fail(true)); return () => { on = false } }, [what, n])
  return { data, set, failed, again: () => again((k) => k + 1) }
}

// ── Pictures ─────────────────────────────────────────────────────────────
const svg = (s: string) => `data:image/svg+xml,${encodeURIComponent(s)}`
const pic = (a: string, b: string, shape: string) => svg(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 200 200"><path fill="${a}" d="M0 0h200v200H0z"/><path fill="${b}" d="M0 150h200v50H0z"/>${shape}</svg>`)
const sack = (i: number, n: number, c: string) => { const t = (i / n) * 2 * Math.PI, k = Math.cos(t), s = Math.sin(t); return svg(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 200 200"><ellipse cx="100" cy="172" rx="62" ry="12" fill="#0002"/><rect x="${100 - 40 - 8 * Math.abs(s)}" y="40" width="${80 + 16 * Math.abs(s)}" height="130" rx="26" fill="${c}"/>${k > -0.1 ? `<rect x="${100 - 28 * k + 30 * s}" y="100" width="${56 * Math.max(k, 0.05)}" height="52" rx="10" fill="#fff6"/><circle cx="${100 + 34 * s}" cy="70" r="${9 * Math.max(k, 0.1)}" fill="#ffd25c"/>` : `<path d="M${80 - 30 * s} 50v110M${120 - 30 * s} 50v110" stroke="#0006" stroke-width="9"/>`}<text x="100" y="30" text-anchor="middle" font-size="12">${Math.round((i / n) * 360)}</text></svg>`) }
const turns = (c: string) => Array.from({ length: 36 }, (_, i) => sack(i, 36, c))
export const GOODS = [
  { id: 'sack', name: 'Ridge backpack', line: '32 l, moss green', price: 84, was: 112, kind: 'Walk', rating: 4.6, count: 128, badge: 'New', pic: pic('#cfe3d6', '#b7d3c1', '<rect x="60" y="40" width="80" height="126" rx="26" fill="#3f7d5c"/><rect x="72" y="100" width="56" height="50" rx="10" fill="#2f6248"/>') },
  { id: 'tent', name: 'Two-person tent', line: 'Stands in four minutes, also in the dark and in the rain', price: 249, kind: 'Sleep', rating: 4.1, count: 12, pic: pic('#d8e6f7', '#b9cfe8', '<path d="M30 160 100 50l70 110z" fill="#d9822b"/><path d="M84 160l16-60 16 60z" fill="#7a4212"/>') },
  { id: 'lamp', name: 'Reading lamp', line: 'Clips to a book', price: 19.5, kind: 'Sleep', rating: 3.8, count: 1204, sold: true, pic: pic('#f6e7c8', '#ecd4a2', '<circle cx="100" cy="90" r="34" fill="#ffc53d"/><path d="M96 124h8v36h-8z" fill="#444"/>') },
  { id: 'cup', name: 'Enamel mug', line: 'Sea blue', price: 14, was: 18, kind: 'Eat', rating: 4.9, count: 88, pic: pic('#dfeff5', '#c0dde8', '<rect x="62" y="70" width="68" height="80" rx="10" fill="#1b6e93"/><path d="M130 90h16v36h-16" fill="none" stroke="#1b6e93" stroke-width="9"/>') },
  { id: 'map', name: 'Walking map of Svaneti', line: '1 : 50 000', price: 12, kind: 'Walk', rating: null, count: 0, pic: pic('#efe8dc', '#e0d4bf', '<path d="M40 60l40-14 40 14 40-14v94l-40 14-40-14-40 14z" fill="#6f9b5b"/><path d="M80 46v94M120 60v94" stroke="#fff" stroke-width="3"/>') },
]
const SHOPS = [
  { value: 'cinema', label: 'Cinema', color: '#b45309', href: '#/film' },
  { value: 'shop', label: 'Shop', color: '#1e6ef4', href: '#/shop' },
  { value: 'trips', label: 'Trips', color: '#0f766e', href: '#/trip' },
  { value: 'crew', label: 'Crew', color: '#7c3aed', href: '#/crew' },
  { value: 'help', label: 'Help', color: '#475569', href: 'https://example.com/help', target: '_blank' },
]
const appOf = (path: string) => (path.startsWith('/shop') ? 'shop' : path.startsWith('/film') ? 'cinema' : path.startsWith('/trip') ? 'trips' : path.startsWith('/crew') ? 'crew' : null)

const usePath = () => {
  const get = () => (typeof location === 'undefined' ? '/shop' : location.hash.slice(1) || '/shop')
  const [path, set] = useState(get)
  useEffect(() => { const on = () => { set(get()); scrollTo(0, 0) }; addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  return path
}

// ── Shell ────────────────────────────────────────────────────────────────
export function App() {
  const path = usePath()
  const [user, setUser] = useState<string | null>(db.user)
  const [cart, setCart] = useState<Record<string, number>>(db.cart)
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  if (!user) return <><Login onIn={setUser} /><GlassToaster /></>
  return (
    <div className="min-h-screen scroll-pt-20 text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#/shop">Lanterna</GlassNavbarBrand>
        <GlassNavbarLinks>
          <GlassNavbarLink href="#/shop" current={path.startsWith('/shop')}>Shop</GlassNavbarLink>
          <GlassNavbarLink href="#/film" current={path.startsWith('/film')}>Tonight</GlassNavbarLink>
          <GlassNavbarLink href="#/trip" current={path.startsWith('/trip')}>My trip</GlassNavbarLink>
          <GlassNavbarLink href="#/crew" current={path.startsWith('/crew')}>Crew</GlassNavbarLink>
        </GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassThemeSwitcher compact variant="plain" />
          <GlassAppSwitcher variant="plain" align="end" apps={SHOPS} value={appOf(path)} label="Lanterna apps">
            <GlassSoftButton asChild><a href="#/shop">All apps</a></GlassSoftButton>
          </GlassAppSwitcher>
          <GlassNavbarAction aria-label={`Cart, ${count}`} className="max-md:hidden">Cart {count}</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl px-4 pb-24">
        {path === '/shop' && <Shop cart={cart} setCart={setCart} />}
        {path === '/shop/sack' && <Sack setCart={setCart} />}
        {path === '/film' && <Film />}
        {path === '/trip' && <Trip />}
        {path === '/crew' && <Crew />}
      </main>
      <GlassToaster />
    </div>
  )
}

function Login({ onIn }: { onIn: (name: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(false)
  return (
    <main id="main" className="grid min-h-screen place-items-center p-4 text-neutral-900 dark:text-white">
      <GlassPanel className="w-full max-w-sm p-6">
        <form className="flex flex-col gap-4" onSubmit={async (e) => { e.preventDefault(); const email = String(new FormData(e.currentTarget).get('email')); setBusy(true); setError(false); try { await call('login', { email }, () => { db.user = email }); onIn(email) } catch { setError(true) } finally { setBusy(false) } }}>
          <h1 className="text-xl font-semibold">Lanterna</h1>
          <GlassAlert tone="red" title="We could not sign you in" open={error} onOpenChange={setError} dismissible>Try again in a moment.</GlassAlert>
          <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError><GlassFieldError match="typeMismatch">Enter a whole email.</GlassFieldError></GlassField>
          <GlassButton type="submit" material="tinted" disabled={busy} className="bg-[#0088ff] text-white">{busy ? 'One moment' : 'Sign in'}</GlassButton>
        </form>
      </GlassPanel>
    </main>
  )
}

const Loading = ({ failed, again, children }: { failed: boolean; again: () => void; children: ReactNode }) => failed ? <GlassEmptyState title="This did not load" actions={<GlassEmptyStateAction onClick={again}>Try again</GlassEmptyStateAction>}>The server is having a rest.</GlassEmptyState> : <>{children}</>

function Shop({ cart, setCart }: { cart: Record<string, number>; setCart: (c: Record<string, number>) => void }) {
  const { data, failed, again } = useLoad('goods', () => GOODS)
  const [find, setFind] = useState('')
  const [kind, setKind] = useState<string | null>(null)
  const [wish, setWish] = useState<string[]>(db.wish)
  const shown = data?.filter((g) => (!kind || g.kind === kind) && g.name.toLowerCase().includes(find.toLowerCase()))
  const add = (id: string) => call('add', id, () => { db.cart[id] = (db.cart[id] ?? 0) + 1; return db.cart }).then((c) => { setCart(c); toast.success('In your cart', { description: GOODS.find((g) => g.id === id)!.name }) })
  return (
    <>
      <GlassPageHeader className="top-20" title="Packing for Svaneti" description="What our guides carry themselves." actions={<GlassSoftButton size="lg" onClick={() => toast('Link copied')}>Share</GlassSoftButton>}>
        <div className="flex flex-wrap items-center gap-3">
          <GlassInput aria-label="Search the shop" placeholder="Search" value={find} onValueChange={setFind} className="w-56" />
          <GlassChipGroup aria-label="Kind">{['Walk', 'Sleep', 'Eat'].map((k) => <GlassChip key={k} pressed={kind === k} onPressedChange={(on) => setKind(on ? k : null)}>{k}</GlassChip>)}</GlassChipGroup>
        </div>
      </GlassPageHeader>
      <Loading failed={failed} again={again}>
        {!shown ? <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[1, 2, 3, 4].map((i) => <GlassSkeleton key={i} shape="block" className="h-80" />)}</div> : shown.length === 0 ? <GlassEmptyState kind="search" title="Nothing matches" actions={<GlassEmptyStateAction onClick={() => { setFind(''); setKind(null) }}>Show everything</GlassEmptyStateAction>} /> : (
          <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
            {shown.map((g) => (
              <li key={g.id} className="flex">
                <GlassProductCard title={<h2>{g.name}</h2>} description={g.line} href={undefined} media={<GlassImage src={g.pic} alt="" />} price={g.price} originalPrice={g.was} currency="EUR" rating={g.rating} ratingCount={g.count} badge={g.badge} soldOut={g.sold}
                  mediaAction={<GlassToggle size="sm" aria-label={`Keep ${g.name}`} pressed={wish.includes(g.id)} onPressedChange={(on) => { const next = on ? [...wish, g.id] : wish.filter((x) => x !== g.id); setWish(next); void call('wish', next, () => { db.wish = next }) }} icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20" /></svg>} />}
                  onAdd={() => add(g.id)} {...(g.id === 'sack' ? { title: 'Ridge backpack', href: '#/shop/sack' } : {})}>
                  {cart[g.id] ? <GlassChip size="sm" tone="green">{cart[g.id]} in cart</GlassChip> : null}
                </GlassProductCard>
              </li>
            ))}
          </ul>
        )}
      </Loading>
    </>
  )
}

const COLORS = { Moss: '#3f7d5c', Clay: '#b4552d', Slate: '#475569' }
const SETS = Object.fromEntries(Object.entries(COLORS).map(([k, c]) => [k, turns(c)]))
function Sack({ setCart }: { setCart: (c: Record<string, number>) => void }) {
  const [color, setColor] = useState<string>('Moss')
  const [angle, setAngle] = useState(0)
  const [size, setSize] = useState('32')
  const price = { '20': 68, '32': 84, '45': 112 }[size]!
  return (
    <>
      <GlassPageHeader className="top-20" title="Ridge backpack" description="For three days, or a week without a tent." back={<GlassPageHeaderBack href="#/shop">Shop</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" onClick={() => toast('Link copied')}>Share</GlassSoftButton>} />
      <div className="grid gap-6 md:grid-cols-2">
        <GlassPanel className="flex flex-col gap-4 p-4">
          <GlassViewer360 alt={`A ${color} backpack`} images={SETS[color]} value={angle} onValueChange={setAngle} onValueCommit={(v) => w.log.push('angle ' + v)} />
          <div className="flex flex-wrap justify-center gap-2">{Object.entries({ Front: 0, Side: 90, Back: 180 }).map(([n, a]) => <GlassSoftButton key={n} aria-pressed={angle === a} onClick={() => setAngle(a)}>{n}</GlassSoftButton>)}</div>
        </GlassPanel>
        <div className="flex flex-col gap-4">
          <GlassTabs aria-label="Colour" value={color} onValueChange={setColor} options={Object.keys(COLORS).map((c) => ({ value: c, label: c }))} />
          <GlassProductCard title="Ridge backpack" description={`${size} l, ${color.toLowerCase()}`} price={price} originalPrice={112} currency="EUR" onAdd={() => call('add', `sack-${size}-${color}`, () => { db.cart[`sack-${size}`] = (db.cart[`sack-${size}`] ?? 0) + 1; return db.cart }).then(setCart)}>
            <GlassChipGroup aria-label="Size">{['20', '32', '45'].map((s) => <GlassChip key={s} pressed={s === size} onPressedChange={() => setSize(s)}>{s} l</GlassChip>)}</GlassChipGroup>
          </GlassProductCard>
        </div>
      </div>
    </>
  )
}

const TIERS = [{ id: 'near', label: 'Front', price: '€9', tone: 'green' as const }, { id: 'mid', label: 'Middle', price: '€12', tone: 'orange' as const }]
const line = (r: string, n: number, tier: string): (GlassSeat | null)[] => Array.from({ length: n + 1 }, (_, i) => (i === n / 2 ? null : { id: `${r}${i < n / 2 ? i + 1 : i}`, tier }))
const HALL = [{ label: 'A', seats: line('A', 6, 'near') }, { label: 'B', seats: line('B', 8, 'near') }, { label: 'C', seats: line('C', 8, 'mid'), gap: true }, { label: 'D', seats: line('D', 8, 'mid') }, { label: 'E', seats: line('E', 8, 'mid') }]
const priceOf = (id: string) => (id < 'C' ? 9 : 12)
const FILES = [
  { name: 'Poster.svg', size: 240_000, src: pic('#1c2540', '#0d1326', '<circle cx="100" cy="80" r="34" fill="#ffc53d"/><path d="M0 170 60 110l40 40 40-60 60 80z" fill="#3b5b92"/>') },
  { name: 'What the critics say.txt', size: 1400, src: 'data:text/plain,' + encodeURIComponent('Il lume. A film like a lamp in a window.\n\nThe Tbilisi Weekly') },
  { name: 'Times, January.csv', size: 320, src: 'data:text/csv,' + encodeURIComponent('Day,Time\nFri,20:15\nSat,18:00\n') },
  { name: 'Subtitles.zip', size: 88_000, src: 'data:application/zip,PK' },
]
function Film() {
  const seats = useLoad('seats', () => ({ taken: db.taken.lantern as string[], mine: (db.mine.lantern ?? []) as string[] }))
  const comments = useLoad('comments', () => db.comments as any[])
  const [picked, setPicked] = useState<string[]>(() => { try { return JSON.parse(sessionStorage.getItem('picked') ?? '[]') } catch { return [] } })
  useEffect(() => sessionStorage.setItem('picked', JSON.stringify(picked)), [picked])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [ask] = useState(() => createConfirm())
  const [wipe] = useState(() => createConfirm())
  w.refresh = seats.again
  const total = picked.reduce((s, id) => s + priceOf(id), 0)
  const mine = seats.data?.mine ?? []
  const book = async () => {
    if (!(await ask())) return
    setBusy(true); setError('')
    try {
      const got = await call('book', picked, () => {
        const lost = picked.filter((id) => db.taken.lantern.includes(id))
        if (lost.length) return { lost, taken: db.taken.lantern }
        db.taken.lantern.push(...picked); db.mine.lantern = [...(db.mine.lantern ?? []), ...picked]
        return { lost: [], taken: db.taken.lantern, mine: db.mine.lantern }
      })
      if (got.lost.length) { setError(`${got.lost.join(', ')} went to somebody else a moment ago.`); seats.set({ taken: got.taken, mine }) } else { seats.set({ taken: got.taken, mine: got.mine }); setPicked([]); toast.success('Booked', { description: `Seats ${picked.join(', ')}` }) }
    } catch { setError('The booking did not get through.') } finally { setBusy(false) }
  }
  return (
    <>
      <GlassPageHeader className="top-20" title="Il lume" description="Tonight at 20:15, hall 2. Italian with English subtitles." back={<GlassPageHeaderBack href="#/shop">Tonight</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" variant="solid" className="bg-[#1e6ef4]!" disabled={!picked.length || busy} onClick={book}>Book</GlassSoftButton>} />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <GlassPanel className="flex flex-col gap-4 p-5">
          <Loading failed={seats.failed} again={seats.again}>
            {!seats.data ? <GlassSkeleton shape="block" className="h-72" /> : (
              <>
                <GlassSeatPicker aria-label="Seats in hall 2" stage="Screen" rows={HALL} tiers={TIERS} taken={seats.data.taken} max={4} value={picked} onValueChange={setPicked} disabled={busy} />
                <p aria-live="polite" className="text-center text-sm font-medium tabular-nums">{picked.length ? `${picked.join(', ')} · €${total}` : 'No seat yet'}</p>
                {error && <GlassAlert tone="red" title="Not booked" actions={picked.length ? <GlassAlertAction onClick={book}>Try again</GlassAlertAction> : undefined}>{error}</GlassAlert>}
                {mine.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-medium">Your seats: {mine.join(', ')}</p>
                    <GlassHoldButton variant="soft" pendingLabel="Giving back" successLabel="Given back" errorLabel="Not given back" onConfirm={() => call('giveback', mine, () => { db.taken.lantern = db.taken.lantern.filter((x: string) => !mine.includes(x)); db.mine.lantern = []; return { taken: db.taken.lantern, mine: [] } }).then(seats.set)}>Hold to give back</GlassHoldButton>
                  </div>
                )}
              </>
            )}
          </Loading>
        </GlassPanel>
        <div className="flex min-w-0 flex-col gap-6">
          <section>
            <h2 className="mb-2 text-[17px] leading-6 font-semibold">For the press</h2>
            <GlassQuickLook files={FILES} onIndexChange={(i) => w.log.push('look ' + i)}>
              <GlassItemGroup>{FILES.map((f, i) => <GlassItem key={f.name} asChild title={f.name} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup>
            </GlassQuickLook>
          </section>
          <section>
            <h2 className="mb-3 text-[17px] leading-6 font-semibold">What people say</h2>
            <Loading failed={comments.failed} again={comments.again}>
              {!comments.data ? <GlassSkeleton lines={4} /> : (
                <GlassCommentThread aria-label="Comments" comments={toCommentTree(comments.data)} avatar={<GlassAvatar name="Ana Beridze" aria-hidden />}
                  onSend={async (body, to) => { const saved = await call('say', { body, to: to?.id ?? null }, () => { const c = { id: 'n' + Math.random(), parentId: to?.id, author: 'Ana Beridze', time: Date.now(), body, mine: true }; db.comments.push(c); return c }); comments.set((all: any) => [...all, saved]) }}
                  onLike={(c, liked) => { const next = (all: any) => all.map((x: any) => (x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x)); comments.set(next); call('like', { id: c.id, liked }, () => { db.comments = next(db.comments) }).catch(() => { comments.set((all: any) => all.map((x: any) => (x.id === c.id ? { ...x, liked: !liked, likes: (x.likes ?? 0) + (liked ? -1 : 1) } : x))); toast.error('That like did not get through') }) }}
                  onEdit={async (c, body) => { await call('edit', { id: c.id, body }, () => { db.comments = db.comments.map((x: any) => (x.id === c.id ? { ...x, body, edited: true } : x)) }); comments.set((all: any) => all.map((x: any) => (x.id === c.id ? { ...x, body, edited: true } : x))) }}
                  onRemove={async (c) => { if (!(await wipe())) return; try { await call('remove', c.id, () => { db.comments = db.comments.filter((x: any) => x.id !== c.id) }); comments.set((all: any) => all.filter((x: any) => x.id !== c.id)) } catch { toast.error('Not deleted') } }} />
              )}
            </Loading>
          </section>
        </div>
      </div>
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Book {picked.join(', ')}?</GlassDialogTitle><GlassDialogDescription>€{total}, paid at the desk.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Book</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassDialog alert controller={wipe.controller}><GlassDialogContent><GlassDialogTitle>Delete this comment?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" value="confirm">Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </>
  )
}

const ALL: GlassWorldClockCity[] = [{ timeZone: 'America/New_York' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'Australia/Sydney' }, { timeZone: 'America/Sao_Paulo', name: 'São Paulo' }]
const walk = (n: number, step: number, wild: number) => Array.from({ length: n }, (_, i) => { const at = (k: number) => 210 + 40 * Math.sin(k / (n / 5)) + wild * Math.sin(k * 1.9), [o, c] = [at(i), at(i + 1)], r = wild * (0.4 + Math.abs(Math.sin(i * 1.3))); return { day: new Date(Date.UTC(2026, 11, 28 - (n - i) * step)).toISOString().slice(0, 10), open: Math.round(o), high: Math.round(Math.max(o, c) + r), low: Math.round(Math.min(o, c) - r), close: Math.round(c) } })
const PRICES = { days: walk(30, 1, 6), weeks: walk(26, 7, 12) }
const FLOWS = (hotel: number) => [
  { from: 'Savings', to: 'Trip', value: 1200 }, { from: 'Gift from Mum', to: 'Trip', value: 400 },
  { from: 'Trip', to: 'Flights', value: 640 }, { from: 'Trip', to: 'Rooms', value: hotel }, { from: 'Trip', to: 'Food', value: 960 - hotel },
  { from: 'Rooms', to: 'Mestia', value: hotel * 0.6 }, { from: 'Rooms', to: 'Ushguli', value: hotel * 0.4 },
]
function Trip() {
  const { data: cities, set, failed, again } = useLoad('cities', () => db.cities as GlassWorldClockCity[])
  const [range, setRange] = useState<'days' | 'weeks'>('days')
  const [hotel, setHotel] = useState(600)
  const [hour, setHour] = useState<number | null>(null)
  const [state, setState] = useState(db.trip)
  const [active, setActive] = useState<number | null>(null)
  const change = (next: GlassWorldClockCity[]) => { const was = cities; set(next); call('cities', next.map((c) => c.timeZone), () => { db.cities = next }).catch(() => { set(was); toast.error('Not saved') }) }
  const rest = ALL.filter((c) => !cities?.some((o) => o.timeZone === c.timeZone))
  if (state === 'gone') return <GlassEmptyState title="No trip" actions={<GlassEmptyStateAction onClick={() => { db.trip = 'booked'; setState('booked') }}>Book it again</GlassEmptyStateAction>}>You cancelled Svaneti.</GlassEmptyState>
  return (
    <>
      <GlassPageHeader className="top-20" title="Svaneti in May" description="Four people, six days. The flight leaves on 9 May." back={<GlassPageHeaderBack href="#/shop">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" iconOnly aria-label="Share"><Glyph name="download" /></GlassSoftButton>}>
        <GlassChipGroup aria-label="About"><GlassChip>4 people</GlassChip><GlassChip tone="green" dot>Confirmed</GlassChip></GlassChipGroup>
      </GlassPageHeader>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="flex min-w-0 flex-col gap-3">
          <div className="flex items-center justify-between gap-3"><h2 className="text-[17px] leading-6 font-semibold">Where everybody is</h2>
            <GlassSelect aria-label="Add a place" placeholder="Add a place" value={null} disabled={!rest.length || !cities} onValueChange={(v) => { const c = ALL.find((x) => x.timeZone === v); if (c && cities) change([...cities, c]) }} options={rest.map((c) => ({ value: c.timeZone, label: c.name ?? c.timeZone.split('/')[1].replace('_', ' ') }))} /></div>
          <Loading failed={failed} again={again}>{!cities ? <GlassSkeleton shape="block" className="h-44" /> : <GlassWorldClock aria-label="Where everybody is" home="Asia/Tbilisi" cities={cities} at={hour === null ? undefined : Date.UTC(2026, 4, 9, hour)} onRemove={(c) => change(cities.filter((x) => x !== c))} />}</Loading>
          <GlassPanel className="flex flex-col gap-3 p-4"><Switch label="Find an hour for a call" checked={hour !== null} onChange={(on) => setHour(on ? 9 : null)} />{hour !== null && <RangeSlider label="Hour" value={hour} onChange={setHour} min={0} max={23} />}</GlassPanel>
        </section>
        <section className="min-w-0">
          <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[17px] leading-6 font-semibold">The flight's price</h2><GlassTabs size="sm" aria-label="Range" value={range} onValueChange={(r) => { setRange(r); setActive(null) }} options={[{ value: 'days', label: 'Days' }, { value: 'weeks', label: 'Weeks' }]} /></div>
          <GlassCandlestickChart aria-label="Price of the flight" data={PRICES[range]} x="day" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} active={active} onActiveChange={setActive} />
          <p className="mt-2 text-sm" data-read="">{active === null ? 'Point at a day.' : `Closed at €${PRICES[range][active]?.close}`}</p>
        </section>
        <section className="min-w-0 md:col-span-2">
          <h2 className="mb-3 text-[17px] leading-6 font-semibold">Where the money goes</h2>
          <GlassSankeyChart aria-label="Where the money goes" data={FLOWS(hotel)} nodes={[{ id: 'Rooms', tone: 'orange' }]} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
          <GlassPanel className="mt-4 p-4"><RangeSlider label="Rooms" value={hotel} onChange={setHotel} min={200} max={900} step={50} format={(v) => `€${v}`} /></GlassPanel>
        </section>
        <GlassPanel className="flex flex-wrap items-center justify-between gap-3 p-5 md:col-span-2"><div><p className="text-sm font-semibold">Cancel the trip</p><p className="text-sm opacity-70">You get half of it back until 1 May.</p></div><GlassHoldButton variant="soft" icon={<Glyph name="trash" />} pendingLabel="Cancelling" successLabel="Cancelled" errorLabel="Not cancelled" onConfirm={() => call('cancel', undefined, () => { db.trip = 'gone' }).then(() => setState('gone'))}>Hold to cancel</GlassHoldButton></GlassPanel>
      </div>
    </>
  )
}

const PEOPLE: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Runs the house', children: [
  { value: 'kwame', label: 'Kwame Mensah', description: 'Projection', children: [{ value: 'yuki', label: 'Yuki Ono', description: 'Hall 1' }, { value: 'mateo', label: 'Mateo Silva', description: 'Hall 2' }] },
  { value: 'lena', label: 'Lena Vogt', description: 'Trips', children: [{ value: 'gio', label: 'Giorgi Kapanadze', description: 'Guide, Svaneti' }, { value: 'free', label: 'Open position', description: 'From May on', icon: <Glyph name="plus" /> }] },
  { value: 'ines', label: 'Inès Moreau', description: 'Shop' },
] }]
const find = (id: string | null, list = PEOPLE): GlassOrgItem | undefined => { for (const p of list) { if (p.value === id) return p; const c = find(id, p.children ?? []); if (c) return c } }
function Crew() {
  const [who, setWho] = useState<string | null>(null)
  const [light, setLight] = useState(db.light)
  const [saved, setSaved] = useState(db.light)
  const [cam, setCam] = useState<{ x: number; y: number }>(db.camera)
  const [running, setRunning] = useState(true)
  const person = find(who)
  return (
    <>
      <GlassPageHeader className="top-20" title="Crew" description="Who does what tonight, and the controls of hall 2." />
      <div className="flex flex-col gap-8">
        <GlassOrgChart aria-label="The crew" items={PEOPLE} value={who} onValueChange={setWho} />
        <div className="grid items-start gap-6 md:grid-cols-3">
          <form className="contents" data-light="" onSubmit={(e) => { e.preventDefault(); w.log.push('form ' + JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}>
            <div className="flex flex-col gap-3"><h2 className="text-[17px] leading-6 font-semibold">Light in the hall</h2>
              <GlassXYPad className="w-full" aria-label="Light in the hall" value={light} defaultValue={{ x: 50, y: 50 }} onValueChange={setLight} onValueCommit={(v) => call('light', v, () => { db.light = v }).then(() => setSaved(v), () => { setLight(saved); toast.error('The hall did not hear that') })} x={{ label: 'Warmth', name: 'warmth' }} y={{ label: 'Brightness', name: 'brightness', format: (v) => `${v} %` }} />
              <GlassButton type="submit" size="sm">Keep as a scene</GlassButton></div>
          </form>
          <div className="flex flex-col items-center gap-3"><h2 className="self-start text-[17px] leading-6 font-semibold">Stage camera</h2>
            <GlassJoystick label="Camera" onHold={({ x, y }, s) => setCam((c) => ({ x: Math.max(-100, Math.min(100, c.x + x * 60 * s)), y: Math.max(-100, Math.min(100, c.y + y * 60 * s)) }))} onValueChange={(v) => { if (!v.x && !v.y) w.log.push('rest') }} />
            <p data-cam="" className="text-sm tabular-nums">{Math.round(cam.x)}°, {Math.round(cam.y)}°</p></div>
          <div className="flex flex-col items-start gap-3"><h2 className="text-[17px] leading-6 font-semibold">The show</h2><p className="text-sm" data-show="">{running ? 'Il lume is running.' : 'Stopped.'}</p>
            <GlassHoldButton tone="orange" pendingLabel="Stopping" successLabel="Stopped" errorLabel="Still running" resetAfter={1500} onConfirm={() => call('stop').then(() => setRunning(false))}>Hold to stop</GlassHoldButton></div>
        </div>
      </div>
      <GlassSheet open={!!person} onOpenChange={(o) => !o && setWho(null)}><GlassSheetContent><GlassSheetTitle>{person?.label}</GlassSheetTitle><GlassSheetDescription>{person?.description}</GlassSheetDescription><GlassSoftButton size="lg" onClick={() => toast(`Called ${person?.label}`)}>Call</GlassSoftButton></GlassSheetContent></GlassSheet>
    </>
  )
}
