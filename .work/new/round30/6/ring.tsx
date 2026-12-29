import { useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogDescription } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

const w = (typeof window === 'undefined' ? {} : window) as any
w.calls ??= []
const say = (what: string) => (...v: any[]) => void w.calls.push([what, v[0]])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const people = Array.from({ length: 5000 }, (_, i) => ({ id: i + 1, name: `Guest ${i + 1}` }))
const APPS = ['Write', 'Count', 'Plan', 'Draw', 'Mail'].map((label, i) => ({ value: label.toLowerCase(), label, color: ['#1e6ef4', '#168529', '#7c3aed', '#b45309', '#0a7a8c'][i] }))
const FOUND = [{ value: '1', label: '548 Market Street', description: 'San Francisco, CA', address: { line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104', country: 'US' } }, { value: '2', label: '548 Main Street', description: 'Reno, NV', address: { line1: '548 Main Street', city: 'Reno', region: 'NV', postalCode: '89501', country: 'US' } }]
const STATES = { US: [['CA', 'California'], ['NV', 'Nevada'], ['NY', 'New York'], ['TX', 'Texas']].map(([value, label]) => ({ value, label })) }
const NEWS = Array.from({ length: 6 }, (_, i) => ({ id: String(i), title: ['Preview is ready', 'Inès Moreau', 'The backup did not finish', 'Hollis Grant', 'Invoice paid', 'New comment'][i], description: 'Some words about it.', group: i % 2 ? 'Mail' : 'Website', type: (['success', undefined, 'warning', undefined, 'info', undefined] as const)[i], time: Date.now() - i * 3600e3, read: i > 3, onSelect: say('news') }))
export const LINES = Array.from({ length: 14 }, (_, i) => ({ time: i * 4, text: i === 5 ? '' : `Line number ${i + 1} of the song`, translation: i === 3 ? 'What it means' : undefined }))
const ORG = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'yuki', label: 'Yuki Tanaka', description: 'Bread' }] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }] }]
const RUNS = [['ana', 'Ana Beridze', 980], ['kw', 'Kwame Mensah', 870], ['yu', 'Yuki Tanaka', 760], ['ma', 'Mateo Silva', 640], ['mi', 'Mina Sato', 402]].map(([id, name, score], i) => ({ id: id as string, name: name as string, score: score as number, change: i - 2, me: id === 'mi', onSelect: say('leader') }))

