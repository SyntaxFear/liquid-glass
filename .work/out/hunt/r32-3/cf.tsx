import { useState, type ReactNode } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassCarousel, GlassCarouselItem, GlassCarouselNext, GlassCarouselControls, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'

export const photo = (i: number, n = 24, hue = 210) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="hsl(${hue} 60% 85%)"/><ellipse cx="200" cy="300" rx="120" ry="26" fill="hsl(${hue} 30% 60%)"/><rect x="110" y="100" width="180" height="190" rx="20" fill="hsl(${hue} 60% 45%)"/><circle cx="${200 + Math.sin((i / n) * 6.283) * 90}" cy="190" r="${Math.cos((i / n) * 6.283) > 0 ? 24 : 6}" fill="gold"/><text x="200" y="390" font-size="40" text-anchor="middle">${i}</text></svg>`)}`
export const PHOTOS = Array.from({ length: 24 }, (_, i) => photo(i))
const S = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
export const Sun = <S d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3" />
export const Moon = <S d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10" />
const now = Date.now()
export const FEED = [
  { id: 'c', people: [{ name: 'Kwame Mensah' }], action: <>commented on <a href="#h">Harbour plan</a></>, time: now - 5e6, body: 'Could the ferry stop on the north side?', unread: true, tone: 'blue' as const, icon: Sun },
  ...['Ana Beridze', 'Priya Raman', 'Jonas Weber', 'Amara Osei'].map((name, i) => ({ id: 'l' + i, people: [{ name }], action: 'liked Harbour plan', group: 'like', time: now - 6e6 - i * 1e5, tone: 'red' as const, icon: Moon })),
  { id: 'd', people: [{ name: 'Yuki Ono' }], action: 'moved Boat list to Done', time: now - 9.6e7 },
]
export const DAYS = Array.from({ length: 24 }, (_, i) => { const o = 210 + Math.sin(i / 3) * 12, c = o + Math.cos(i * 1.7) * 6; return { day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: +o.toFixed(1), high: +(Math.max(o, c) + 3).toFixed(1), low: +(Math.min(o, c) - 3).toFixed(1), close: +c.toFixed(1) } })
export const HOUSES = Array.from({ length: 26 }, (_, i) => ({ name: `House ${i + 1}`, km: +(0.4 + ((i * 37) % 90) / 10).toFixed(1), price: 80 + ((i * 53) % 170), rooms: 1 + (i % 6), place: ['Town', 'Coast', 'Hills'][i % 3] }))
export const RATE = [['Quiet', 8.4, 6.9], ['Kitchen', 7.1, 8.8], ['Neighbourhood', 9, 6], ['Bed', 6, 8], ['Light', 8, 7], ['Host', 9.2, 9]].map(([of, lisbon, porto]) => ({ of, lisbon, porto })) as { of: string; lisbon: number; porto: number }[]
export const STEPS = [{ label: 'Visited', value: 12840 }, { label: 'Searched', value: 7310 }, { label: 'Chose dates', value: 3180 }, { label: 'Paid', value: 912 }]
const JSON_TEXT = '{\n  "radius": 12,\n  "blur": 24,\n  "colours": ["#0a84ff", "#30d158"],\n  "name": "Harbour"\n}'

