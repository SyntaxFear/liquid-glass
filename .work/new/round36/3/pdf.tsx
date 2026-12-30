import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
const w = () => window as any
const log = (...a: unknown[]) => (w().log ??= []).push(a.join(' '))
const docOf = (src: string): GlassPdfDocument => ({ numPages: src === 'A' ? 12 : 3, getPage: async (n) => ({
  getViewport: ({ scale }) => ({ width: 600 * scale, height: 800 * scale, transform: [scale, 0, 0, -scale, 0, 800 * scale] }),
  render: ({ canvas, viewport }: any) => { const c = canvas.getContext('2d'), k = viewport.width / 600; c.fillStyle = '#fff'; c.fillRect(0, 0, canvas.width, canvas.height); c.fillStyle = '#111'; c.font = `${20 * k}px sans-serif`; c.fillText(`The harbour guide, ${src} sheet ${n}`, 60 * k, 100 * k); return { promise: Promise.resolve(), cancel() {} } },
  getTextContent: async () => { const c = document.createElement('canvas').getContext('2d')!; c.font = '20px sans-serif'; const str = `The harbour guide, ${src} sheet ${n}`; return { items: [{ str, transform: [20, 0, 0, 20, 60, 700], width: c.measureText(str).width, fontName: 'f', hasEOL: true, dir: 'ltr' }], styles: {} } } }) })
const load = async ({ src, signal }: { src: string; signal: AbortSignal }) => { await new Promise((r) => setTimeout(r, src === 'B' ? 300 : 80)); log('load', src, signal.aborted); return docOf(src) }
export const Pdf = () => { const [src, setSrc] = useState<string | null>('A'), [there, put] = useState(true), [cls, set] = useState(''), [page, setPage] = useState(1); if (typeof window !== 'undefined') Object.assign(w(), { setSrc, put, set, setPage })
  return <div className={`flex gap-6 p-6 ${cls}`}>{there && <div id="one" className="w-[560px]"><GlassPdfViewer src={src} load={load} aria-label="One" onPageChange={(p) => log('one', p)} onZoomChange={(z) => log('zoom', z)} onLoad={() => log('loaded')} /></div>}<div id="two" className="w-[560px]"><GlassPdfViewer src="A" load={load} aria-label="Two" page={page} onPageChange={(p) => { log('two', p); setPage(p) }} /></div></div> }
export const Used = () => <div className="tracking-widest uppercase italic font-black hidden" />
