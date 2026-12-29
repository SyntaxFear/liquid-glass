import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...v: any[]) => void w.log.push(v)
const doc = (pages: number): GlassPdfDocument => ({
  numPages: pages,
  getPage: async () => ({ getViewport: ({ scale }: any) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }), render: ({ canvas }: any) => { const g = canvas.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [{ str: 'harbour boats', transform: [16, 0, 0, 16, 40, 500], width: 100, height: 16 }], styles: {} }), getAnnotations: async () => [], cleanup() {} }),
  getOutline: async () => null, getDestination: async () => null, destroy: async () => {}, getPageIndex: async (r: any) => r.num - 1,
}) as any
const load = async () => doc(5)
const View = ({ shut }: any) => { const [n, set] = useState(1); return <><p>Page {n}</p><GlassPdfViewer src="a" load={load} aria-label="Guide" className="h-96" page={n} onPageChange={(v) => { flushSync(() => set(v)); say('page', v); if (v === 4) shut?.() }} onZoomChange={(z) => say('zoom', z)} onLoad={(d) => say('load', d.numPages)} /></> }
export const Page = () => <main className="p-4"><View /><GlassButton>after</GlassButton></main>
export const Held = () => { const [o, set] = useState(false); return <main className="p-4"><GlassDialog open={o} onOpenChange={set}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Guide</GlassDialogTitle><View shut={() => flushSync(() => set(false))} /></GlassDialogContent></GlassDialog></main> }