export const PARTS: Record<string, () => ReactNode> = {
  'flip-card': () => <GlassFlipCard aria-label="Porto" className="h-56 w-full max-w-72 p-5" front={<h3 className="pe-8" data-face="">Porto</h3>} back={<p className="pe-8">Three nights, two trains, one long lunch.</p>} />,
  'activity-feed': () => <GlassActivityFeed aria-label="Activity" items={FEED} hold />,
  'viewer-360': () => <GlassViewer360 alt="A box" images={PHOTOS} autoPlay />,
  'code-editor': () => <GlassCodeEditor aria-label="Theme" lang="json" defaultValue={JSON_TEXT} problems={[{ line: 3, message: 'Too large: 20 is the most.' }]} />,
  'control-center': () => (
    <GlassControlCenter aria-label="Controls" variant="bare">
      <GlassControlGroup label="Connections"><GlassControlToggle label="Wi-Fi" icon={Sun} defaultPressed /><GlassControlToggle label="Bluetooth" icon={Moon} /><GlassControlToggle label="Hotspot" icon={Sun} /><GlassControlToggle label="Plane" icon={Moon} /></GlassControlGroup>
      <GlassControlSlider label="Brightness" icon={Sun} defaultValue={60} /><GlassControlSlider label="Sound" icon={Moon} defaultValue={30} tone="green" />
      <GlassControlToggle columns={2} label="Do not disturb" description="Until 6 pm" icon={Moon} defaultPressed tone="orange" /><GlassControlButton columns={2} label="Bluetooth speaker" description="Off" icon={Sun} />
      <GlassControlSlider label="Heating" orientation="horizontal" icon={Sun} defaultValue={40} /><GlassControlTile label="Playing">Now playing</GlassControlTile>
    </GlassControlCenter>
  ),
  confetti: () => <GlassConfetti active onEnd={() => void ((window as any).ended = ((window as any).ended ?? 0) + 1)}><GlassButton>Goal reached</GlassButton></GlassConfetti>,
  'candlestick-chart': () => <GlassCandlestickChart aria-label="Coffee" data={DAYS} x="day" format={{ style: 'currency', currency: 'USD' }} />,
  'scatter-plot': () => <GlassScatterPlot aria-label="Houses" data={HOUSES} x="km" xLabel="Distance" y="price" yLabel="Price" label="name" group="place" size="rooms" />,
  'font-picker': () => <GlassFontPicker aria-label="Font" defaultValue="Georgia" className="w-full" />,
  'page-header': () => <><GlassPageHeader title="Svaneti" description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack href="#trips">Trips</GlassPageHeaderBack>} actions={<GlassButton size="md">Book</GlassButton>} /><p style={{ height: 500 }}>Words under it</p></>,
  'card-input': () => <GlassCardInput aria-label="Card" defaultValue={{ number: '4242424242424242', expiry: '12/30', cvc: '123' }} className="w-full" />,
  gauge: () => <GlassGauge size="lg" label="Processor" value={72} showRange target={80} zones={[{ from: 0, label: 'Normal' }, { from: 60, label: 'Warm', tone: 'orange' }, { from: 85, label: 'Hot', tone: 'red' }]} />,
  'radar-chart': () => <GlassRadarChart aria-label="Rated" data={RATE} x="of" series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} max={10} />,
  'funnel-chart': () => <GlassFunnelChart aria-label="Bookings" data={STEPS} />,
  'theme-switcher': () => <GlassThemeSwitcher showLabel storageKey={null} target="#nothing" />,
}
const NAMES = Object.keys(PARTS)
/** Buttons that open the holder with a part in it, by the same state. */
const Pick = ({ hold }: { hold: (part: ReactNode, name: string | null, set: (n: string | null) => void) => ReactNode }) => {
  const [name, set] = useState<string | null>(null)
  const [last, setLast] = useState('gauge')
  ;(window as any).pick = (n: string | null) => { if (n) setLast(n); set(n) }
  const Part = PARTS[name ?? last]
  return <main className="p-4"><p>Page</p>{hold(<div data-part={name ?? last} key={last} className="min-w-0"><Part /></div>, name, set)}</main>
}
const sheet = (side: any) => () => <Pick hold={(part, name, set) => <GlassSheet side={side} open={name !== null} onOpenChange={(o) => !o && set(null)}><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody>{part}</GlassSheetBody></GlassSheetContent></GlassSheet>} />
export const SheetBottom = sheet('bottom'), SheetLeft = sheet('left'), SheetRight = sheet('right'), SheetTop = sheet('top')
export const Dialog = () => <Pick hold={(part, name, set) => <GlassDialog open={name !== null} onOpenChange={(o) => !o && set(null)}><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle>{part}</GlassDialogContent></GlassDialog>} />
export const Popover = () => <Pick hold={(part, name, set) => <GlassPopover open={name !== null} onOpenChange={(o) => !o && set(null)}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-80">{part}</GlassPopoverContent></GlassPopover>} />
export const TabPanel = () => <Pick hold={(part, name) => <><GlassTabs aria-label="Views" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} value={name ? 'b' : 'a'} onValueChange={() => {}} /><div hidden={!!name}>First</div><div hidden={!name} className="mt-4 w-80">{part}</div></>} />
export const Fold = () => <Pick hold={(part, name) => <GlassCollapsible open={name !== null} className="w-80"><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent>{part}</GlassCollapsibleContent></GlassCollapsible>} />
export const Accord = () => <Pick hold={(part, name) => <GlassAccordion className="w-96" value={name ? ['a'] : []} onValueChange={() => {}}><GlassAccordionItem value="a"><GlassAccordionTrigger>Open</GlassAccordionTrigger><GlassAccordionContent><div className="w-80">{part}</div></GlassAccordionContent></GlassAccordionItem></GlassAccordion>} />
export const Slide = () => <Pick hold={(part) => <GlassCarousel aria-label="Slides" height="24rem" slideSize="20rem" className="w-96"><GlassCarouselSlides><GlassCarouselItem><div className="h-full bg-white p-4">First</div></GlassCarouselItem><GlassCarouselItem><div className="h-full bg-white p-4">Second</div></GlassCarouselItem><GlassCarouselItem><div className="h-full bg-white p-4">{part}</div></GlassCarouselItem></GlassCarouselSlides><GlassCarouselControls><GlassCarouselNext /></GlassCarouselControls></GlassCarousel>} />
export const Own = () => <Pick hold={(part, name) => name && <div data-own="" className="fixed right-4 bottom-4 z-10 h-72 w-80 overflow-y-auto rounded-3xl bg-white p-4 shadow-xl dark:bg-neutral-900"><p style={{ height: 40 }}>Panel</p>{part}<div style={{ height: 600 }} /></div>} />
export const Nav = () => <><GlassNavbar><GlassNavbarBrand>Kit</GlassNavbarBrand></GlassNavbar><Pick hold={(part, name) => name && <div className="max-w-md">{part}<div style={{ height: 1400 }} /></div>} /></>

