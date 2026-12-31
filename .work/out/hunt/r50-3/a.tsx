import { useEffect, useRef, useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle, GlassPopoverClose} from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { createPopoverController } from '@ui-sdk/react/popover'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const boat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="#7ab8e8"/><rect y="520" width="1200" height="280" fill="#1f5f86"/><path d="M700 90v420H420z" fill="#fff"/><path d="M350 540h560l-90 110H430z" fill="#7a3b1c"/></svg>')}`

export const Usage = () => (
  <GlassHotspots aria-label="Parts of the boat">
    <img src={boat} width={1200} height={800} alt="A sailing boat by the shore" className="h-auto w-full" />
    <GlassHotspot x={59} y={42} label="Sail">
      <GlassPopoverTitle>Sail</GlassPopoverTitle>
      <GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription>
    </GlassHotspot>
  </GlassHotspots>
)
export const Shop = () => {
  const [open, setOpen] = useState(false)
  const [c] = useState(() => { try { return createPopoverController() } catch (e) { log('ctl', e); return undefined } })
  const [cart, setCart] = useState(0)
  return (
    <div className="space-y-4">
      <div className="flex gap-3"><GlassButton onClick={() => setOpen((o) => !o)}>Show the hull</GlassButton><GlassButton onClick={() => c?.open?.()}>Show the flag</GlassButton><span>Cart {cart}</span></div>
      <GlassHotspots aria-label="Parts of the boat" className="max-w-xl">
        <img src={boat} width={1200} height={800} alt="A sailing boat by the shore" className="h-auto w-full" />
        <GlassHotspot x={50} y={74} label="Hull" mark={1} open={open} onOpenChange={(o) => (log('open', o), setOpen(o))} side="top" align="start" cardClassName="w-80">
          <GlassPopoverTitle>Hull</GlassPopoverTitle>
          <GlassPopoverDescription>Oak from Kakheti, 240 ₾ a board.</GlassPopoverDescription>
          <GlassInput aria-label="Boards" />
          <div className="flex gap-2"><GlassPopoverClose>Later</GlassPopoverClose><GlassButton onClick={() => (setCart((n) => n + 1), setOpen(false))}>Buy</GlassButton></div>
        </GlassHotspot>
        <GlassHotspot x={58} y={11} label="Flag" mark="B" controller={c} side="right" pulse={false}>
          <GlassPopoverTitle>Flag</GlassPopoverTitle>
        </GlassHotspot>
        <GlassHotspot x={100} y={100} label="Next room" mark="→" onClick={() => log('next')} />
        <GlassHotspot x={0} y={0} label="Off" disabled>text</GlassHotspot>
        <GlassHotspot x={20} y={80} label="Tinted" material="tinted" className="bg-[#0088ff]" side="left"><GlassPopoverTitle>Water</GlassPopoverTitle></GlassHotspot>
      </GlassHotspots>
    </div>
  )
}
const reader = { detect: async () => (w().codes ?? []).map(([rawValue, x, y, width, height]: any) => ({ rawValue, format: 'ean_13', boundingBox: { x, y, width, height } })) }
export function room() {
  const canvas = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), ctx = canvas.getContext('2d')!
  let n = 0
  const draw = () => { ctx.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`; ctx.fillRect(0, 0, 640, 480); for (const [, x, y, a, b] of w().codes ?? []) { ctx.fillStyle = '#111'; ctx.fillRect(x, y, a, b) } }
  draw(); const t = setInterval(draw, 50), s = canvas.captureStream(20)
  for (const track of s.getTracks()) { const stop = track.stop.bind(track); track.stop = () => { log('track stopped'); clearInterval(t); stop() } }
  return s
}
if (typeof window !== 'undefined') w().room = room
export const ScanUsage = () => { const [items, set] = useState<string[]>([]); return <div className="w-96"><GlassBarcodeScanner onScan={({ value, format, typed }) => { log('scan', value, format, typed); set((l) => [...l, value]) }} onProblem={(p) => log('problem', p)} onActiveChange={(a) => log('active', a)} /><ul>{items.map((i, n) => <li key={n}>{i}</li>)}</ul></div> }
export const ScanMany = () => <div className="w-96"><GlassBarcodeScanner continuous formats={['ean_13', 'ean_8']} detector={async () => (log('asked reader'), reader)} onActiveChange={(a) => log('active', a)} onScan={({ value }) => log('scan', value)} labels={{ hint: 'Halten', light: 'Licht' }} /></div>
export const ScanOne = () => { const [off, set] = useState(false); return <form onSubmit={(e) => (e.preventDefault(), log('sent'))} className="w-96"><GlassBarcodeScanner detector={reader} facing="user" constraints={{ frameRate: 5 }} disabled={off} onActiveChange={(a) => log('active', a)} onProblem={(p) => log('problem', p)} onScan={(c) => log('scan', c.value, c.format, c.typed)} /><GlassButton type="submit">Send</GlassButton><GlassButton onClick={() => set((o) => !o)}>Switch</GlassButton></form> }
export const ScanStream = () => { const [s, set] = useState<MediaStream>(); useEffect(() => set(room()), []); return s ? <div className="w-96"><GlassBarcodeScanner stream={s} detector={reader} onScan={(c) => log('scan', c.value)} /></div> : null }
export const ScanDialog = () => { const [v, set] = useState(''), [open, setOpen] = useState(false); return <div className="flex w-96 gap-2"><GlassInput aria-label="Number" value={v} onValueChange={set} /><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Scan</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Scan the parcel</GlassDialogTitle><GlassBarcodeScanner defaultActive manual={false} detector={reader} onScan={({ value }) => { set(value); setOpen(false) }} /></GlassDialogContent></GlassDialog></div> }

export const CalcUsage = () => { const [t, setTotal] = useState<number>(); return <div><p data-total>{t}</p><GlassCalculator onResult={(result, sum) => (log('result', result, sum), setTotal(result))} onValueChange={(v) => log('v', v)} /></div> }
export const CalcOwn = () => { const [v, set] = useState<number | null>(1290), [off, setOff] = useState(false); return <div className="space-y-3"><GlassNumberInput aria-label="Price" value={v} onValueChange={set} /><GlassButton onClick={() => set(45)}>45</GlassButton><GlassButton onClick={() => set(null)}>none</GlassButton><GlassButton onClick={() => setTimeout(() => setOff((o) => !o), 300)}>off</GlassButton><GlassCalculator value={v} onValueChange={(x) => (log('v', x), set(x))} onResult={(r, s) => log('result', r, s)} disabled={off} size="lg" labels={{ error: 'Geht nicht', calculator: 'Rechner' }} /></div> }
export const CalcDe = () => <div className="flex gap-4"><GlassCalculator locale="de-DE" size="sm" defaultValue={1234.5} /><GlassCalculator locale="ar-EG" size="sm" defaultValue={-1234.5} /><GlassCalculator className="h-120 w-full" /></div>