const Lyr = () => { const [t, set] = useState(26); w.lyr = set; return <GlassLyrics value={t} onValueChange={(v) => { say('lyr')(v); set(v) }} lines={LINES} className="h-64" /> }
const Lead = () => { const [r, set] = useState(RUNS); w.lead = set; return <GlassLeaderboard podium items={r} aria-label="Week" /> }
const Clock = ({ C }: any) => { const [t, set] = useState(Date.UTC(2026, 9, 16, 9, 41, 7)); w.clock = set; return <C at={t} timeZone="Europe/Lisbon" seconds label="Lisbon" /> }
export const PARTS: Record<string, () => ReactNode> = {
  joystick: () => <GlassJoystick label="Move" onValueChange={say('joy')} />,
  virtual: () => <GlassVirtualList aria-label="Guests" items={people} itemKey={(p) => p.id} className="h-64 w-full">{(p) => <GlassItem title={p.name} meta={`#${p.id}`} onClick={() => say('row')(p.id)} />}</GlassVirtualList>,
  wheel: () => <GlassWheelPicker aria-label="Cook for"><GlassWheel aria-label="Hours" unit="hours" options={[0, 1, 2, 3, 4, 5]} defaultValue={2} onValueChange={say('h')} /><GlassWheel aria-label="Minutes" unit="min" loop options={[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]} defaultValue={30} onValueChange={say('m')} /></GlassWheelPicker>,
  apps: () => <GlassAppSwitcher apps={APPS} defaultValue="plan" onValueChange={say('app')}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher>,
  address: () => <GlassAddressInput legend="Ship to" required name="ship" defaultValue={{ country: 'US' }} regions={STATES} onValueChange={say('addr')} loadOptions={async (q) => { await wait(100); return FOUND.filter((f) => f.label.toLowerCase().includes(q.toLowerCase())) }} />,
  heatmap: () => <GlassHeatmap aria-label="Guests" rows={['Mon', 'Tue', 'Wed', 'Thu']} columns={['9:00', '10:00', '11:00', '12:00', '13:00', '14:00']} data={[[4, 12, 30, 8, 2, 5], [0, 9, 22, 14, 7, 3], [null, null, 18, 21, 25, 11], [3, 6, 9, 12, 15, 18]]} onActiveChange={say('cell')} />,
  days: () => <GlassHeatmapDays aria-label="Runs" missing={0} data={Array.from({ length: 200 }, (_, i) => ({ date: new Date(Date.UTC(2026, 2, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 }))} onActiveChange={say('day')} />,
  download: () => <div className="flex flex-wrap gap-3"><GlassDownloadButton filename="a.txt" onDownload={async ({ progress }) => { for (let i = 0; i <= 10; i++) { progress(i / 20); await wait(w.slow ?? 60) } while (w.hold) await wait(50); return new Blob(['a']) }} onDownloaded={() => say('down')(1)} /><GlassDownloadButton variant="soft" iconOnly label="Download b" onDownload={async () => { await wait(500); throw new Error('no') }} onDownloadError={() => say('downerr')(1)} /></div>,
  bell: () => <GlassNotificationBell defaultItems={NEWS} onItemsChange={(v) => say('items')(v.length)} />,
  center: () => <GlassNotificationCenter defaultItems={NEWS} onItemsChange={(v) => say('items')(v.length)} className="h-96 w-full" />,
  centerbare: () => <GlassNotificationCenter variant="bare" defaultItems={NEWS} onItemsChange={(v) => say('items')(v.length)} className="h-96 w-full" />,
  theme: () => <div className="flex flex-wrap items-center gap-3"><GlassThemeSwitcher storageKey="t1" onValueChange={say('theme')} /><GlassThemeSwitcher storageKey="t1" compact /></div>,
  lyrics: () => <Lyr />,
  month: () => <GlassMonthPicker aria-label="Month" defaultValue="2026-08" today="2026-10-16" onValueChange={say('month')} />,
  org: () => <GlassOrgChart aria-label="House" items={ORG} defaultValue="lena" onValueChange={say('org')} />,
  analog: () => <Clock C={GlassAnalogClock} />,
  flip: () => <Clock C={GlassFlipClock} />,
  leader: () => <Lead />,
}
const part = () => (typeof location === 'undefined' ? 'joystick' : new URLSearchParams(location.search).get('d')!.split('/')[2])
const Part = () => <div data-part="" className="w-full">{PARTS[part()]()}</div>
const Shapes = () => <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden"><span className="absolute top-10 left-10 size-40 rounded-full bg-[#ff9f0a]" /><span className="absolute top-52 left-64 h-32 w-72 rounded-3xl bg-[#34c759]" /><span className="absolute top-20 right-10 size-52 rounded-full bg-[#5e5ce6]" /></div>
const Words = () => <p className="py-2 text-sm">Words of the page above it, some of them.</p>
export const Page = () => <main className="relative isolate min-h-screen p-4"><Shapes /><Words /><div className="max-w-md"><Part /></div></main>
export const Popover = () => { const [open, setOpen] = useState(false); w.close = () => setOpen(false); return <main className="relative isolate min-h-screen p-4"><Shapes /><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent className="w-90"><GlassPopoverTitle>Edit</GlassPopoverTitle><Part /></GlassPopoverContent></GlassPopover></main> }
export const Dialog = () => { const [open, setOpen] = useState(false); w.close = () => setOpen(false); return <main className="relative isolate min-h-screen p-4"><Shapes /><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><Part /></GlassDialogContent></GlassDialog></main> }
export const Sheet = () => { const [open, setOpen] = useState(false); w.close = () => setOpen(false); return <main className="relative isolate min-h-screen p-4"><Shapes /><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Part /></GlassSheetBody></GlassSheetContent></GlassSheet></main> }