// widths
const wide = (names: string[]) => () => <main className="flex flex-col gap-10 p-4">{[160, 240, 300].map((w) => <div key={w} className="flex flex-wrap items-start gap-8">{names.map((n) => { const P = PARTS[n]; return <GlassPanel key={n} data-w={n + ' ' + w} style={{ width: w }} className="shrink-0"><P /></GlassPanel> })}</div>)}</main>
export const W1 = wide(['flip-card', 'activity-feed', 'viewer-360', 'code-editor']), W2 = wide(['control-center', 'confetti', 'font-picker', 'card-input', 'gauge', 'theme-switcher']), W3 = wide(['candlestick-chart', 'scatter-plot', 'radar-chart', 'funnel-chart']), W4 = wide(['page-header'])
export const Big1 = () => <main className="flex flex-col gap-8 p-4">{['control-center', 'viewer-360', 'gauge', 'theme-switcher', 'font-picker', 'card-input'].map((n) => { const P = PARTS[n]; return <div key={n}><P /></div> })}</main>
export const Big2 = () => <main className="flex flex-col gap-8 p-4">{['candlestick-chart', 'scatter-plot', 'radar-chart', 'funnel-chart', 'activity-feed', 'code-editor'].map((n) => { const P = PARTS[n]; return <div key={n}><P /></div> })}</main>
void GlassSoftButton

const Row = ({ name, children }: { name: string; children: ReactNode }) => <div className="flex flex-col gap-2"><small className="opacity-60">{name}</small><div className="flex flex-wrap items-start gap-4">{children}</div></div>
const Sheet_ = ({ children }: { children: ReactNode }) => <main className="flex flex-col gap-5 p-4">{children}</main>
const TONES = ['blue', 'green', 'orange', 'red', 'purple', 'pink', 'teal', 'gold'] as any[]
const SZ = ['sm', 'md', 'lg'] as const
const CARD = { number: '4242424242424242', expiry: '12/30', cvc: '123' }
export const V1 = () => <Sheet_>
  <Row name="flip">{(['glass', 'bare'] as const).map((v) => [false, true].map((f) => <GlassFlipCard key={v + f} variant={v} defaultFlipped={f} aria-label="Porto" className={'h-32 w-44 ' + (v === 'glass' ? 'p-4' : '')} front={<div className={v === 'bare' ? 'size-full rounded-3xl bg-teal-500 p-4' : ''}>Porto</div>} back={<div className={v === 'bare' ? 'size-full rounded-3xl bg-rose-500 p-4' : ''}>Three nights</div>} />))}</Row>
  <Row name="feed">{SZ.map((s) => <div key={s} className="w-72"><GlassActivityFeed aria-label={s} size={s} groupByDay items={FEED} /></div>)}</Row>
  <Row name="viewer">{(['contain', 'cover'] as const).flatMap((fit) => [1, '16/9', 0.7].map((r) => <div key={fit + r} className="w-40"><GlassViewer360 alt={fit + r} images={PHOTOS} fit={fit} ratio={r} ring={fit === 'cover'} /></div>))}<div className="w-40"><GlassViewer360 alt="off" images={PHOTOS} disabled autoPlay /></div></Row>
</Sheet_>
export const V2 = () => <Sheet_>
  <Row name="editor">{SZ.map((s) => <div key={s} className="w-72"><GlassCodeEditor aria-label={s} size={s} title="theme.json" copy lang="json" lineNumbers={s !== 'lg'} wrap={s === 'sm'} defaultValue={JSON_TEXT} problems={[{ line: 3, message: 'Too large.' }]} /></div>)}</Row>
  <Row name="control">{(['panel', 'glass', 'bare'] as const).map((v) => <div key={v}><GlassControlCenter aria-label={v} variant={v}><GlassControlToggle label="A" icon={Sun} defaultPressed tone="green" /><GlassControlToggle columns={2} label="Wi-Fi" description="Home" icon={Sun} defaultPressed tone="orange" /><GlassControlButton label="B" icon={Moon} /><GlassControlToggle columns={2} rows={2} label="Music" description="On" icon={Sun} defaultPressed tone="red" /><GlassControlSlider label="Heat" icon={Sun} defaultValue={40} /><GlassControlSlider columns={2} rows={2} label="Big" icon={Sun} defaultValue={40} tone="green" /><GlassControlButton columns={2} asChild label="Link" description="Opens" icon={Sun}><a href="#x" /></GlassControlButton></GlassControlCenter></div>)}</Row>
