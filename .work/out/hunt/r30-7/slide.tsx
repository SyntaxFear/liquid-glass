import { useEffect } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { HugeiconsIcon } from '@hugeicons/react'
import { Home01Icon, Sun01Icon, CloudIcon, FishIcon, TentIcon } from '@hugeicons/core-free-icons'
import { useMemo, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const q = () => new URLSearchParams(location.search)
const act = () => q().get('act') ?? ''
type X = { close: () => void; gone: () => void }
/** What the page sees inside a callback, and right after. */
const told = (x: X, name: string, v: any, set?: () => void) => {
  const f = document.querySelector('form')
  const see = () => (f ? [...new FormData(f)].map((e) => e.join('=')).join('&') : '')
  const who = () => { const e = document.activeElement as any; return e === document.body ? 'BODY' : (e.getAttribute('aria-label') || e.textContent || e.name || e.tagName).slice(0, 30) }
  const one: any = { name, v, form: see(), focus: who() }
  w.log.push(one)
  const a = act()
  if (a === 'flush' && set) flushSync(set); else set?.()
  one.set = see()
  if (a === 'submit') f?.requestSubmit()
  if (a === 'close') x.close()
  if (a === 'gone') x.gone()
  queueMicrotask(() => { one.soon = see() })
  setTimeout(() => { one.later = see(); one.focusLater = who() }, 60)
}
const bay = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1800" viewBox="0 0 100 200"><path fill="#f6b38b" d="M0 0h100v200H0z"/><path fill="#2f6f8f" d="M0 122h100v78H0z"/></svg>')}`
type P = { id: string; name: string; spent: number; children?: P[] }
const posts: P[] = [{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }, { id: 'taxis', name: 'Taxis', spent: 96 }] }, { id: 'food', name: 'Food', spent: 45, children: [{ id: 'market', name: 'Market', spent: 9 }] }, { id: 'gifts', name: 'Gifts', spent: 45 }]
const SLOTS = ['19T09:00', '19T09:30', '19T13:00', '20T09:00', '21T18:00', '21T18:30'].map((t) => `2026-10-${t}`)

const Country = ({ x }: { x: X }) => { const [v, set] = useState<string | null>(null); return <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker value={v} onValueChange={(n) => told(x, 'country', n, () => set(n))} suggested={['GE', 'TR']} className="w-full" /></GlassField> }
const Booking = ({ x }: { x: X }) => { const [v, set] = useState<string | null>(null); return <GlassBookingSlots aria-label="Visit" name="slot" variant={q().get('plain') ? 'plain' : 'glass'} today="2026-10-16" slots={SLOTS} value={v} onValueChange={(n) => told(x, 'slot', n, () => set(n))} onMonthChange={(m) => told(x, 'month', m)} /> }
const Nested = ({ n }: { n: string }) => (
  <span className="inline-flex items-center gap-1">
    {n}
    <GlassDialog><GlassDialogTrigger asChild><GlassSoftButton size="sm">Dialog {n}</GlassSoftButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit {n}</GlassDialogTitle><GlassInput aria-label="New name" /><GlassSelect label="Kind" options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton size="sm">Menu {n}</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => w.log.push({ name: 'item', v: n })}>Rename</GlassMenuItem><GlassMenuItem>Copy</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassPopover><GlassPopoverTrigger>Pop {n}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>About {n}</GlassPopoverTitle><GlassInput aria-label="Note" /></GlassPopoverContent></GlassPopover>
  </span>
)
const Tree = ({ x }: { x: X }) => {
  const [open, setOpen] = useState<string[]>(['travel']), [sel, setSel] = useState<string[]>([])
  const nested = !!q().get('nested')
  const columns = useMemo<GlassTreeTableColumn<P>[]>(() => [{ accessor: 'name', header: 'Name' }, { accessor: 'spent', header: 'Spent', align: 'end' }, ...(nested ? [{ header: 'More', cell: (r: P) => <Nested n={r.name} /> }] : [])], [nested])
  return <GlassTreeTable aria-label="Budget" columns={columns} data={posts} selectable expanded={open} onExpandedChange={(n) => told(x, 'open', n, () => setOpen(n))} selected={sel} onSelectedChange={(n) => told(x, 'sel', n, () => setSel(n))} />
}

