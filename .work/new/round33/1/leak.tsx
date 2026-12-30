import { StrictMode, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const W = window as any
W.calls = []
const call = (name: string) => (...a: any[]) => { W.calls.push([name, ...a.map((x) => { try { return JSON.stringify(x)?.slice(0, 120) } catch { return String(x) } })]) }
const boat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300"><path fill="#f9cba0" d="M0 0h600v300H0z"/><circle cx="300" cy="150" r="80" fill="#2f6f8f"/></svg>')}`
export const ICONS = ['home', 'star', 'heart', 'arrow-left', 'arrow-right', 'cloud', 'sun', 'moon', 'book', 'car', 'cup', 'dog', 'cat', 'fish', 'tree', 'leaf', 'key', 'lock', 'mail', 'map'].flatMap((n, g) => [1, 2, 3, 4].map((k) => ({ name: `${n}-${k}`, group: ['Home', 'Nature', 'Things', 'Signs'][g % 4], icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r={k * 2 + 2} fill="currentColor" /></svg> })))
const stroke = { color: '#0088ff', points: Array.from({ length: 30 }, (_, i) => [40 + i * 8, 80 + 20 * Math.sin(i / 3), 4] as [number, number, number]) }
const lines = Array.from({ length: 24 }, (_, i) => ({ time: i * 4, text: i % 7 === 6 ? '' : `Line number ${i} of the song` }))
const days = Array.from({ length: 700 }, (_, i) => ({ date: new Date(Date.UTC(2024, 10, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 }))
/** A picture that is drawn, and what reads it. */
export function useStream() {
  const [stream, set] = useState<MediaStream>()
  useEffect(() => {
    const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }); const x = c.getContext('2d')!
    let n = 0
    const draw = () => { x.fillStyle = `hsl(${n++ % 360} 40% 40%)`; x.fillRect(0, 0, 640, 480); x.fillStyle = '#fff'; x.fillRect(220, 140, 200, 200) }
    const s = c.captureStream(); draw(); const t = setInterval(draw, 100); set(s)
    return () => { clearInterval(t); s.getTracks().forEach((k) => k.stop()) }
  }, [])
  return stream
}
const reader = { detect: async () => (W.detects = (W.detects ?? 0) + 1, W.code ? [{ rawValue: W.code, format: 'qr_code', boundingBox: { x: 220, y: 140, width: 200, height: 200 } }] : []) }
function Scanner({ on, name = '', ...p }: any) { const s = useStream(); return s ? <GlassBarcodeScanner {...p} defaultActive={on} stream={s} detector={{ detect: reader.detect }} onScan={call('scan' + name)} onActiveChange={call('active' + name)} onProblem={call('problem' + name)} className="w-80" /> : null }
function useHold<T>(first: T, name: string) { const [v, set] = useState(first); return [v, (n: any) => { call(name)(n); set(n) }] as const }

function Code({ id = '' }) { const [v, s] = useHold('const a = {\n  b: 1,\n}\n', 'code' + id); return <GlassCodeEditor aria-label={'Code' + id} lang="ts" value={v} onValueChange={(t) => s(t)} problems={[{ line: 2, message: 'Something' }]} labels={{ copy: 'Copy' }} className="w-96" /> }
function Font({ id = '', ...p }: any) { const [v, s] = useHold<string | null>('Lora', 'font' + id); return <GlassFontPicker aria-label={'Font' + id} {...p} fonts={[...['Inter', 'Lora', 'Karla', 'Rubik', 'Sora'].map((family) => ({ family, category: 'Sans' })), ...['Bitter', 'Spectral'].map((family) => ({ family, category: 'Serif' }))]} suggested={['Inter']} loadFont={(f) => { call('load' + id)(f) }} value={v} onValueChange={(f) => s(f)} className="w-60" /> }
function Draw({ id = '', ...p }: any) { const [v, s] = useHold<GlassDrawing | null>({ width: 400, height: 200, strokes: [stroke] }, 'draw' + id); return <GlassDrawingCanvas aria-label={'Sheet' + id} {...p} value={q().has("same") ? v : v && { ...v, strokes: [...v.strokes] }} onValueChange={(d) => s(d)} onBrushChange={call('brush' + id)} name={'d' + id} className="w-[26rem]" /> }
function Gantt({ id = '', ...p }: any) {
  const [t, s] = useHold([{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 }, { value: 'b', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'a' }, { value: 'c', label: 'Move in', start: '2026-10-27', milestone: true, after: 'b' }], 'gantt' + id)
  return <GlassGanttChart aria-label={'Plan' + id} {...p} tasks={t.map((o) => ({ ...o }))} onTasksChange={(n) => s(n)} onActiveChange={call('ganttActive' + id)} now="2026-10-16" />
}
function Icon({ id = "", panel, fresh, ...p }: any) { const [v, s] = useHold<string | null>('home-1', 'icon' + id); const P: any = panel ? GlassIconPanel : GlassIconPicker; return <P {...p} icons={fresh ? [...ICONS] : ICONS} value={v} onValueChange={(n: any) => s(n)} suggested={['star-1', 'sun-2']} /> }
function Stack({ id = '', n = 5, ...p }: any) { const [v, s] = useHold(0, 'stack' + id); return <GlassCardStack aria-label={'Pile' + id} {...p} value={v} onValueChange={(i) => s(i)} className="w-64">{Array.from({ length: n }, (_, i) => <article key={i} className="h-24">Card {i} <input aria-label={`f${i}`} className="w-20 border" /></article>)}</GlassCardStack> }
function Keys({ id = '', ...p }: any) { const [v, s] = useHold('mod+k', 'keys' + id); return <GlassShortcutRecorder aria-label={'Keys' + id} {...p} value={v} onValueChange={(k) => s(k)} onRecordingChange={call('recording' + id)} refuse={() => null} className="w-60" /> }
function Song({ id = '', media }: any) {
  const audio = useRef<HTMLAudioElement>(null)
  const [at, s] = useHold(9, 'lyrics' + id)
  return <>{media && <audio ref={audio} />}<GlassLyrics lines={lines.map((l) => ({ ...l }))} {...(media ? { media: audio } : { value: at, onValueChange: (t: number) => s(t) })} label={'Words' + id} className="w-80" /></>
}
const shot = (id = '') => (
  <GlassHotspots aria-label={'Boat' + id} className="w-[600px]"><img src={boat} width={600} height={300} alt="" className="w-full" />
    <GlassHotspot x={30} y={30} label={'Sail' + id} onOpenChange={call('spot' + id)}><GlassPopoverTitle>Sail</GlassPopoverTitle><p>Cotton. <button>Buy</button></p></GlassHotspot>
    <GlassHotspot x={70} y={60} label={'Hull' + id} onOpenChange={call('spot2' + id)}><p>Oak.</p></GlassHotspot>
  </GlassHotspots>)
const map = (id = '') => <GlassTreemap aria-label={'Disk' + id} className="w-[600px]" data={[{ label: 'Photos', children: [{ label: 'Summer', value: 42 }, { label: 'Winter', value: 18 }] }, { label: 'Music', children: [{ label: 'Albums', value: 21 }] }]} format={(n) => `${n} GB`} onActiveChange={call('tree' + id)} />
const heat = (id = '') => <div className="w-[600px]"><GlassHeatmap aria-label={'Visitors' + id} rows={['Mon', 'Tue', 'Wed']} columns={Array.from({ length: 24 }, (_, i) => `${i}:00`)} data={[0, 1, 2].map((r) => Array.from({ length: 24 }, (_, c) => (c === 5 ? null : (r * 7 + c * 3) % 20)))} onActiveChange={call('heat' + id)} format={(n) => `${n} v`} /></div>
const year = (id = '') => <div className="w-[600px]"><GlassHeatmapDays aria-label={'Runs' + id} data={days.map((d) => ({ ...d }))} onActiveChange={call('days' + id)} /></div>
const ticket = (id = '') => <GlassTicket title={'Night' + id} description="Hall" details={[{ label: 'Date', value: '14 Feb' }]} code="https://x.example/1" number="NT-1" className="w-[30rem]" />
const spots = (id = '') => <GlassSpotlightGroup className="grid w-[600px] grid-cols-2 gap-3">{[1, 2, 3, 4].map((i) => <GlassSpotlightCard key={i} className="p-5">Card {i}{id} <button>Go</button></GlassSpotlightCard>)}</GlassSpotlightGroup>
/** What is asked for: ?c=name */
export const C: Record<string, (id?: string) => ReactNode> = {
  treemap: map, ticket, hotspot: shot, scanner: (id) => <Scanner name={id} />, scanning: (id) => <Scanner name={id} on continuous />, code: (id) => <Code id={id} />, font: (id) => <Font id={id} />, fontopen: (id) => <Font id={id} defaultOpen />,
  draw: (id) => <Draw id={id} />, gantt: (id) => <Gantt id={id} />, spotlight: spots, spotglass: () => <div className="bg-[#0a84ff] p-6"><GlassSpotlightCard variant="glass" className="w-60 p-5">One</GlassSpotlightCard></div>,
  icon: (id) => <Icon id={id} />, iconopen: (id) => <Icon id={id} defaultOpen />, iconpanel: (id) => <Icon id={id} panel fresh />, stack: (id) => <Stack id={id} />, stackloop: (id) => <Stack id={id} loop />, keys: (id) => <Keys id={id} />, lyrics: (id) => <Song id={id} />, lyricsmedia: (id) => <Song id={id} media />, heatmap: heat, heatdays: year,
}
const q = () => new URLSearchParams(location.search)
const Busy = ({ children }: { children: () => ReactNode }) => { const [, s] = useState(0); useEffect(() => { const t = setInterval(() => s((n) => n + 1), 100); return () => clearInterval(t) }, []); return <>{children()}</> }
/** ?c= &busy=1 &far=1 (under a tall box) &two=1 */
export function Scene() {
  const c = q().get('c')!, make = () => <>{C[c]()}{q().get('two') && <div className="mt-6">{C[c]('2')}</div>}</>
  const [on, set] = useState(!q().get('off')); W.on = set
  const [off, dis] = useState(false); W.off = dis
  return <div><button id="other">Other</button><div className="mt-4"><fieldset disabled={off}>{on && (q().get('busy') ? <Busy>{make}</Busy> : make())}</fieldset></div><div className="h-[2000px]" id="tail" /></div>
}
/** The same inside something that goes away and comes back. ?in2=dialog|sheet|popover|hidden */
export function Inside() {
  const c = q().get('c')!, how = q().get('in2'); const [on, set] = useState(true); W.on = set
  const [kept, keep] = useState(0); W.keep = keep; void kept
  if (how === 'hidden') return <div><button id="other">Other</button><div hidden={!on}>{C[c]()}</div><div className="h-[1200px]" /></div>
  const inner = <div className="max-w-full overflow-x-auto">{C[c]()}</div>
  if (how === 'sheet') return <GlassSheet open={on} onOpenChange={set}><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle>{inner}</GlassSheetContent></GlassSheet>
  if (how === 'popover') return <GlassPopover open={on} onOpenChange={set}><GlassPopoverTrigger asChild><GlassButton>Open</GlassButton></GlassPopoverTrigger><GlassPopoverContent className="w-96"><GlassPopoverTitle>T</GlassPopoverTitle>{inner}</GlassPopoverContent></GlassPopover>
  return <GlassDialog open={on} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle>{inner}</GlassDialogContent></GlassDialog>
}
void StrictMode; void useMemo
