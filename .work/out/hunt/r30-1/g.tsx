import { HugeiconsIcon } from '@hugeicons/react'
import { Camera01Icon, Location01Icon, Note01Icon, MusicNote01Icon, Calendar03Icon } from '@hugeicons/core-free-icons'
import { useState, type ReactNode } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
export const say = (what: string) => (...v: any[]) => void w.log.push([what, ...v.map((x) => (x && typeof x === 'object' && 'strokes' in x ? x.strokes.length : typeof x === 'object' && x?.currentTarget ? 'event' : x))])
const I = (icon: any) => <HugeiconsIcon icon={icon} />
const ICONS = [Camera01Icon, Note01Icon, Location01Icon, Calendar03Icon, MusicNote01Icon]
export const ITEMS = ['Photo', 'Note', 'Place', 'Date', 'Song'].map((label, i) => ({ label, icon: I(ICONS[i]), onSelect: say(label) }))
const days = Array.from({ length: 20 }, (_, i) => { const o = 200 + 12 * Math.sin(i / 3), c = 200 + 12 * Math.sin((i + 1) / 3) + (i % 3); return { day: new Date(Date.UTC(2026, 8, 7 + i)).toISOString().slice(0, 10), open: o, close: c, high: Math.max(o, c) + 3, low: Math.min(o, c) - 4 } })
export const TASKS = [
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
  { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof', progress: 10 },
  { value: 'in', label: 'Move in', start: '2026-10-26', milestone: true, after: 'walls' },
]
const Tabs = () => {
  const [tabs, setTabs] = useState<any[]>([{ value: 'a', label: 'Trip notes', icon: I(Note01Icon) }, { value: 'b', label: 'Budget' }, { value: 'c', label: 'Photos', unsaved: true }])
  const [tab, setTab] = useState<string | null>('a')
  return <GlassBrowserTabs aria-label="Open files" items={tabs} onItemsChange={(t) => (say('items')(t.length), setTabs(t))} value={tab} onValueChange={(t) => (say('tab')(t), setTab(t))} onAdd={() => { const value = `n${tabs.length}`; setTabs((all) => [...all, { value, label: `New ${tabs.length}` }]); setTab(value) }}>
    {tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value} className="p-3">What {t.label} says.</GlassBrowserTabsPanel>)}
  </GlassBrowserTabs>
}
const Clock = () => { const [cities, set] = useState([{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo' }, { timeZone: 'America/New_York' }]); return <GlassWorldClock aria-label="Offices" cities={cities} onRemove={(c) => set((all) => all.filter((o) => o !== c))} /> }
const Party = () => { const [on, set] = useState(false); return <div className="flex gap-3"><GlassConfetti active={on} onEnd={say('end')}><GlassButton onClick={() => set(true)}>Win</GlassButton></GlassConfetti><GlassButton onClick={(e) => void throwConfetti(e.currentTarget)}>Throw</GlassButton></div> }
const Cards = () => { const [all, set] = useState([1, 2, 3, 4, 5]); return <GlassMasonryGrid columnWidth={110}>{all.map((n) => <GlassPanel key={n} className="p-3"><p style={{ height: 24 + n * 13 }}>Card {n}</p><GlassLikeButton variant="soft" size="sm" count={n} /></GlassPanel>)}<GlassButton key="more" onClick={() => set((a) => [...a, a.length + 1])}>More</GlassButton></GlassMasonryGrid> }
const Charge = () => { const [on, set] = useState(false); return <div className="flex flex-wrap items-center gap-4"><GlassBattery size="lg" value={on ? 90 : 14} charging={on} label="Phone" /><GlassBattery size="md" value={on ? 90 : 14} charging={on} label="Watch" /><GlassBattery value={56} label="Ear" /><GlassButton onClick={() => set(!on)}>Plug</GlassButton></div> }
export const PARTS: Record<string, () => ReactNode> = {
  radial: () => <div className="grid h-52 place-items-center"><GlassRadialMenu label="Add" items={ITEMS} onOpenChange={say('open')} /></div>,
  clock: () => <Clock />,
  confetti: () => <Party />,
  transfer: () => <GlassTransferList aria-label="For the room" className="h-80" filterable options={['Projector', 'Board', 'Camera', 'Coffee', 'Tea', 'Water', 'Fruit', 'Paper'].map((label) => ({ value: label, label }))} defaultValue={['Coffee']} onValueChange={say('value')} />,
  poll: () => <GlassPoll question="Where shall we meet?" options={[{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }]} onValueChange={say('vote')} note="2 days left" />,
  masonry: () => <Cards />,
  tabs: () => <Tabs />,
  card: () => <GlassCardInput aria-label="Card number" className="w-full" onValueChange={say('card')} />,
  radar: () => <GlassRadarChart aria-label="Marks" height={240} data={[{ of: 'Quiet', a: 8.4, b: 6 }, { of: 'Kitchen', a: 7.1, b: 9 }, { of: 'Beds', a: 9.2, b: 5 }, { of: 'Garden', a: 6.3, b: 7 }]} x="of" series={[{ key: 'a', label: 'Lisbon' }, { key: 'b', label: 'Porto' }]} max={10} onActiveChange={say('read')} />,
  candles: () => <GlassCandlestickChart aria-label="Coffee" height={220} data={days} x="day" format={{ style: 'currency', currency: 'USD' }} onActiveChange={say('read')} />,
  battery: () => <Charge />,
  drawing: () => <GlassDrawingCanvas aria-label="Sketch" onValueChange={say('drawn')} className="h-72" />,
  like: () => <div className="flex flex-wrap gap-3"><GlassLikeButton count={1283} onPressedChange={say('like')} /><GlassLikeButton variant="soft" count={12} /><GlassLikeButton showLabel size="lg" /></div>,
  gantt: () => <GlassGanttChart aria-label="The house" defaultTasks={TASKS} onTasksChange={(t) => say('tasks')(t.map((x) => x.start))} onActiveChange={say('read')} />,
}
const q = (k: string) => (typeof location === 'undefined' ? null : new URLSearchParams(location.search).get(k))
export const Scene = () => {
  const P = PARTS[q('part') ?? 'radial'], frame = q('frame') ?? 'Page'
  if (frame === 'Popover') return <main className="p-6"><GlassPopover><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>Title</GlassPopoverTitle><P /></GlassPopoverContent></GlassPopover></main>
  if (frame === 'Dialog') return <main className="p-6"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><P /></GlassDialogContent></GlassDialog></main>
  if (frame === 'Sheet') return <main className="p-6"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><P /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
  return <main className="p-6"><div className="max-w-xl"><P /></div></main>
}