const I = (i: any) => <HugeiconsIcon icon={i} />
const Masked = ({ x }: { x: X }) => { const [v, set] = useState(''); return <GlassField name="code"><GlassFieldLabel>Gift code</GlassFieldLabel><GlassMaskedInput required mask="##-##" value={v} onValueChange={(n, d) => { if (d.complete) told(x, 'code', n, () => set(n)); else set(n) }} className="w-full" /><GlassFieldError match="customError">Four digits.</GlassFieldError></GlassField> }
const MaskedOwn = ({ x }: { x: X }) => <GlassField name="code"><GlassFieldLabel>Gift code</GlassFieldLabel><GlassMaskedInput required mask="##-##" onValueChange={(n, d) => d.complete && told(x, 'code', n)} className="w-full" /><GlassFieldError match="customError">Four digits.</GlassFieldError></GlassField>
const Font = ({ x }: { x: X }) => { const [v, set] = useState<string | null>('Georgia'); return <GlassField name="font"><GlassFieldLabel>Font</GlassFieldLabel><GlassFontPicker value={v} onValueChange={(n) => told(x, 'font', n, () => set(n))} className="w-full" /></GlassField> }
const Calc = ({ x }: { x: X }) => <GlassCalculator size="sm" onResult={(n, sum) => told(x, 'result', [n, sum])} onValueChange={(n) => w.log.push({ name: 'value', v: n })} />
const photos = Array.from({ length: 12 }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#cfe3ea" d="M0 0h200v200H0z"/><circle cx="${100 + 60 * Math.sin(i * Math.PI / 6)}" cy="100" r="30" fill="#c8402f"/><text x="90" y="180" font-size="24">${i}</text></svg>`)}`)
const Viewer = ({ x }: { x: X }) => { const [v, set] = useState(0); return <GlassViewer360 alt="A chair" images={photos} className="w-60 mx-auto" value={v} onValueChange={(n) => { set(n); w.log.push({ name: 'angle', v: n }) }} onValueCommit={(n) => told(x, 'commit', n)} /> }
const Controls = ({ x }: { x: X }) => { const [v, set] = useState(20), [on, setOn] = useState(false); return (
  <GlassControlCenter variant={q().get('f') && q().get('f') !== 'Page' ? 'bare' : 'panel'} aria-label="Home">
    <GlassControlGroup label="Net"><GlassControlToggle label="Wi-Fi" icon={I(Home01Icon)} pressed={on} onPressedChange={(n) => told(x, 'wifi', n, () => setOn(n))} /><GlassControlToggle label="Blue" icon={I(FishIcon)} defaultPressed /><GlassControlToggle label="Air" icon={I(CloudIcon)} /><GlassControlButton label="Sun" icon={I(Sun01Icon)} onClick={() => told(x, 'press', 1)} /></GlassControlGroup>
    <GlassControlSlider label="Light" name="light" icon={I(Sun01Icon)} value={v} onValueChange={(n) => { set(n) }} onValueCommit={(n) => told(x, 'commit', n)} />
    <GlassControlSlider label="Sound" name="sound" icon={I(CloudIcon)} defaultValue={40} onValueCommit={(n) => told(x, 'sound', n)} />
    <GlassMenu><GlassMenuTrigger asChild><GlassControlButton columns={2} label="Room" description="Kitchen" icon={I(Home01Icon)} /></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => told(x, 'room', 'hall')}>Hall</GlassMenuItem><GlassMenuItem>Study</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>More</GlassPopoverTitle><GlassInput aria-label="Scene name" /></GlassPopoverContent></GlassPopover>
    <GlassDialog><GlassDialogTrigger asChild><GlassControlButton label="Timer" icon={I(TentIcon)} /></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Set a timer</GlassDialogTitle><GlassInput aria-label="Minutes" /></GlassDialogContent></GlassDialog>
    <GlassControlTile label="Weather">Rain at six</GlassControlTile>
  </GlassControlCenter>) }
