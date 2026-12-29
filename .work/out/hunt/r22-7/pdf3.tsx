import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
const w = () => window as any
const paper = (pages: number, name = 'Sheet'): GlassPdfDocument => ({
  numPages: pages,
  getPage: async (number) => ({
    getViewport: ({ scale }: any) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }),
    render: ({ canvas, viewport }: any) => { const g = canvas.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); g.scale(viewport.width / 420, viewport.width / 420); g.fillStyle = '#1c1d20'; g.font = '20px sans-serif'; g.fillText(`${name} ${number}`, 40, 60); return { promise: Promise.resolve(), cancel() {} } },
    getTextContent: async () => ({ items: [{ str: `${name} ${number}`, transform: [20, 0, 0, 20, 40, 535], width: 100, fontName: 'a', hasEOL: true, dir: 'ltr' }], styles: { a: { ascent: 0.9 } } }),
    getAnnotations: async () => [],
  }),
  getPageIndex: async (ref: any) => ref.num - 1,
  loadingTask: { destroy: async () => {} },
}) as any
const load = async ({ src }: any) => { await new Promise((r) => setTimeout(r, 60)); return paper(src === 'c' ? 2 : 12, src) }
export const Pick = () => { const [s, set] = useState('a'); return <div className="w-[600px]"><GlassPdfViewer src={s} load={load} aria-label="V" onPageChange={(p) => (w().page = p)} />{['a', 'b', 'c'].map((x) => <button key={x} type="button" onClick={() => set(x)}>file {x}</button>)}</div> }
export const Pick3 = () => { const [s, set] = useState('a'); return <div className="w-[600px]"><GlassPdfViewer src={s} defaultPage={3} load={load} aria-label="V" /><button type="button" onClick={() => set('b')}>file b</button></div> }
export const Emptied = () => { const [s, set] = useState<string | null>('a'); return <div className="w-[600px]"><GlassPdfViewer src={s} load={load} aria-label="V" /><button type="button" onClick={() => set(null)}>none</button><button type="button" onClick={() => set('b')}>file b</button></div> }
export const Two = () => <form onSubmit={(e) => { e.preventDefault(); w().sent = (w().sent ?? 0) + 1; w().data = [...new FormData(e.currentTarget)].length }} className="grid grid-cols-2 gap-4"><GlassPdfViewer src="a" load={load} aria-label="One" /><GlassPdfViewer src="b" load={load} aria-label="Two" /><button type="submit">Send</button><button type="reset">Reset</button></form>
export const Locked = () => <GlassPdfViewer src="a" aria-label="L" load={async ({ password }) => { await new Promise((r) => setTimeout(r, 60)); if (password !== 'x') throw Object.assign(new Error('l'), { name: 'PasswordException' }); return paper(3, 'L') }} />
export const Basic = () => <GlassPdfViewer src="a" load={load} aria-label="V" />
export const Held2 = () => { const [f, set] = useState({ s: 'a', page: 1 }); if (typeof window !== 'undefined') w().file = f; return <div className="w-[600px]"><GlassPdfViewer src={f.s} page={f.page} onPageChange={(page) => set((o) => ({ ...o, page }))} load={load} aria-label="V" /><button type="button" onClick={() => set({ s: 'b', page: 1 })}>b at 1</button><button type="button" onClick={() => set((o) => ({ ...o, s: 'c' }))}>only c</button></div> }
export const Buffer = () => { const [n, set] = useState(0); const [file] = useState(() => new File(['x'], 'a.pdf')); w().n = (w().n ?? 0); return <div className="w-[600px]"><GlassPdfViewer src={file} load={async ({ src }) => { w().n++; return load({ src: src.name }) }} aria-label="V" /><button type="button" onClick={() => set(n + 1)}>again {n}</button></div> }
