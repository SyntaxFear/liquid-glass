import { useEffect, useRef, useState } from 'react'
import { GlassBarcodeScanner, type GlassBarcodeDetector, type GlassBarcodeScannerProps } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const w = () => (typeof window === 'undefined' ? {} : window) as unknown as Record<string, any>
const log = (name: string, what: unknown) => ((w()[name] ??= []) as unknown[]).push(what)
const reader: GlassBarcodeDetector = {
  detect: async () => {
    w().looks = (w().looks ?? 0) + 1
    if (w().broken) throw new Error('broken')
    return (w().codes ?? []).map(([rawValue, x, y, width, height]: [string, number, number, number, number]) => ({ rawValue, format: 'qr_code', boundingBox: { x, y, width, height } }))
  },
}
/** A picture that moves: a grey room, and a square for each code. */
export function room() {
  const canvas = document.createElement('canvas')
  Object.assign(canvas, { width: 640, height: 480 })
  const ctx = canvas.getContext('2d')!
  let n = 0
  const draw = () => {
    ctx.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`
    ctx.fillRect(0, 0, 640, 480)
    for (const [, x, y, width, height] of w().codes ?? []) {
      ctx.fillStyle = '#fff'
      ctx.fillRect(x - 10, y - 10, width + 20, height + 20)
      ctx.fillStyle = '#111'
      for (let i = 0; i < 64; i++) if ((i * 7) % 3) ctx.fillRect(x + ((i % 8) * width) / 8, y + ((i >> 3) * height) / 8, width / 8, height / 8)
    }
  }
  draw()
  const timer = setInterval(draw, 50)
  const stream = canvas.captureStream(20)
  for (const track of stream.getTracks()) {
    const stop = track.stop.bind(track)
    track.stop = () => (log('stopped', track.id), clearInterval(timer), stop())
  }
  return stream
}
if (typeof window !== 'undefined') w().room = room
const useRoom = () => { const [s, set] = useState<MediaStream>(); useEffect(() => { set(room()) }, []); return s }
export function InDialog() {
  const stream = useRoom(), [open, setOpen] = useState(false), [code, setCode] = useState(''), [name, setName] = useState('')
  return <form onSubmit={(e) => { e.preventDefault(); log('sent', code) }}><GlassInput aria-label="Code" name="code" value={code} onValueChange={setCode} /><GlassButton type="button" onClick={() => setOpen(true)}>Scan</GlassButton><output id="o">{name}</output>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Scan it</GlassDialogTitle>
      <GlassBarcodeScanner defaultActive stream={stream} detector={reader} onActiveChange={(a) => log('active', a)} onScan={async ({ value }) => { log('scan', value); setCode(value); await wait(200); setName('Tea ' + value); setOpen(false) }} /></GlassDialogContent></GlassDialog></form>
}
export function Till() {
  const stream = useRoom(), [list, setList] = useState<Record<string, number>>({}), [busy, setBusy] = useState(false)
  return <div className="grid gap-4 sm:grid-cols-2"><GlassBarcodeScanner continuous stream={stream} detector={reader} onScan={async ({ value }) => { log('scan', value); setBusy(true); await wait(200); setBusy(false); setList((l) => ({ ...l, [value]: (l[value] ?? 0) + 1 })) }} />
    <ul id="o">{Object.entries(list).map(([k, n]) => <li key={k}>{k}x{n}</li>)}</ul>{busy ? 'Saving' : ''}</div>
}
const Pic = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="8" /></svg>
export function Desk() {
  const [on, setOn] = useState<string[]>(['mail']), [news, setNews] = useState(3), [err, setErr] = useState('')
  const start = async (id: string) => { log('opened', id); await wait(400); if (id === 'bad') { setErr('Could not open'); return } setOn((l) => [...new Set([...l, id])]) }
  return <div className="min-h-[1200px]"><button id="under" className="fixed bottom-4 left-0 h-12 w-24" onClick={() => log('undr', 1)}>page</button><p id="o">{on.join()} {err}</p>
    <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
      <GlassDockItem label="Mail" icon={<Pic />} badge={news} running={on.includes('mail')} onSelect={() => { log('opened', 'mail'); setNews(0) }} />
      {['notes', 'music', 'bad', 'maps', 'photos'].map((id) => <GlassDockItem key={id} label={id} icon={<Pic />} color="#1e6ef4" running={on.includes(id)} onSelect={() => start(id)} />)}
      <GlassDockSeparator /><GlassDockItem label="Off" icon={<Pic />} disabled onSelect={() => log('opened', 'off')} />
      <GlassDockItem label="Help" icon={<Pic />} asChild><a href="#help" /></GlassDockItem></GlassDock></div>
}
export function Call() {
  const [call, setCall] = useState<{ began: Date } | null>({ began: new Date() }), [m, setM] = useState(false), [h, setH] = useState(false), [s, setS] = useState(false), [level, setLevel] = useState(0), [st, setSt] = useState('')
  useEffect(() => { const t = setInterval(() => setLevel(Math.random()), 120); return () => clearInterval(t) }, [])
  const share = async (on: boolean) => { log('share', on); await wait(200); setS(on) }
  return <div className="relative h-[500px] overflow-hidden rounded-3xl bg-gradient-to-br from-amber-200 to-sky-700"><button id="film" className="absolute inset-0" onClick={() => log('flm', 1)} />
    {call ? <GlassCallControls startedAt={call.began} status={st} className="absolute inset-x-0 bottom-6">
      <GlassCallControl kind="microphone" pressed={m} onPressedChange={(v) => { log('mic', v); setM(v) }} level={level} shortcut="mod+d" />
      <GlassCallControl kind="camera" pressed={h} onPressedChange={setH} /><GlassCallControl kind="screen" pressed={s} onPressedChange={share} /><GlassCallControl kind="hand" disabled onPressedChange={() => log('hand', 1)} /><GlassCallControl kind="captions" onPressedChange={(v) => log('cap', v)} />
      <GlassCallAction kind="leave" onAction={async () => { log('leave', 1); setSt('Leaving…'); await wait(300); setCall(null) }} />
    </GlassCallControls> : <p id="over">Call over</p>}</div>
}
