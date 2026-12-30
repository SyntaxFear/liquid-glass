import { GlassBrowserTabs } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { useState } from 'react'
import { Rig, tell } from './rig'
export const houses = Array.from({ length: 24 }, (_, i) => ({ name: 'House ' + i, km: ((i * 37) % 50) / 5 + 0.4, price: 120 + ((i * 53) % 90) * 4, beds: 1 + (i % 6), place: ['Town', 'Sea', 'Hills'][i % 3] }))
export const Scatter = () => <Rig start={{ data: houses }} page={{ width: 620 }}>{(o) => <GlassScatterPlot aria-label="Houses" data={houses} x="km" y="price" xLabel="Distance" yLabel="Price" label="name" group="place" onActiveChange={tell('active')} {...o} />}</Rig>
export const Watch = () => <Rig page={{ width: 420, bg: 'linear-gradient(90deg,#f59e0b,#3b82f6)' }}>{(o) => <GlassStopwatch aria-label="Watch" defaultValue={83450} defaultLaps={[21000, 19500, 30000]} onLapsChange={tell('laps')} {...o} />}</Rig>

export const flat = [['Rent', 1450], ['Food', 620], ['Travel', 410], ['Sport', 180], ['Books', 90], ['Gifts', 60]].map(([label, value]) => ({ label, value })) as any[]
export const Tree = () => <Rig start={{ data: flat }} page={{ width: 560 }}>{(o) => <GlassTreemap aria-label="Costs" data={flat} height={260} onActiveChange={tell('active')} {...o} />}</Rig>
/** A tile that is pressed takes another colour. */
export const Pick = () => { const [c, set] = useState<string | null>(null); return <Rig page={{ width: 560 }}>{() => <><GlassTreemap aria-label="Costs" height={260} data={flat.map((d) => ({ ...d, tone: d.label === c ? 'orange' : undefined }))} />{['Rent', 'Food'].map((n) => <button key={n} onClick={() => set(n)}>{n}!</button>)}</>}</Rig> }
export const plan = [
  { value: 'a', label: 'Design', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Mia' },
  { value: 'b', label: 'Kitchen walls', start: '2026-10-12', end: '2026-10-16', progress: 40, after: 'a' },
  { value: 'c', label: 'Floor', start: '2026-10-19', end: '2026-10-23', after: 'b', tone: 'orange' },
  { value: 'd', label: 'Open', start: '2026-10-26', milestone: true, after: ['b', 'c'] },
] as any[]
export const Gantt = () => <Rig start={{ tasks: plan }} page={{ width: 700 }}>{(o) => <GlassGanttChart aria-label="Plan" tasks={plan} now="2026-10-14" onActiveChange={tell('active')} onTasksChange={(t: any) => { tell('tasks')(t.map((x: any) => x.start.slice(5) + (x.end ?? '').slice(4)).join()); if ((window as any).keep) (window as any).put({ tasks: t }) }} {...o} />}</Rig>
const G = 'linear-gradient(120deg,#f59e0b,#ec4899 40%,#3b82f6)'
export const Clock = () => <Rig start={{ at: '2026-10-16T09:59:58Z', timeZone: 'UTC' }} page={{ width: 640, bg: G }}>{(o) => <><GlassFlipClock aria-label="A" seconds label="Plain" {...o} /><GlassCard className="mt-4 p-5"><GlassFlipClock aria-label="B" label="On a card" {...o} /></GlassCard></>}</Rig>
const text = (i: number) => 'A note that is longer or shorter. '.repeat(1 + (i * 5) % 4)
export const Masonry = () => <Rig start={{ list: [0, 1, 2, 3, 4, 5, 6, 7, 8], g: {} }} page={{ width: 720, bg: G }}>{(o) => <GlassMasonryGrid columnWidth={200} {...o.g}>{o.list.map((i: number) => (i % 3 ? <GlassPanel key={i} className="p-4">{i + ' ' + text(i)}{o.more === i && text(3)}</GlassPanel> : <GlassCard key={i} className="p-4">{i + ' ' + text(i)}</GlassCard>))}</GlassMasonryGrid>}</Rig>
export const Bento = () => <Rig start={{ list: [[2, 2], [1, 1], [1, 1], [2, 1], [1, 2], [1, 1]], g: {} }} page={{ width: 760, bg: G }}>{(o) => <GlassBentoGrid rowHeight={110} {...o.g}>{o.list.map(([a, d]: number[], i: number) => <GlassBentoTile key={i} across={a as 1} down={d as 1} title={'Tile ' + i} description="What the title cannot say" media={i === 0 && o.media ? <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20'%3E%3Crect width='20' height='20' fill='teal'/%3E%3C/svg%3E" /> : undefined}>{i === 3 ? <GlassButton size="sm">Go</GlassButton> : undefined}</GlassBentoTile>)}</GlassBentoGrid>}</Rig>
export const AboveDark = () => <Above bg="linear-gradient(#0b1220 0 190px,#f4f1ea 190px)" />
export const Above = ({ bg = G }: { bg?: string }) => { const [on, set] = useState(false); return <Rig page={{ width: 720, bg }}>{() => <><button style={{ color: '#f59e0b' }} onClick={() => set(!on)}>More words</button>{on && <p style={{ height: 260 }}>Words that were folded</p>}<div className="mt-3 flex gap-3"><GlassCard className="w-60 p-5">A card</GlassCard><GlassPanel className="w-60 p-5">A panel</GlassPanel><GlassButton>Button</GlassButton><GlassCard surface="clear" className="w-32 p-5">Clear</GlassCard></div><div style={{ height: 260 }} /></>}</Rig> }
export const plans = [
  { value: 'solo', title: 'Solo', description: 'For one', price: { month: 0, year: 0 }, unit: 'for good', features: ['One project', { label: 'Support', included: false }] },
  { value: 'team', title: 'Team', description: 'For up to ten who work on the same thing', price: { month: 24, year: 19 }, originalPrice: { year: 24 }, badge: 'Most taken', highlighted: true, features: ['Ten projects', 'Support'] },
  { value: 'firm', title: 'Firm', price: null, priceLabel: 'Let us talk', features: ['All', 'And more'], featuresTitle: 'Everything in Team, and' },
] as any[]
export const Pricing = () => <Rig start={{ plans, periods: [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }], defaultPeriod: 'month' }} page={{ width: 860, bg: G }}>{(o) => <GlassPricingTable plans={plans} onChoose={tell('choose')} {...o} />}</Rig>
export const Stack = () => <Rig start={{ list: ['a', 'b', 'c', 'd', 'e'], g: {} }} page={{ width: 360, bg: G }}>{(o) => <GlassCardStack aria-label="Tips" onValueChange={(v: any) => { tell('v')(v); if ((window as any).keep) (window as any).put({ g: { ...(window as any).P.g, value: v } }) }} {...o.g}>{o.list.map((k: string) => <article key={k} className="h-36"><h3 className="font-semibold">Card {k}</h3><p>{'Words of it. '.repeat(3 + k.charCodeAt(0) % 3)}</p></article>)}</GlassCardStack>}</Rig>
export const Drawing = () => <Rig start={{ value: null }} page={{ width: 640, bg: G }}>{({ kids, ...o }) => <GlassDrawingCanvas aria-label="Sketch" onValueChange={(v: any) => { tell('v')(v?.strokes.length ?? 0); (window as any).put({ value: v }) }} {...o}>{kids ? <img alt="" className="block w-full" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20'%3E%3Crect width='40' height='20' fill='%23cde'/%3E%3Crect width='20' height='20' fill='teal'/%3E%3C/svg%3E" /> : undefined}</GlassDrawingCanvas>}</Rig>
export const Keys = () => <Rig page={{ width: 660, bg: G }}>{(o) => <><GlassInput aria-label="Text" defaultValue="" /><div className="h-3" /><GlassVirtualKeyboard {...o} /></>}</Rig>
const mia = { name: 'Mia Kovač', email: 'mia@example.com', status: 'online' as const }
export const User = () => <Rig start={{ user: mia, details: true }} page={{ width: 660, bg: G }}>{(o) => <div className="flex justify-between"><span>Left</span><GlassUserMenu onOpenChange={tell('open')} {...o}><GlassMenuItem>Profile</GlassMenuItem><GlassMenuSeparator /><GlassUserMenuAccounts value="a" accounts={[{ value: 'a', ...mia }, { value: 'b', name: 'Work', email: 'work@example.com' }]} /><GlassMenuItem>Sign out</GlassMenuItem></GlassUserMenu></div>}</Rig>
export const MenuOpen = () => <Rig page={{ width: 660, bg: G }}>{(o) => <GlassMenu {...o}><GlassMenuTrigger>Options</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem><GlassMenuItem>Two</GlassMenuItem></GlassMenuContent></GlassMenu>}</Rig>
const tabs = (n: number) => Array.from({ length: n }, (_, i) => ({ value: 't' + i, label: ['Inbox', 'A page with a long name of it', 'Notes', 'Map'][i % 4] + ' ' + i, pinned: i === 0 && n > 3, unsaved: i === 2 })) as any[]
export const Tabs = () => <Rig start={{ items: tabs(4), value: 't1' }} page={{ width: 640, bg: G }}>{(o) => <GlassBrowserTabs aria-label="Pages" onAdd={tell('add')} onItemsChange={(items: any) => { tell('items')(items.map((x: any) => x.value).join()); (window as any).put({ items }) }} onValueChange={(value: any) => { tell('v')(value); (window as any).put({ value }) }} {...o} />}</Rig>
;(window as any).tabs = tabs
;(window as any).BarcodeDetector = undefined
let film: MediaStream | null = null
const still = () => { if (film?.active) return film; const c = document.createElement('canvas'); Object.assign(c, { width: 640, height: 480 }); const x = c.getContext('2d')!; const d = () => { x.fillStyle = '#8fb3c9'; x.fillRect(0, 0, 640, 480); x.fillStyle = '#c0392b'; x.fillRect(0, 380, 320, 100) }; d(); setInterval(d, 60); return (film = c.captureStream(15)) }
const eyes = { detect: async () => ((window as any).codes ?? []).map((v: string) => ({ rawValue: v, format: 'qr_code', boundingBox: { x: 260, y: 180, width: 120, height: 120 } })) }
export const Scan = () => <Rig page={{ width: 420, bg: G }}>{(o) => <GlassBarcodeScanner detector={eyes as any} stream={still()} onScan={(c: any) => tell('scan')(c.value)} onActiveChange={tell('active')} {...o} />}</Rig>
export const Reading = () => <Rig start={{ n: 14, g: {} }} page={{ width: 640, bg: G }}>{(o) => <>{!o.none && <GlassScrollProgress {...o.g} />}<article>{Array.from({ length: o.n }, (_, i) => <p key={i} style={{ height: 150 }}>Part {i} of the text</p>)}</article><div style={{ height: 700 }}>After</div><div className="relative"><div data-box="" className="h-40 overflow-y-auto"><div style={{ height: 600 }}>In a box</div></div><GlassScrollProgress className="absolute" /></div></>}</Rig>