</Sheet_>
export const V3 = () => <Sheet_>
  <Row name="font">{SZ.map((s) => <div key={s} className="w-60"><GlassFontPicker aria-label={s} size={s as any} defaultValue="Georgia" className="w-full" /></div>)}</Row>
  <Row name="card">{SZ.map((s) => <GlassCardInput key={s} aria-label={s} size={s} defaultValue={CARD} />)}{SZ.map((s) => <div key={s} className="w-64"><GlassCardInput aria-label={'n' + s} size={s} defaultValue={CARD} className="w-full" /></div>)}</Row>
  <Row name="gauge">{SZ.map((s) => <GlassGauge key={s} size={s} label={s} value={62} showRange />)}{SZ.map((s) => <GlassGauge key={s} size={s} label={s} value={62} tube target={80} zones={[{ from: 0, label: 'Ok' }, { from: 60, label: 'Warm', tone: 'orange' }]} />)}{SZ.map((s) => <GlassGauge key={s} size={s} label={s} value={null} />)}</Row>
  <Row name="theme">{(['glass', 'plain'] as const).flatMap((v) => SZ.flatMap((s) => [false, true].map((c) => <GlassThemeSwitcher key={v + s + c} variant={v} size={s} compact={c} storageKey={null} target="#nothing" />)))}</Row>
  <Row name="theme words">{SZ.map((s) => <GlassThemeSwitcher key={s} size={s} showLabel storageKey={null} target="#nothing" />)}</Row>
</Sheet_>
export const V4 = () => <Sheet_>
  {[1, 2, 3, 4].map((l) => <GlassPageHeader key={l} sticky={false} level={l as any} title={'Level ' + l} description="Words." back={<GlassPageHeaderBack href="#t">Trips</GlassPageHeaderBack>} actions={<GlassButton size="md">Book</GlassButton>} />)}
  <Row name="funnel">{TONES.map((t) => <div key={t} className="w-56"><GlassFunnelChart aria-label={t} tone={t} height={140} data={STEPS} /></div>)}<div className="w-56"><GlassFunnelChart aria-label="shares" shares={false} height={140} data={STEPS} /></div></Row>
</Sheet_>
export const V5 = () => <Sheet_>
  <Row name="candles"><div className="w-80"><GlassCandlestickChart aria-label="c" data={DAYS} x="day" upTone="blue" downTone="orange" height={180} /></div><div className="w-80"><GlassCandlestickChart aria-label="e" data={[]} x="day" height={180} /></div></Row>
  <Row name="scatter">{[true, false].map((l) => <div key={String(l)} className="w-80"><GlassScatterPlot aria-label="h" data={HOUSES} x="km" y="price" group="place" legend={l} size={l ? 'rooms' : undefined} height={180} groups={[{ key: 'Town', tone: 'purple' }, { key: 'Coast', tone: 'pink' }, { key: 'Hills', color: '#0aa' }]} /></div>)}<div className="w-80"><GlassScatterPlot aria-label="e" data={[]} x="km" y="price" height={180} /></div></Row>
  <Row name="radar">{TONES.slice(0, 3).map((t) => <div key={t} className="w-64"><GlassRadarChart aria-label={t} height={220} data={RATE} x="of" series={[{ key: 'lisbon', tone: t }]} /></div>)}</Row>
</Sheet_>
export const N = () => <Sheet_>{[160, 240].map((w) => <div key={w} className="flex flex-wrap items-start gap-5">{(['sm', 'lg'] as const).flatMap((s) => [
  <GlassActivityFeed size={s} aria-label="f" items={FEED.slice(0, 3)} />, <GlassCodeEditor size={s} aria-label="c" title="theme.json" copy defaultValue={JSON_TEXT} />, <GlassFontPicker size={s as any} aria-label="p" defaultValue="Georgia" className="w-full" />,
  <GlassCardInput size={s} aria-label="k" defaultValue={CARD} className="w-full" />, <GlassGauge size={s} label="Processor" value={62} showRange />, <GlassThemeSwitcher size={s} showLabel storageKey={null} target="#nothing" />].map((x, i) => <div key={s + i} style={{ width: w }} className="shrink-0">{x}</div>))}</div>)}</Sheet_>
export const Conf = () => <Sheet_>{PARTS.confetti()}<GlassFlipCard aria-label="P" className="h-40 w-56 p-5" front="Front" back="Back" /><div className="w-96">{PARTS['viewer-360']()}</div></Sheet_>
