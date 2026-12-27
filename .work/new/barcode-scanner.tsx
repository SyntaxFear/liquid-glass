import { StrictMode, useEffect, useState } from 'react'

import { GlassBarcodeScanner, type GlassBarcodeDetector, type GlassBarcodeScannerProps } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'

// No scene opens a camera: the picture is a canvas, and `navigator.mediaDevices` is the test's. What the reader sees is in
// `window.codes`, as places in a picture of 640 × 480.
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
const told: GlassBarcodeScannerProps = { onScan: (code) => log('codes_read', code), onActiveChange: (on) => log('active', on), onProblem: (problem) => log('problems', problem) }

export const Basic = () => <GlassBarcodeScanner {...told} detector={reader} className="w-96" />
export const Many = () => <GlassBarcodeScanner {...told} detector={reader} continuous className="w-96" />
export const Empty = () => <GlassBarcodeScanner manual={false} className="w-96" />
export const Long = () => <GlassBarcodeScanner {...told} detector={reader} className="w-72" labels={{ title: 'Donaudampfschifffahrtsgesellschaftskapitänsmütze', about: 'Die Kamera beginnt, sobald Sie drücken, und geht danach wieder aus.', start: 'Kamera jetzt einschalten', hint: 'Halten Sie einen Strichcode in den Rahmen in der Mitte', type: 'Oder geben Sie den Code von Hand ein', denied: 'Der Zugriff auf die Kamera wurde nicht erlaubt', instead: 'Sie können den Code auch von Hand eingeben, wenn das nicht geht.' }} />
export const Own = () => <GlassBarcodeScanner {...told} className="w-96" />
export const Stream = () => {
  const [stream, set] = useState<MediaStream>()
  useEffect(() => set(room()), [])
  return stream ? <GlassBarcodeScanner {...told} detector={async () => (log('asked', 1), reader)} stream={stream} continuous className="h-80 w-full max-w-md" manual={false} /> : null
}
export const Refusing = () => <GlassBarcodeScanner {...told} active detector={reader} className="w-96" />
export const Kept = () => {
  const [on, set] = useState(false)
  const [off, setOff] = useState(false)
  w().set = set
  w().off = setOff
  return <GlassBarcodeScanner {...told} active={on} onActiveChange={(next) => (log('active', next), set(next))} disabled={off} detector={reader} className="w-96" />
}
export const InForm = () => {
  const [off, set] = useState(false)
  w().turn = set
  return (
    <form onSubmit={(event) => (event.preventDefault(), log('sent', 1))}>
      <fieldset disabled={off}>
        <GlassBarcodeScanner {...told} detector={reader} className="w-96" />
      </fieldset>
      <GlassButton type="submit">Send</GlassButton>
    </form>
  )
}
export const Strict = () => (
  <StrictMode>
    <GlassBarcodeScanner {...told} defaultActive detector={reader} className="w-96" />
  </StrictMode>
)
export const InDialog = () => {
  const [open, set] = useState(false)
  w().open = open
  return (
    <>
      <GlassButton onClick={() => set(true)}>Open</GlassButton>
      <GlassDialog open={open} onOpenChange={set}>
        <GlassDialogContent>
          <GlassDialogTitle>Scan</GlassDialogTitle>
          <GlassBarcodeScanner {...told} defaultActive detector={reader} onScan={(code) => (log('codes_read', code), set(false))} />
        </GlassDialogContent>
      </GlassDialog>
    </>
  )
}
