import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import CallBasic from '@/docs/demos/glass-call-controls-basic'
import CallIn from '@/docs/demos/glass-call-controls-incoming'
import Files from '@/docs/demos/glass-download-button-files'
import ReceiptDialog from '@/docs/demos/glass-receipt-dialog'
import SetKeys from '@/docs/demos/glass-shortcut-recorder-settings'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const Gauge = () => { const [v, s] = useState(20); return <div className="grid gap-4"><div className="flex flex-wrap gap-4"><GlassGauge label="Load" value={v} showRange zones={[{ from: 0, label: 'Normal', tone: 'green' }, { from: 60, label: 'Busy', tone: 'orange' }, { from: 85, label: 'Hot', tone: 'red' }]} /><GlassGauge size="lg" label="Oven" min={50} max={250} value={v * 2.5} target={200} format={(x) => `${Math.round(x)}°`} showRange /></div><GlassSoftButton onClick={() => s((x) => (x + 35) % 100)}>More</GlassSoftButton></div> }
const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`), wk = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const Heat = () => { const [d, s] = useState<string | null>(null); return <div className="grid gap-6"><GlassHeatmap aria-label="Visitors" rows={wk} columns={hours} data={wk.map((_, r) => hours.map((_, c) => (r * 7 + c * 5) % 23))} onActiveChange={(c) => log('cell', c && `${c.row},${c.column}`)} /><GlassHeatmapDays aria-label="Runs" from="2026-01-01" to="2026-12-31" missing={0} data={Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), value: i % 9 }))} onActiveChange={(x) => { log('day', x); if (x) s(x) }} /><output data-day="">{d}</output></div> }
const Ticket = () => <GlassTicket title="Night of the Tides" description="Harbour Hall, main floor" details={[{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]} code="https://harbourhall.example/t/48213" number="NT-48213" />
const Watch = () => { const [l, s] = useState<number[]>([]); return <><GlassStopwatch aria-label="Run" className="mx-auto" onLapsChange={(x) => { log('laps', x.length); s(x) }} onRunningChange={(r) => log('run', r)} onReset={() => log('reset')} /><output data-laps="">{l.length}</output></> }
const Keys = () => <div className="grid gap-4"><GlassField name="search"><GlassFieldLabel>Open search</GlassFieldLabel><GlassShortcutRecorder defaultValue="mod+k" onValueChange={(k) => log('keys', k)} onRecordingChange={(r) => log('rec', r)} /></GlassField><SetKeys /></div>
let tries = 0
const Pricing = () => <GlassPricingTable periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]} currentPlan="solo" onPeriodChange={(p) => log('period', p)}
  plans={[{ value: 'solo', title: 'Solo', price: { month: 10, year: 8 }, features: ['1 seat', '5 projects'] }, { value: 'team', title: 'Team', price: { month: 20, year: 16 }, originalPrice: { year: 20 }, highlighted: true, badge: 'Most taken', features: ['10 seats'] }, { value: 'studio', title: 'Studio', price: null, priceLabel: "Let's talk", href: '#contact', actionLabel: 'Write us' }]}
  compare={[{ label: 'Seats', values: { solo: 1, team: 10, studio: 'No limit' } }, { label: 'Guests who only read', values: { solo: false, team: true, studio: true } }]} onChoose={async (plan, period) => { log('choose', plan, period); await wait(1000); if (tries++ % 2 === 0) return false }} />
const Clock = () => <div className="grid gap-4"><GlassFlipClock seconds aria-label="Local time" className="w-full max-w-md" /><GlassFlipClock at={new Date(Date.UTC(2026, 5, 1, 9, 5))} timeZone="UTC" label="Doors" /></div>
const Receipt = () => <GlassReceipt title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }, { label: 'Date', value: '28 Dec 2026, 14:05' }]} items={[{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }]} adjustments={[{ label: 'Delivery', amount: 'Free' }]} payments={[{ label: 'Visa ending 4242', amount: 137.5 }]} code="https://northandpine.example/r/20417">Thank you.</GlassReceipt>
let c = 0
const Coupon = () => <div className="grid gap-4"><GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={async (x) => { log('apply', x); await wait(900); return c++ > 0 }} onAppliedChange={(a) => log('applied', a)} /><GlassCoupon offer="$5 off" title="Autumn days" code="LEAVES5" expires="2026-11-30" onApply={() => log('expired!')} /></div>
let n = 0
const fetchIt = async ({ signal, progress }: GlassDownload) => { log('start'); for (let i = 0; i <= 20; i++) { signal.throwIfAborted(); progress(i / 20); await wait(100) } if (n++ % 2 === 0) throw new Error('lost'); return new Blob(['x']) }
const Down = () => <div className="grid gap-4"><GlassDownloadButton filename="a.txt" onDownload={fetchIt} onDownloaded={() => log('done')} onDownloadError={() => log('error')} /><GlassDownloadButton label="Export" pendingLabel="Preparing" resetAfter={1500} filename="b.csv" onDownload={() => wait(1500) as any} onDownloaded={() => log('done')} /><Files /></div>
const Funnel = () => <GlassFunnelChart aria-label="Booking" data={[{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 }, { label: 'Chose a room', value: 2960 }, { label: 'Paid', value: 1240 }]} onActiveChange={(i) => log('step', i)} />
const Call = () => <div className="grid gap-6"><CallBasic /><CallIn /><GlassCallControls size="md"><GlassCallControl label="Notes" icon={<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z" /></svg>} onPressedChange={(p) => log('notes', p)} /><GlassCallAction onAction={async () => { log('leave'); await wait(800) }} /></GlassCallControls></div>
const Spot = () => <GlassSpotlightGroup className="grid grid-cols-1 gap-3">{['Everywhere', 'Locked', 'Kept', 'Published'].map((t) => <GlassSpotlightCard key={t} className="p-5"><h3 className="text-[17px] font-semibold">{t}</h3><p className="mt-1 text-sm">Your site stands in 34 cities, near whoever opens it.</p><GlassSoftButton className="mt-3" onClick={() => log('more', t)}>More</GlassSoftButton></GlassSpotlightCard>)}</GlassSpotlightGroup>
const items = ['Home', 'Find', 'Saved', 'You'].map((l) => ({ value: l, label: l, icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="7" /></svg> }))
const App = ({ children }: { children: ReactNode }) => <div className="flex h-dvh flex-col"><header className="sticky top-0 z-10 bg-white p-4 font-semibold dark:bg-black">Today</header><main data-scroll="" className="min-h-0 flex-1 overflow-y-auto p-4 pb-28"><div className="h-60">Above</div><div data-comp="">{children}</div><div className="h-[700px] pt-6">Below</div></main><div className="fixed inset-x-0 bottom-4 z-20 flex justify-center"><GlassTabBar items={items} aria-label="App" /></div></div>
const Win = ({ children }: { children: ReactNode }) => <div><header className="sticky top-0 z-10 bg-white p-4 font-semibold dark:bg-black">Today</header><main className="p-4 pb-28"><div className="h-60">Above</div><div data-comp="">{children}</div><div className="h-[700px] pt-6">Below</div></main></div>
const Sh = ({ children }: { children: ReactNode }) => <div className="p-4"><GlassSheet onOpenChange={(o) => log('open', o)}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><div data-comp="">{children}</div></GlassSheetBody></GlassSheetContent></GlassSheet></div>
const Di = ({ children }: { children: ReactNode }) => <div className="p-4"><GlassDialog onOpenChange={(o) => log('open', o)}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div data-comp="" className="-mx-1 max-h-[60dvh] overflow-y-auto px-1">{children}</div></GlassDialogContent></GlassDialog></div>
const Po = ({ children }: { children: ReactNode }) => <div className="p-4"><GlassPopover onOpenChange={(o) => log('open', o)}><GlassPopoverTrigger asChild><GlassButton>Open</GlassButton></GlassPopoverTrigger><GlassPopoverContent className="w-80"><div data-comp="" className="max-h-[60dvh] overflow-y-auto">{children}</div></GlassPopoverContent></GlassPopover></div>
export const DocReceipt = () => <div className="p-4"><ReceiptDialog /></div>
export const AppGauge = () => <App><Gauge /></App>
export const WinGauge = () => <Win><Gauge /></Win>
export const ShGauge = () => <Sh><Gauge /></Sh>
export const DiGauge = () => <Di><Gauge /></Di>
export const PoGauge = () => <Po><Gauge /></Po>
export const AppHeat = () => <App><Heat /></App>
export const WinHeat = () => <Win><Heat /></Win>
export const ShHeat = () => <Sh><Heat /></Sh>
export const DiHeat = () => <Di><Heat /></Di>
export const PoHeat = () => <Po><Heat /></Po>
export const AppTicket = () => <App><Ticket /></App>
export const WinTicket = () => <Win><Ticket /></Win>
export const ShTicket = () => <Sh><Ticket /></Sh>
export const DiTicket = () => <Di><Ticket /></Di>
export const PoTicket = () => <Po><Ticket /></Po>
export const AppWatch = () => <App><Watch /></App>
export const WinWatch = () => <Win><Watch /></Win>
export const ShWatch = () => <Sh><Watch /></Sh>
export const DiWatch = () => <Di><Watch /></Di>
export const PoWatch = () => <Po><Watch /></Po>
export const AppKeys = () => <App><Keys /></App>
export const WinKeys = () => <Win><Keys /></Win>
export const ShKeys = () => <Sh><Keys /></Sh>
export const DiKeys = () => <Di><Keys /></Di>
export const PoKeys = () => <Po><Keys /></Po>
export const AppPricing = () => <App><Pricing /></App>
export const WinPricing = () => <Win><Pricing /></Win>
export const ShPricing = () => <Sh><Pricing /></Sh>
export const DiPricing = () => <Di><Pricing /></Di>
export const PoPricing = () => <Po><Pricing /></Po>
export const AppClock = () => <App><Clock /></App>
export const WinClock = () => <Win><Clock /></Win>
export const ShClock = () => <Sh><Clock /></Sh>
export const DiClock = () => <Di><Clock /></Di>
export const PoClock = () => <Po><Clock /></Po>
export const AppReceipt = () => <App><Receipt /></App>
export const WinReceipt = () => <Win><Receipt /></Win>
export const ShReceipt = () => <Sh><Receipt /></Sh>
export const DiReceipt = () => <Di><Receipt /></Di>
export const PoReceipt = () => <Po><Receipt /></Po>
export const AppCoupon = () => <App><Coupon /></App>
export const WinCoupon = () => <Win><Coupon /></Win>
export const ShCoupon = () => <Sh><Coupon /></Sh>
export const DiCoupon = () => <Di><Coupon /></Di>
export const PoCoupon = () => <Po><Coupon /></Po>
export const AppDown = () => <App><Down /></App>
export const WinDown = () => <Win><Down /></Win>
export const ShDown = () => <Sh><Down /></Sh>
export const DiDown = () => <Di><Down /></Di>
export const PoDown = () => <Po><Down /></Po>
export const AppFunnel = () => <App><Funnel /></App>
export const WinFunnel = () => <Win><Funnel /></Win>
export const ShFunnel = () => <Sh><Funnel /></Sh>
export const DiFunnel = () => <Di><Funnel /></Di>
export const PoFunnel = () => <Po><Funnel /></Po>
export const AppCall = () => <App><Call /></App>
export const WinCall = () => <Win><Call /></Win>
export const ShCall = () => <Sh><Call /></Sh>
export const DiCall = () => <Di><Call /></Di>
export const PoCall = () => <Po><Call /></Po>
export const AppSpot = () => <App><Spot /></App>
export const WinSpot = () => <Win><Spot /></Win>
export const ShSpot = () => <Sh><Spot /></Sh>
export const DiSpot = () => <Di><Spot /></Di>
export const PoSpot = () => <Po><Spot /></Po>
