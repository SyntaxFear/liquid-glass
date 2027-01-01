// A boat yard: a boat looked at from all sides, its parts on a drawing, spare parts in a cart, a coupon, a card, and a slip to launch from with its ticket; the tide on a gauge and a clock.
import { useEffect, useRef, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const svg = (vb: string, body: string, size = '') => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" ${size} viewBox="0 0 ${vb}">${body}</svg>`)
const round = (hull: string) => Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, l = 20 + Math.abs(Math.sin(a)) * 130; return svg('400 300', `<path fill="#cfe5ee" d="M0 0h400v300H0z"/><path fill="#7fb2c8" d="M0 210h400v90H0z"/><path fill="${hull}" d="M${200 - l} 170h${2 * l}l-${l * 0.25} 60h-${l * 1.5}z"/><path fill="#fff" d="M${196 + 30 * Math.sin(a)} 40l${60 * Math.sin(a)} 120h-${30 + 60 * Math.abs(Math.sin(a))}z"/><text x="20" y="40" font-size="22">${i * 15}</text>`, 'width="800" height="600"') })
const BOATS = { tern: { name: 'Tern', hull: '#a33c1f', draft: 0.9 }, gull: { name: 'Gull', hull: '#22405f', draft: 1.6 } }
const plan = svg('180 120', '<path fill="#f9cba0" d="M0 0h180v120H0z"/><path fill="#2f6f8f" d="M0 74h180v46H0z"/><path fill="#5a3a22" d="M87 14h2v74h-2z"/><path fill="#fdf6ea" d="M91 16v62h34C122 52 110 30 91 16z"/><path fill="#7d2f20" d="M52 84h76c-5 12-11 16-18 16H68c-8 0-13-6-16-16z"/>', 'width="1200" height="800"')
const thing = (c: string) => svg('200 200', `<path fill="#e9eef2" d="M0 0h200v200H0z"/><circle cx="100" cy="100" r="56" fill="${c}"/><circle cx="100" cy="100" r="24" fill="#e9eef2"/>`)
type Part = { id: string; title: string; text: string; price: number | null; was?: number; c: string; x: number; y: number; rating: number | null; count?: number; left: number; sizes?: string[] }
const PARTS: Part[] = [
  { id: 'sail', title: 'Mainsail', text: 'Cotton, 14 m²', price: 640, was: 720, c: '#d9a441', x: 59, y: 42, rating: 4.6, count: 12, left: 1 },
  { id: 'rope', title: 'Mooring rope', text: 'By the coil', price: 24, c: '#2f6f8f', x: 72, y: 75, rating: 4.2, count: 1204, left: 9, sizes: ['10 m', '20 m', '40 m'] },
  { id: 'paint', title: 'Red hull paint', text: 'Two tins', price: 58.5, c: '#a33c1f', x: 43, y: 78, rating: null, left: 3 },
  { id: 'oar', title: 'Pair of ash oars', text: 'On its way from Kotka', price: null, c: '#8a5a34', x: 20, y: 60, rating: 5, count: 1, left: 0 },
]
type Line = { id: string; size?: string; price: number }
export function App() {
  const [tab, setTab] = useState('boat'), [boat, setBoat] = useState<keyof typeof BOATS>('tern'), [angle, setAngle] = useState(0), [spot, setSpot] = useState<string | null>(null)
  const [parts, setParts] = useState<Part[] | 'error' | null>(null), tries = useRef(0), [again, setAgain] = useState(0), [size, setSize] = useState('10 m')
  const [cart, setCart] = useState<Line[]>([]), [open, setOpen] = useState(false), [code, setCode] = useState(false), [card, setCard] = useState<GlassCardValue | null>(null), adds = useRef(0), pays = useRef(0), codes = useRef(0)
  const [tide, setTide] = useState<number | null>(null), [slip, setSlip] = useState<{ at: string; status: 'valid' | 'cancelled' } | null>(null), [ask, setAsk] = useState(false), [dark, setDark] = useState(false), [paid, setPaid] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { const t = setTimeout(() => setTide(1.2), 1500); return () => clearTimeout(t) }, [])
  useEffect(() => { if (tab !== 'parts' || Array.isArray(parts)) return; setParts(null); const t = setTimeout(() => setParts(tries.current++ < 1 ? 'error' : PARTS), 600); return () => clearTimeout(t) }, [tab, again])
  const sum = cart.reduce((a, l) => a + l.price, 0), total = code ? sum * 0.8 : sum, b = BOATS[boat]
  const euro = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(n)
  const ropes: Record<string, number> = { '10 m': 24, '20 m': 44, '40 m': 80 }
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#101113] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#">Tern and Sons</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction><GlassNavbarAction variant="solid" onClick={() => setOpen(true)}>Cart {cart.length}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-4 pt-4 pb-16">
      <GlassTabs aria-label="Parts of the yard" value={tab} onValueChange={setTab} options={[{ value: 'boat', label: 'Boats' }, { value: 'parts', label: 'Spares' }, { value: 'slip', label: 'Slip' }]} />
      {tab === 'boat' && <div className="grid gap-5 md:grid-cols-2">
        <GlassPanel className="flex flex-col gap-3 p-4"><div className="flex items-center justify-between"><h2 className="text-[17px] leading-6 font-semibold">{b.name}</h2><GlassTabs aria-label="Boat" size="sm" value={boat} onValueChange={(v) => setBoat(v as 'tern')} options={[{ value: 'tern', label: 'Tern' }, { value: 'gull', label: 'Gull' }]} /></div>
          <GlassViewer360 alt={`The ${b.name}`} images={round(b.hull)} ratio={4 / 3} value={angle} onValueChange={setAngle} onValueCommit={(v) => say('angle', v)} />
          <div className="flex justify-center gap-2">{[['Bow', 0], ['Side', 90], ['Stern', 180]].map(([n, a]) => <GlassSoftButton key={n} aria-pressed={angle === a} onClick={() => setAngle(a as number)}>{n}</GlassSoftButton>)}</div></GlassPanel>
        <div className="flex flex-col gap-3"><GlassHotspots aria-label="Parts of the boat"><img src={plan} width={1200} height={800} alt="A small sailing boat" className="h-auto w-full rounded-3xl" />
          {PARTS.map((p, i) => <GlassHotspot key={p.id} x={p.x} y={p.y} label={p.title} mark={i + 1} open={spot === p.id} onOpenChange={(o) => { say('spot', p.id, o); setSpot((s) => (o ? p.id : s === p.id ? null : s)) }}><GlassPopoverTitle>{p.title}</GlassPopoverTitle><GlassPopoverDescription>{p.text}</GlassPopoverDescription><GlassButton size="sm" onClick={() => { setSpot(null); setTab('parts') }}>To the spares</GlassButton><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>)}</GlassHotspots>
          <GlassItemGroup>{PARTS.map((p, i) => <GlassItem key={p.id} title={`${i + 1}. ${p.title}`} meta={p.price == null ? 'Soon' : euro(p.price)} onClick={() => setSpot(p.id)} />)}</GlassItemGroup></div>
      </div>}
      {tab === 'parts' && (parts === 'error' ? <GlassPanel className="p-6"><GlassEmptyState title="The shelf is not answering" description="Try once more."><GlassButton onClick={() => setAgain((n) => n + 1)}>Try again</GlassButton></GlassEmptyState></GlassPanel> : !parts ? <p role="status">Looking on the shelf</p> : <>
        <GlassCoupon offer="20% off" title="Spring in the yard" description="On all spares" code="SPRING20" expires="2099-04-30" applied={code} onAppliedChange={(v) => { say('coupon', v); setCode(v) }} onApply={async (c) => { say('apply', c); await wait(600); return codes.current++ > 0 }} />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{parts.map((p) => { const price = p.sizes ? ropes[size] : p.price, taken = cart.filter((l) => l.id === p.id).length; return <GlassProductCard key={p.id} title={p.title} description={p.sizes ? size : p.text} media={<GlassImage src={thing(p.c)} alt="" />} currency="EUR" price={price} originalPrice={p.was} rating={p.rating} ratingCount={p.count} badge={p.was ? 'Spring' : undefined} soldOut={p.left - taken <= 0} href={`#${p.id}`}
          onAdd={async () => { await wait(500); if (p.id === 'paint' && adds.current++ < 1) throw new Error('no'); setCart((c) => [...c, { id: p.id, size: p.sizes ? size : undefined, price: price! }]) }}>{p.sizes && <GlassChipGroup aria-label="Length">{p.sizes.map((s) => <GlassChip key={s} pressed={s === size} onPressedChange={() => setSize(s)}>{s}</GlassChip>)}</GlassChipGroup>}</GlassProductCard> })}</div></>)}
      {tab === 'slip' && <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
        <GlassPanel className="flex flex-wrap items-center justify-around gap-5 p-5"><GlassGauge label="Tide now" value={tide} min={-1} max={3} target={b.draft} targetLabel={`What ${b.name} needs`} format={(v) => `${v.toFixed(1)} m`} showRange zones={[{ from: -1, label: 'Too low', tone: 'red' }, { from: 0.9, label: 'For Tern', tone: 'orange' }, { from: 1.6, label: 'For both', tone: 'green' }]} /><GlassAnalogClock size="md" variant="bare" label="High water" at={`2026-06-12T${boat === 'tern' ? '09:20' : '21:45'}Z`} timeZone="UTC" />
          <GlassButton onClick={() => setTide((t) => Math.round(((t ?? 0) + 0.7) * 10) / 10)}>Wait an hour</GlassButton></GlassPanel>
        {slip ? <GlassTicket title={`Launch of the ${b.name}`} description="Slip 2, by the crane" details={[{ label: 'Day', value: '12 Jun' }, { label: 'Water', value: slip.at }, { label: 'Skipper', value: 'Anna-Liisa Kokkonen' }]} code="https://tern.example/s/881" number="SL-0881" status={slip.status}>{slip.status === 'valid' ? <GlassSoftButton onClick={() => setAsk(true)}>Cancel it</GlassSoftButton> : <GlassSoftButton onClick={() => setSlip(null)}>Book again</GlassSoftButton>}</GlassTicket> : <GlassPanel className="flex flex-col items-start gap-3 p-5"><p>{tide == null ? 'Asking the harbour' : tide >= b.draft ? `There is water for ${b.name}.` : `Not enough water for ${b.name} yet.`}</p><GlassConfetti active={!!tide && tide >= b.draft}><GlassButton disabled={tide == null || tide < b.draft} onClick={() => { setSlip({ at: boat === 'tern' ? '09:20' : '21:45', status: 'valid' }); toast('The slip is yours') }}>Book the slip</GlassButton></GlassConfetti></GlassPanel>}
      </div>}
    </main>
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Cancel the launch?</GlassDialogTitle><GlassDialogDescription>Somebody else gets the slip.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setSlip((s) => s && { ...s, status: 'cancelled' }); toast('Cancelled') }}>Cancel it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet open={open} onOpenChange={(o) => { setOpen(o); if (o) setPaid(false) }}><GlassSheetContent><GlassSheetTitle>{paid ? 'Thank you' : 'Your cart'}</GlassSheetTitle><GlassSheetBody>
      {paid ? <GlassTicket title="Ready at the yard" description="Bring this to the desk" number="YD-77" details={[{ label: 'From', value: 'Monday' }]} /> : cart.length === 0 ? <GlassEmptyState size="sm" title="Nothing yet" /> : <div className="flex flex-col gap-4">
        <GlassItemGroup>{cart.map((l, i) => <GlassItem key={i} title={PARTS.find((p) => p.id === l.id)!.title} description={l.size} meta={euro(l.price)} actions={<GlassSoftButton size="sm" onClick={() => setCart((c) => c.filter((_, j) => j !== i))}>Take out</GlassSoftButton>} />)}</GlassItemGroup>
        {code && <GlassCoupon offer="20% off" title="Spring in the yard" code="SPRING20" applied />}{code && <GlassSoftButton onClick={() => setCode(false)}>Without the coupon</GlassSoftButton>}
        <GlassForm onSubmit={async (v: Record<string, unknown>) => { say('sent', v, card); await wait(600); if (pays.current++ < 1) return { card: 'The bank says no. Try another card.' }; setPaid(true); setCart([]); setCode(false); setCard(null) }}>
          <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is it for?</GlassFieldError></GlassField>
          <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required value={card} onValueChange={(v, d) => { say('card', d.brand, d.complete); setCard(v) }} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError /></GlassField>
          <div className="flex items-center gap-3"><GlassFormMessage /><GlassSheetClose>Later</GlassSheetClose><GlassFormSubmit className="ms-auto">{`Pay ${euro(total)}`}</GlassFormSubmit></div></GlassForm></div>}
    </GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </div>
}