const Dock = ({ x }: { x: X }) => (
  <GlassDock aria-label="Apps">
    <GlassDockItem label="Mail" icon={I(Home01Icon)} badge={3} running onSelect={() => told(x, 'mail', 1)} />
    <GlassMenu><GlassMenuTrigger asChild><GlassDockItem label="Notes" icon={I(FishIcon)} /></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => told(x, 'new', 1)}>New note</GlassMenuItem><GlassMenuItem>Show all</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDialog><GlassDialogTrigger asChild><GlassDockItem label="Maps" color="#1e6ef4" icon={I(TentIcon)} /></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Maps</GlassDialogTitle><GlassInput aria-label="Place" /></GlassDialogContent></GlassDialog>
    <GlassDockSeparator />
    <GlassContextMenu><GlassContextMenuTrigger asChild><GlassDockItem label="Music" color="#be185d" icon={I(CloudIcon)} onSelect={() => told(x, 'music', 1)} /></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => told(x, 'quit', 1)}>Quit</GlassMenuItem><GlassMenuItem>Keep in dock</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>
  </GlassDock>
)
const Hot = ({ x }: { x: X }) => (
  <GlassHotspots aria-label="The boat">
    <img src={`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><path fill="#8ecae6" d="M0 0h300v200H0z"/><path fill="#c8402f" d="M100 130h100l-15 30h-70z"/><path fill="#fff" d="M150 30v95h50z"/></svg>')}`} width={300} height={200} alt="A boat" className="h-auto w-full" />
    <GlassHotspot x={55} y={35} label="Sail" onOpenChange={(o) => w.log.push({ name: 'hot', v: o })}>
      <GlassPopoverTitle>Sail</GlassPopoverTitle><p>Cotton, sewn by hand.</p>
      <GlassSelect label="Colour" options={[{ value: 'w', label: 'White' }, { value: 'r', label: 'Red' }]} onValueChange={(v) => told(x, 'colour', v)} />
      <Nested n="Sail" />
    </GlassHotspot>
    <GlassHotspot x={50} y={75} label="Hull"><GlassPopoverTitle>Hull</GlassPopoverTitle></GlassHotspot>
    <GlassHotspot x={90} y={90} label="Next room" onClick={() => told(x, 'next', 1)} />
  </GlassHotspots>
)
const Weather = () => <GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} note="An hour ago" hours={Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${String(i + 10).padStart(2, '0')}:00`, temperature: 15 + (i % 4), condition: i % 3 ? 'rain' as const : 'clear' as const, rain: i % 3 ? 0.4 : 0 }))} days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }, { date: '2026-10-18', condition: 'rain', high: 17, low: 11, rain: 0.8 }]} />
const Scan = ({ x }: { x: X }) => {
  const [stream, set] = useState<MediaStream>()
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), g = c.getContext('2d')!; let n = 0; const draw = () => { g.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`; g.fillRect(0, 0, 640, 480); g.fillStyle = '#fff'; g.fillRect(240, 160, 160, 160); g.fillStyle = '#111'; g.fillRect(260, 180, 120, 120) }; draw(); const t = setInterval(draw, 100), s = c.captureStream(); set(s); return () => { clearInterval(t); s.getTracks().forEach((x) => x.stop()) } }, [])
  const [at] = useState(() => performance.now())
  return stream ? <GlassBarcodeScanner stream={stream} detector={{ detect: async () => (performance.now() - at > (w.after ?? 1500) ? [{ rawValue: 'SN-1', format: 'qr_code', boundingBox: { x: 260, y: 180, width: 120, height: 120 } }] : []) }} onScan={(c) => told(x, 'scan', c.value)} onActiveChange={(a) => told({ close() {}, gone() {} }, 'active', a)} className="w-72" /> : null
}
const PARTS: any = { country: Country, booking: Booking, tree: Tree, masked: Masked, maskedown: MaskedOwn, font: Font, calc: Calc, viewer: Viewer, controls: Controls, dock: Dock, hot: Hot, weather: Weather, scan: Scan }


export const Frame = () => {
  const [open, setOpen] = useState(false), [on, setOn] = useState(true)
  const f = q().get('f') ?? 'Page'
  const P = PARTS[q().get('part')!]
  const x = { close: () => setOpen(false), gone: () => setOn(false) }
  const inner = <form onSubmit={(e) => { e.preventDefault(); w.log.push({ name: 'sent', v: [...new FormData(e.currentTarget)].map((e) => e.join('=')).join('&') }) }} className="flex flex-col gap-3"><GlassInput aria-label="Before" />{on && <P x={x} />}<GlassInput aria-label="After" /></form>
  if (f === 'Popover') return <main className="p-6"><GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Edit</GlassPopoverTitle>{inner}</GlassPopoverContent></GlassPopover></main>
  if (f === 'Dialog') return <main className="p-6"><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle>{inner}</GlassDialogContent></GlassDialog></main>
  if (f === 'Sheet') return <main className="p-6"><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody>{inner}</GlassSheetBody></GlassSheetContent></GlassSheet></main>
  return <main className="mx-auto max-w-2xl p-6">{inner}</main>
}

/** A page that locks itself after a time, with something of its own open. */
export const Idle = () => {
  const [locked, setLocked] = useState(false), n = useRef(0)
  w.lock = () => setLocked(true)
  return (
    <main className="flex flex-col gap-4 p-6">
      <GlassInput aria-label="Name" />
      <Nested n="Page" />
      <GlassSelect label="Fruit" options={[{ value: 'a', label: 'Apple' }, { value: 'b', label: 'Pear' }]} />
      <GlassTooltip><GlassTooltipTrigger>Tip</GlassTooltipTrigger><GlassTooltipContent>A tip</GlassTooltipContent></GlassTooltip>
      <GlassSheet><GlassSheetTrigger>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>A sheet</GlassSheetTitle><GlassSheetBody><GlassInput aria-label="In sheet" /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassLockScreen locked={locked} onLockedChange={(l) => { n.current++; w.log.push({ name: 'locked', v: l }); setLocked(l) }} wallpaper={bay} check={q().get('code') ? (c) => c === '2468' : undefined}
        end={<GlassDialog><GlassDialogTrigger size="lg">SOS</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Call for help</GlassDialogTitle><GlassInput aria-label="Number" /><GlassDialogClose>Shut</GlassDialogClose></GlassDialogContent></GlassDialog>}>
        <GlassItemGroup><GlassItem title="Ana" description="The jeep leaves at six" actions={<GlassPopover><GlassPopoverTrigger>Reply</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Reply to Ana</GlassPopoverTitle><GlassInput aria-label="Words" /></GlassPopoverContent></GlassPopover>} /></GlassItemGroup>
      </GlassLockScreen>
    </main>
  )
}
