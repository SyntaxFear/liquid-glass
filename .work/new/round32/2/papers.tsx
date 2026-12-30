import { useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassPdfViewer, type GlassPdfDocument, type GlassPdfZoom } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const paper = (pages: number, name: string): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => ({
    getViewport: ({ scale }) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }),
    render: ({ canvas, viewport }: any) => ({ promise: new Promise<void>((done) => setTimeout(() => { const g = canvas.getContext('2d')!; g.scale(viewport.width / 420, viewport.width / 420); g.fillStyle = '#111'; g.font = '30px sans-serif'; g.fillText(`${name} ${number}`, 40, 60); done() }, 5)), cancel() {} }),
    getTextContent: async () => ({ items: [{ str: `${name} ${number}`, transform: [30, 0, 0, 30, 40, 535], width: 150, fontName: 'a', hasEOL: true, dir: 'ltr' }], styles: {} }),
  }),
})
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 120)); const [name, n] = String(src).split(':'); return paper(Number(n), name) }
type S = { src: string; page: number; zoom: GlassPdfZoom; more?: any }
/** The page keeps all three: a search over many papers, each hit with its page and how it is to be seen. */
export const Held = () => {
  const [s, set] = useState<S>({ src: 'A:4', page: 1, zoom: 'width' })
  w.put = (n: Partial<S>) => flushSync(() => set((old) => ({ ...old, ...n })))
  w.now = s
  return <main className="p-4"><GlassPdfViewer src={s.src} load={load} page={s.page} zoom={s.zoom} onPageChange={(page) => { w.log.push('page ' + page); set((o) => ({ ...o, page })) }} onZoomChange={(zoom) => { w.log.push('zoom ' + zoom); set((o) => ({ ...o, zoom })) }} {...s.more} /></main>
}
/** The same in a sheet from below. */
export const InSheet = () => {
  const [s, set] = useState<S & { open: boolean }>({ src: 'A:4', page: 3, zoom: 'width', open: false })
  w.put = (n: any) => flushSync(() => set((old) => ({ ...old, ...n })))
  w.now = s
  return <main className="p-4"><button onClick={() => set((o) => ({ ...o, open: true }))}>open</button><GlassSheet open={s.open} onOpenChange={(open) => set((o) => ({ ...o, open }))}><GlassSheetContent><GlassSheetTitle>Paper</GlassSheetTitle><GlassSheetBody><GlassPdfViewer src={s.src} load={load} page={s.page} zoom={s.zoom} onPageChange={(page) => { w.log.push('page ' + page); set((o) => ({ ...o, page })) }} className="h-96" /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
}
