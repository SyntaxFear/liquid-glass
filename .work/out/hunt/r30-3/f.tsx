// Every part of the list in every frame: f/<Frame>&part=<name>
import { useState, type ReactNode } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
export const say = (what: string, v?: unknown) => void w.log.push(v === undefined ? what : `${what} ${JSON.stringify(v)}`)
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="12" cy="12" r="7" /></svg>
export const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }, { label: 'Repairs', value: 95 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Eating out', value: 210 }, { label: 'Coffee', value: 64 }] },
  { label: 'Travel', children: [{ label: 'Trains', value: 180 }, { label: 'Bicycle', value: 45 }] },
]
export const steps = [{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 }, { label: 'Chose a room', value: 2960 }, { label: 'Paid', value: 1240 }]
export const cats = [{ id: 'necessary', label: 'Necessary', description: 'Your basket.', required: true }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }]
/** Silence. */
export const quiet = (seconds = 1) => { const n = 8000 * seconds, b = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => b.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
const files = typeof window === 'undefined' ? [] : [quiet(20), quiet(20), quiet(20), quiet(20)]
export const songs = ['Night Tram', 'Rain on Rustaveli', 'The Long Way Home', 'Salt'].map((title, i) => ({ id: `s${i}`, title, artist: 'Loma & Co', src: files[i] ?? '', duration: 20, peaks: Array.from({ length: 40 }, (_, k) => 0.3 + 0.6 * Math.abs(Math.sin(k + i))) }))
const seasons = ['Spring', 'Summer', 'Autumn'].map((label) => ({ value: label.toLowerCase(), label }))
const Season = () => <GlassSelect aria-label="Season" options={seasons} defaultValue="spring" onValueChange={(v: any) => say('season', v)} />
/** A dialog out of whatever it is put in, with a select in it. */
export const Ask = ({ children = 'Ask', soft }: { children?: ReactNode; soft?: boolean }) => (
  <GlassDialog>
    {soft ? <GlassDialogTrigger asChild><GlassSoftButton>{children}</GlassSoftButton></GlassDialogTrigger> : <GlassDialogTrigger>{children}</GlassDialogTrigger>}
    <GlassDialogContent><GlassDialogTitle>Really?</GlassDialogTitle><GlassDialogDescription>One more question.</GlassDialogDescription><Season /><GlassDialogClose>No</GlassDialogClose></GlassDialogContent>
  </GlassDialog>
)
const Rows = () => <GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('copy')}>Copy</GlassMenuItem><GlassMenuItem onSelect={() => say('move')}>Move</GlassMenuItem></GlassMenuContent></GlassMenu>

