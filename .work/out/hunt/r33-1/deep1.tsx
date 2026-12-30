import { useEffect, useState } from 'react'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const W = window as any
W.calls = []; const call = (n: string) => (...a: any[]) => { W.calls.push([n, ...a.map((x) => (typeof x === 'object' && x ? (x.value ?? JSON.stringify(x)) : x))]) }
// A camera that is not one: what was asked for, and which of it still runs.
W.tracks = []; W.asked = 0; W.wait = 60
if (!navigator.mediaDevices) Object.defineProperty(navigator, 'mediaDevices', { value: {} })
Object.assign(navigator.mediaDevices, {
  getUserMedia: async (c: any) => { W.asked++; W.last = JSON.stringify(c.video); await new Promise((r) => setTimeout(r, W.wait)); if (W.deny) throw new DOMException('no', W.deny); const v = Object.assign(document.createElement('canvas'), { width: 320, height: 240 }); const g = v.getContext('2d')!; g.fillRect(0, 0, 9, 9); const t = setInterval(() => { g.fillStyle = `hsl(${Date.now() % 360} 50% 50%)`; g.fillRect(0, 0, 320, 240) }, 60); const s = v.captureStream(); for (const k of s.getTracks()) { W.tracks.push(k); const stop = k.stop.bind(k); k.stop = () => { clearInterval(t); stop() } } return s },
  enumerateDevices: async () => { await new Promise((r) => setTimeout(r, 30)); return [{ kind: 'videoinput', deviceId: 'a' }, { kind: 'videoinput', deviceId: 'b' }] },
})
W.live = () => W.tracks.filter((t: any) => t.readyState === 'live').length
const reader = { detect: async () => { W.det = (W.det ?? 0) + 1; await new Promise((r) => setTimeout(r, W.slow ?? 0)); return W.code ? [{ rawValue: W.code, format: 'qr_code', boundingBox: { x: 100, y: 60, width: 100, height: 100 } }] : [] } }
/** On from the start, in a dialog that comes and goes. */
export function Cam() {
  const [open, set] = useState(false); const [, t] = useState(0); const [facing, face] = useState<any>('environment'); const [on, act] = useState(true); const [dis, d] = useState(false)
  Object.assign(W, { set, face, act, dis: d }); useEffect(() => { if (!W.busy) return; const i = setInterval(() => t((n) => n + 1), 100); return () => clearInterval(i) }, [open])
  return <><GlassButton onClick={() => set(true)}>Scan</GlassButton><GlassDialog open={open} onOpenChange={set}><GlassDialogContent><GlassDialogTitle>Scan</GlassDialogTitle><GlassBarcodeScanner active={on} onActiveChange={(a) => { call('active')(a); act(a) }} disabled={dis} facing={facing} constraints={{ frameRate: 30 }} continuous={!!W.go} detector={async () => { await new Promise((r) => setTimeout(r, 20)); return reader }} onScan={(c) => { call('scan')(c); if (W.shut) set(false) }} onProblem={call('problem')} /></GlassDialogContent></GlassDialog></>
}
/** Points in a dialog, and a picture that comes late. */
export function Points() {
  const [n, s] = useState(0); W.more = () => s((v) => v + 1); const [open, set] = useState<string | null>(null); W.openAt = set
  return <GlassDialog defaultOpen onOpenChange={call('dialog')}><GlassDialogContent><GlassDialogTitle>Boat</GlassDialogTitle><GlassHotspots className="mt-3"><div className="h-40 w-full rounded-xl bg-sky-500" />{['Sail', 'Hull', 'Mast'].filter((_, i) => n < 1 || i).map((l, i) => <GlassHotspot key={l} x={20 + 25 * i} y={50} label={l} open={open === l} onOpenChange={(o) => { call('spot')(l + o); set(o ? l : null) }}><p>{l} {n}</p><button>In {l}</button></GlassHotspot>)}</GlassHotspots></GlassDialogContent></GlassDialog>
}
/** The numbers come every 100 ms, as from a server that is asked again and again, while one reads. */
export function Live() {
  const [n, s] = useState(0); useEffect(() => { const i = setInterval(() => s((v) => v + 1), 100); return () => clearInterval(i) }, []); W.stop = () => s(-1e9)
  const day = (i: number) => new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10)
  return <div className="grid w-[600px] gap-6"><GlassTreemap aria-label="T" height={160} data={[{ label: 'A', value: 40 + (n % 5) }, { label: 'B', value: 30 }, { label: 'C', value: 20 }]} onActiveChange={call('tree')} />
    <GlassHeatmap aria-label="H" rows={['x', 'y']} columns={['1', '2', '3']} data={[[1, 2, n % 7], [4, 5, 6]]} onActiveChange={call('heat')} />
    <GlassHeatmapDays aria-label="D" data={Array.from({ length: 600 }, (_, i) => ({ date: day(i), value: i === 599 ? n % 9 : i % 8 }))} onActiveChange={call('days')} />
    <GlassTicket title="Now" details={[{ label: 'Left', value: String(n) }]} code="https://a.example/1" status={n % 40 < 20 ? 'valid' : 'used'} /></div>
}
