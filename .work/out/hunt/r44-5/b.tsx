import { lazy, startTransition, Suspense, use, useDeferredValue, useEffect, useRef, useState, type ReactNode } from 'react'
const w = window as any
const Q = new URLSearchParams(location.search)
const mode = Q.get('mode') ?? 'now'
const log = (name: string, v: unknown) => void (w[name] ??= []).push(v)
/** Work of the page that takes a while with each value. */
const Heavy = ({ of }: { of: unknown }) => { const ms = +(Q.get('heavy') ?? 0); const t = performance.now(); while (performance.now() - t < ms); return <i hidden data-heavy="">{JSON.stringify(of) ?? ''}</i> }
/** A value of the page's that is answered in the way of `mode`. */
function useLate<T>(first: T, name = 'said'): [T, (v: T) => void] {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  w['set_' + name] = set
  const put = (next: T) => { log(name, next); if (mode === 'frame') requestAnimationFrame(() => set(next)); else if (mode === 'trans') startTransition(() => set(next)); else if (/^late/.test(mode)) setTimeout(() => set(next), +mode.slice(4)); else set(next) }
  w['now_' + name] = mode === 'defer' ? d : v
  return [mode === 'defer' ? d : v, put]
}
const wait = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(() => r(v), ms))
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
/** No camera is asked for: a canvas stands in, and `navigator.mediaDevices` is replaced before anything is pressed. */
function room() {
  const c = document.createElement('canvas'); Object.assign(c, { width: 640, height: 480 }); const x = c.getContext('2d')!; let n = 0
  const draw = () => { x.fillStyle = `hsl(210 20% ${60 + (n++ % 5)}%)`; x.fillRect(0, 0, 640, 480); x.fillStyle = '#111'; for (const [, a, b, wd, h] of w.codes ?? []) x.fillRect(a, b, wd, h) }
  draw(); const t = setInterval(draw, 50); const s = c.captureStream(20)
  for (const k of s.getTracks()) { const stop = k.stop.bind(k); k.stop = () => (log('stopped', 1), clearInterval(t), stop()) }
  return s
}
Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => { log('asks', 1); if (w.wait) await wait(w.wait, 0); return room() }, enumerateDevices: async () => ['a', 'b'].map((deviceId) => ({ kind: 'videoinput', deviceId })) } })
const reader: GlassBarcodeDetector = { detect: async () => { if (w.slow) await wait(w.slow, 0); return (w.codes ?? []).map(([rawValue, x, y, width, height]: any) => ({ rawValue, format: 'qr_code', boundingBox: { x, y, width, height } })) } }
export const Scan = () => {
  const [v, set] = useLate(false, 'active'); const [on, show] = useState(true); w.show = show
  const [list, sl] = useState<string[]>([])
  return <div className="w-96">{on && <GlassBarcodeScanner active={v} onActiveChange={set} continuous={Q.has('cont')} detector={Q.has('fetch') ? () => wait(600, reader) : reader} onScan={(c) => { log('codes_read', c.value); sl((l) => [...l, c.value]) }} onProblem={(x) => log('problem', x)} />}<Heavy of={list} /><button>x</button></div>
}