export const PARTS: Record<string, () => ReactNode> = {
  bento: () => (
    <GlassBentoGrid>
      <GlassBentoTile across={2} title={<h3>Tonight</h3>} description="Rooms taken"><div className="flex items-end gap-3"><GlassProgressCircle aria-label="Rooms" value={75} /><Season /></div></GlassBentoTile>
      <GlassBentoTile title={<h3>Rating</h3>}><Ask>Rate</Ask></GlassBentoTile>
      <GlassBentoTile title={<h3>Rows</h3>}><Rows /></GlassBentoTile>
      <GlassBentoTile across={2} title={<h3>Bookings</h3>}><GlassSparkline aria-label="Bookings" area data={[12, 14, 13, 17, 16, 20]} className="h-12 w-full" /></GlassBentoTile>
    </GlassBentoGrid>
  ),
  cookies: function C() { const { ask, choice } = useCookieConsent(); return <div><p>Answer: {JSON.stringify(choice)}</p><GlassButton onClick={ask}>Cookies</GlassButton><GlassCookieConsent categories={cats} policy={<Ask>Read more</Ask>} onConsent={(v) => say('consent', v)} /></div> },
  tilt: () => <GlassTiltCard className="flex h-56 w-full max-w-80 flex-col justify-between p-5"><GlassTiltLayer depth={40}><h3 className="text-xl font-semibold">Night at the opera</h3></GlassTiltLayer><div className="flex gap-2"><Season /><Ask soft>Seats</Ask></div></GlassTiltCard>,
  receipt: () => <GlassReceipt title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }, { label: 'Help', value: <Ask soft>Ask</Ask> }]} items={[{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', price: 89.5 }]} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa ending 4242', amount: 142 }]} code="https://northandpine.example/r/20417">Thank you.</GlassReceipt>,
  playlist: function P() { const [t, set] = useState(songs); const [ask, setAsk] = useState<string | null>(null); return <><GlassPlaylist tracks={t} className="w-full max-w-sm" onValueChange={(v) => say('song', v)} trackActions={(one) => [{ label: 'Remove', tone: 'red', onSelect: () => setAsk(one.id) }]} /><GlassDialog open={ask !== null} onOpenChange={(o: boolean) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Remove it?</GlassDialogTitle><GlassSoftButton size="xl" onClick={() => { set(t.filter((x) => x.id !== ask)); setAsk(null) }}>Yes</GlassSoftButton><GlassDialogClose>No</GlassDialogClose></GlassDialogContent></GlassDialog></> },
  funnel: () => <GlassFunnelChart aria-label="From a visit to a booking" data={steps} onActiveChange={(i) => say('step', i)} />,
  coupon: () => <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={() => new Promise((r) => setTimeout(r, 500))} onAppliedChange={(v) => say('applied', v)} />,
  xy: () => <GlassXYPad aria-label="Light" className="w-full max-w-72" x={{ name: 'x' }} y={{ name: 'y' }} onValueCommit={(v) => say('commit', v)} />,
  storage: function S() { const [v, set] = useState(true); return <div className="flex w-full flex-col gap-4"><GlassStorageMeter label="Phone" max={128} format={(n: number) => `${n} GB`} data={[{ label: 'Photos', value: 46 }, { label: 'Videos', value: 31 }, { label: 'Apps', value: 22 }].filter((x) => v || x.label !== 'Videos')} /><GlassButton onClick={() => set(!v)}>Videos</GlassButton></div> },
  treemap: () => <GlassTreemap aria-label="Spent" data={spent} valueLabel="Spent" onActiveChange={(i) => say('tile', i)} />,
  equalizer: () => <GlassEqualizer aria-label="Equalizer" className="w-full max-w-80" onValueCommit={(v) => say('commit', v)} />,
  top: () => <div className="relative h-80 w-full overflow-clip rounded-[20px]"><div data-own="" className="h-full overflow-y-auto p-4">{Array.from({ length: 40 }, (_, i) => <p key={i} className="py-2">Line {i + 1} of the log.</p>)}</div><GlassBackToTop className="absolute" after={100} showProgress onClick={() => say('up')} /></div>,
  island: function I() { const [on, set] = useState(['timer', 'song']); const all: GlassActivity[] = [{ id: 'timer', label: 'Pasta timer', leading: <Dot />, trailing: '8 min', content: <><GlassPopoverTitle>Pasta</GlassPopoverTitle><GlassPopoverDescription>Ready soon.</GlassPopoverDescription><div className="flex gap-2"><Ask soft>Ask</Ask><GlassSoftButton onClick={() => set(on.filter((x) => x !== 'timer'))}>Stop</GlassSoftButton></div><Season /></> }, { id: 'song', label: 'Now playing', leading: <Dot />, trailing: 'Side B', content: <><GlassPopoverTitle>Side B</GlassPopoverTitle><Rows /></> }]; return <GlassDynamicIsland activities={all.filter((x) => on.includes(x.id))} onExpandedChange={(v) => say('open', v)} /> },
  gradient: () => <GlassGradientPicker name="cover" className="w-full max-w-72" presets={['linear-gradient(90deg, #ff2d55, #6155f5)', 'linear-gradient(180deg, #ffcc00, #ff8d28, #ff383c)']} onValueCommit={(v) => say('commit', v)} />,
  gradpanel: () => <GlassGradientPanel aria-label="Sky" presets={['linear-gradient(90deg, #ff2d55, #6155f5)']} onValueCommit={(v) => say('commit', v)} />,
}
const Part = () => { const P = PARTS[new URLSearchParams(location.search).get('part')!]; return <div data-part=""><P /></div> }
const Lines = ({ n = 6 }) => <>{Array.from({ length: n }, (_, i) => <p key={i} className="py-1.5">Line {i + 1} of the page behind.</p>)}</>
const Bg = ({ children }: { children: ReactNode }) => <main className="relative isolate min-h-screen p-6"><span className="absolute top-10 left-10 -z-10 size-60 rounded-full bg-[#0a84ff]" /><span className="absolute top-60 left-96 -z-10 size-72 rounded-full bg-[#ff9f0a]" />{children}</main>
export const Page = () => <Bg><Part /><Lines /></Bg>
export const Popover = () => <Bg><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Edit</GlassPopoverTitle><Part /></GlassPopoverContent></GlassPopover><Lines /></Bg>
export const Dialog = () => <Bg><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><Part /><GlassInput aria-label="Name" /></GlassDialogContent></GlassDialog><Lines /></Bg>
export const Sheet = () => <Bg><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Part /><Lines n={4} /></GlassSheetBody></GlassSheetContent></GlassSheet><Lines /></Bg>
