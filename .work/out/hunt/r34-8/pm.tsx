import { Activity, StrictMode, useRef, useState } from 'react'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = window as any
const say = (...a: any[]) => { (w.log ??= []).push(a) }
const paper = (n: number): any => ({ numPages: n, getPage: async (k: number) => ({ getViewport: ({ scale }: any) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }), render: ({ canvas }: any) => { const g = canvas.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 9999, 9999); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [{ str: 'Sheet ' + k, transform: [20, 0, 0, 20, 40, 500], width: 80, fontName: 'a', hasEOL: true, dir: 'ltr' }], styles: { a: { ascent: 0.9 } } }), getAnnotations: async () => [] }), getPageIndex: async () => 0, loadingTask: { destroy() {} } })
const load = async ({ src }: any) => { say('load', src); await new Promise((r) => setTimeout(r, 60)); if (src === 'bad' && !w.good) throw new Error('bad'); return paper(src === 'b' ? 4 : 12) }
export const Pdf = () => { const [s, set] = useState<any>({ src: 'a', on: true, ctl: false }); const [page, go] = useState(1); w.set = (x: any) => set((o: any) => ({ ...o, ...x })); w.go = go; w.page = page
  return <main className="p-3"><Activity mode={s.on ? 'visible' : 'hidden'}><GlassPdfViewer src={s.src} load={load} defaultPage={s.def} onError={() => say('err')} {...(s.ctl ? { page, onPageChange: (p: number) => { say('page', p); go(p) } } : { onPageChange: (p: number) => say('page', p) })} /></Activity></main> }
const places = [{ id: 'l', label: 'Lisbon', lat: 38.72, lng: -9.14 }, { id: 'p', label: 'Porto', lat: 41.15, lng: -8.61 }]
const tile = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="#cde"/></svg>')}`
export const Map1 = () => { const [s, set] = useState<any>({ on: true, ctl: false }); const [v, go] = useState<any>({ lat: 38.72, lng: -9.14, zoom: 10 }); const ref = useRef<any>(null); w.set = (x: any) => set((o: any) => ({ ...o, ...x })); w.go = go; w.ref = ref
  return <main className="p-3"><Activity mode={s.on ? 'visible' : 'hidden'}><GlassMap ref={ref} {...({ tiles: tile, places, markers: places } as any)} {...(s.ctl ? { value: v } : {})} onValueChange={(x: any) => { w.view = x; if (s.ctl) go(x) }} onValueCommit={(x: any) => say('commit', x)} /></Activity></main> }
export const Pads = () => { const [v, set] = useState('123456789012345'); w.v = v; return <main className="w-80 p-4"><GlassNumberKeypad aria-label="pad" value={v} onValueChange={set} maxLength={40} /><output>{v}</output></main> }
export const Ask = () => { const [on, set] = useState(true); w.set = set; return <main className="w-96 p-4"><Activity mode={on ? 'visible' : 'hidden'}><GlassCoupon {...({ value: undefined, onApply: async (c: string) => { say('apply', c); await new Promise((r) => setTimeout(r, 500)); if (c === 'NO') throw new Error('Not known') } } as any)} code="SUMMER" /></Activity></main> }
