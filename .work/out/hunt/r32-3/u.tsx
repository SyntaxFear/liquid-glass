import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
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

const CARD = { number: '4242424242424242', expiry: '12/30', cvc: '123' }
const C2 = { number: '5555555555554444', expiry: '11/31', cvc: '999' }
const log = (k: string) => (v: any) => void (((window as any).log ??= []).push([k, v]))
/** Everything keeps itself, in a form. */
export const Free = () => <main className="p-4"><form className="flex max-w-md flex-col gap-4" onSubmit={(e) => { e.preventDefault(); (window as any).sent = [...new FormData(e.currentTarget)] }}>
  <GlassFlipCard aria-label="flip" defaultFlipped toggleLabel="Turn" onFlippedChange={log('flip')} className="h-24 w-56 p-4" front="Front" back="Back" />
  <GlassControlCenter aria-label="cc"><GlassControlToggle label="Wi" icon={Sun} defaultPressed onPressedChange={log('press')} /><GlassControlSlider label="Heat" name="heat" icon={Sun} defaultValue={40} onValueChange={log('heat')} orientation="horizontal" /></GlassControlCenter>
  <GlassFontPicker aria-label="Font" name="font" defaultValue="Georgia" onValueChange={log('font')} />
  <GlassCardInput aria-label="Card" name="card" defaultValue={CARD} onValueChange={log('card')} />
  <GlassCodeEditor aria-label="Code" name="code" defaultValue="one" onValueChange={log('code')} />
  <div className="w-40"><GlassViewer360 alt="A box" images={PHOTOS} defaultValue={5} onValueChange={log('view')} /></div>
  <button type="reset">Reset</button><button type="submit">Send</button>
</form></main>
/** Names that the list has not. */
export const Fonts = () => <main className="flex w-72 flex-col gap-4 p-4"><GlassFontPicker aria-label="Gone" value="Nowhere Sans" onValueChange={() => {}} /><GlassFontPicker aria-label="Odd" fonts={['Inter', 'Lora']} suggested={['Lora', 'Missing']} defaultValue="Inter" /><GlassFontPicker aria-label="None" fonts={[]} /></main>
/** The part that is themed goes and comes back; the switch stays. */
export const Theme = () => {
  const [on, set] = useState(true)
  return <main className="p-4"><GlassThemeSwitcher aria-label="t" target="#bay" storageKey={null} showLabel /><button onClick={() => set(!on)}>Show</button>{on && <section id="bay" className="bg-white p-6 dark:bg-black dark:text-white">Bay</section>}</main>
}
export const Few = () => {
  const [all, set] = useState(false)
  return <main className="w-80 p-4"><button onClick={() => set(!all)}>All</button><GlassActivityFeed aria-label="f" hold items={all ? FEED : FEED.filter((x) => x.id === 'd')} /></main>
}
export const NoOne = () => <main className="w-80 p-4"><GlassActivityFeed aria-label="f" items={[{ id: 'a', people: [], action: 'Backup finished', time: now }]} /></main>
const head = <><GlassPageHeader title="Svaneti" description="Six days." back={<GlassPageHeaderBack href="#t">Trips</GlassPageHeaderBack>} actions={<GlassButton size="md">Book</GlassButton>} /><p data-long="" style={{ height: 1500 }}>Words</p></>
export const HeadSheet = () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody data-box="">{head}</GlassSheetBody></GlassSheetContent></GlassSheet>
export const HeadOwn = () => <main className="p-6"><div data-box="" className="h-96 overflow-y-auto p-4">{head}</div></main>
export const HeadArea = () => <main className="p-6"><GlassScrollArea data-area="" className="h-96">{head}</GlassScrollArea></main>
export const HeadPage = () => <main className="p-6">{head}</main>

void C2
