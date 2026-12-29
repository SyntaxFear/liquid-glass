// What round 22 found in the hundred, each as the developer wrote it who met it.
import { useEffect, useRef, useState } from 'react'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBrowserTabs, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap, type GlassMapHandle, type GlassMapTile } from '@/components/liquid-glass/glass-map'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const w = (typeof window === 'undefined' ? {} : window) as any
const later = (ms: number) => new Promise((done) => setTimeout(done, ms))
const picture = (c: string, wide = 300, high = 200) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${high}"><path fill="${c}" d="M0 0h${wide}v${high}H0z"/></svg>`)}`

export const Basic = () => <GlassGauge aria-label="Room" value={25.5} format={{ style: 'unit', unit: 'celsius' }} />
export const Gauges = () => (
  <div className="flex flex-wrap gap-3">
    {([['celsius', 25.5], ['fahrenheit', 98.6], ['mile-per-hour', 65]] as const).map(([unit, value]) => <GlassGauge key={unit} aria-label={unit} value={value} max={120} format={{ style: 'unit', unit }} />)}
    <GlassGauge aria-label="Share" value={99.5} />
  </div>
)
const LANGUAGES = ['en', 'de', 'pt-BR']
export const Languages = () => <div className="flex gap-3">{['header', 'footer'].map((id) => <GlassLanguageSwitcher key={id} id={id} languages={LANGUAGES} onValueChange={(next) => { document.documentElement.lang = next }} />)}</div>
export const Hold = () => {
  const [open, setOpen] = useState(false)
  return <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Delete project</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><GlassHoldButton variant="soft" duration={500} onConfirm={() => { w.done = (w.done ?? 0) + 1; setOpen(false) }}>Hold to delete</GlassHoldButton></GlassDialogContent></GlassDialog>
}
const pages = ['Trip to Lisbon', 'Map of the town', 'Budget', 'Hotels near the sea', 'Flights', 'Notes'].map((label) => ({ value: label, label }))
export const Tabs = () => {
  const [tabs, setTabs] = useState<GlassBrowserTab[]>(pages)
  const [tab, setTab] = useState<string | null>(pages[0].value)
  return <><GlassBrowserTabs aria-label="Pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { setTabs((all) => [...all, { value: 'new', label: 'Untitled' }]); setTab('new') }} /><button type="button" onClick={() => setTab('Budget')}>go budget</button></>
}
export const Pictures = () => (
  <div className="flex w-[720px] flex-col gap-6">
    <GlassMasonryGrid data-masonry="">{[200, 300, 150, 400].map((high) => <GlassImage key={high} alt="" src={picture('#0a84ff', 300, high)} />)}</GlassMasonryGrid>
    <GlassBentoGrid data-bento=""><GlassBentoTile title="Lisbon" media={<GlassImage alt="" src={picture('#30d158', 300, 700)} />}>By the sea</GlassBentoTile><GlassBentoTile title="Porto">Up north</GlassBentoTile></GlassBentoGrid>
    <GlassAspectRatio ratio={2}><GlassImage alt="" src={picture('#ff9f0a')} /></GlassAspectRatio>
  </div>
)
export const Cart = () => {
  const [items, setItems] = useState([{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }])
  return <GlassShoppingCart className="w-80" items={items} onQuantityChange={async (id, quantity) => { await later(400); if (!w.no) setItems((all) => all.map((one) => (one.id === id ? { ...one, quantity } : one))) }} />
}
export const Row = () => (
  <div className="flex flex-col gap-4">
    <GlassMarquee>{[1, 2, 3].map((n) => <GlassTestimonial key={n} data-m="" variant="plate" name={`Name ${n}`} rating={4}>Words {n}</GlassTestimonial>)}</GlassMarquee>
    <GlassMarquee>{[1, 2, 3].map((n) => <GlassProductCard key={n} data-m="" title={`Mug ${n}`} price={24} onAdd={() => {}} />)}</GlassMarquee>
    <GlassMarquee>{[1, 2, 3].map((n) => <GlassCoupon key={n} data-m="" title="Visits" offer="24" />)}</GlassMarquee>
    <GlassMarquee>{[1, 2, 3].map((n) => <GlassTestimonial key={n} data-m="" data-own="" className="w-56" variant="plate" name={`Name ${n}`}>Words {n}</GlassTestimonial>)}</GlassMarquee>
  </div>
)
export const SignIn = () => {
  const [error, setError] = useState<string>()
  return <GlassSignInButtons error={error} onSignIn={async () => { await later(200); setError('This account is locked.') }}><GlassSignInButton value="email">Continue with email</GlassSignInButton></GlassSignInButtons>
}
const streets = (_: GlassMapTile) => picture('#e9e4d8', 256, 256)
const satellite = (_: GlassMapTile) => picture('#224422', 256, 256)
const two = [{ id: 'a', label: 'Dentist', lat: 41.7, lng: 44.8, detail: 'First' }, { id: 'b', label: 'Lawyer', lat: 41.7, lng: 44.8, detail: 'Second' }]
export const Ground = () => { const [on, set] = useState(false); return <div className="w-96"><GlassMap aria-label="Town" tiles={on ? satellite : streets} places={two} /><button type="button" onClick={() => set(!on)}>Satellite</button></div> }
export const AtOnce = () => { const map = useRef<GlassMapHandle>(null); useEffect(() => { map.current?.goTo({ lat: 48.2, lng: 16.37, zoom: 12 }) }, []); return <div className="w-96"><GlassMap ref={map} aria-label="Town" tiles={streets} places={two} onValueCommit={(view) => (w.view = view)} /></div> }
export const Spots = () => <GlassHotspots aria-label="Boat" className="max-w-xl"><div className="aspect-video w-full bg-sky-700" /><GlassHotspot x={20} y={30} label="Sail"><GlassPopoverTitle>Sail</GlassPopoverTitle></GlassHotspot></GlassHotspots>
const rows = Array.from({ length: 3000 }, (_, i) => 'Row ' + i)
export const Fill = () => <div className="flex gap-4"><div className="flex h-[640px] w-80 flex-col"><GlassVirtualList aria-label="Rows" items={rows} className="min-h-0 flex-1">{(row: string) => <p>{row}</p>}</GlassVirtualList></div><div className="flex h-[640px] w-80 flex-col"><GlassJsonViewer aria-label="Data" data={rows} className="min-h-0 flex-1" /></div></div>
export const Fields = () => <div className="flex w-80 flex-col gap-3"><GlassSelect aria-label="A" placeholder="Choose" options={[{ value: 'a', label: 'A' }]} /><GlassCascader aria-label="B" placeholder="Choose" options={[{ value: 'a', label: 'A', children: [{ value: 'b', label: 'B' }] }]} /></div>
export const Fonts = () => <div className="grid gap-3">{['Liberation Sans', 'DejaVu Sans'].map((font) => <div key={font} style={{ fontFamily: font, ['--font-sans' as string]: font }}><GlassGradientPanel aria-label={font} defaultValue="linear-gradient(359deg, red, blue)" /></div>)}</div>
export const Board = () => <GlassLeaderboard aria-label="Points" items={[{ id: 'a', name: 'Ana', score: undefined as unknown as null }, { id: 'b', name: 'Ben', score: 4 }]} />
export const Tree = () => <GlassTreemap aria-label="Space" data={[{ label: 'Red', value: 4, color: '#ff0000' }, { label: 'Rest', value: 3 }]} />
export const Candles = () => <GlassCandlestickChart aria-label="Price" x="time" data={['2026-10-01T09:00:00Z', '2026-10-02T09:00:00Z', '2026-10-03T09:00:00Z'].map((time, i) => ({ time, open: 10 + i, high: 14 + i, low: 8 + i, close: 12 + i }))} />
export const Seats = () => { const [hall, set] = useState('A'); return <><GlassSeatPicker aria-label="Seats" defaultValue={['A2']} onValueChange={(value) => (w.seats = value)} rows={[{ label: hall, seats: [1, 2, 3].map((n) => `${hall}${n}`) }] satisfies { label: string; seats: string[] }[]} /><button type="button" onClick={() => set('B')}>Other hall</button></> }
export const Space = () => <GlassStorageMeter aria-label="Space" max={128e9} data={[{ label: 'תמונות', value: 41e9 }]} />
export const Bell = () => <GlassTooltip><GlassTooltipTrigger asChild><GlassNotificationBell id="bell" items={[]} /></GlassTooltipTrigger><GlassTooltipContent>News</GlassTooltipContent></GlassTooltip>
