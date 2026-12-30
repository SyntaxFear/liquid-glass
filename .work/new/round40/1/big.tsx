import { useState } from 'react'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
const w = (typeof window === 'undefined' ? {} : window) as any
const tiles = (t: any) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${(t.x + t.y) % 2 ? '#dfe9d8' : '#e9e4d8'}" d="M0 0h256v256H0z"/></svg>`)}`
const P = [{ id: 'a', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' }, { id: 'b', label: 'City Park', lat: 41.712, lng: 44.78, detail: 'b' }, { id: 'c', label: 'Station', lat: 41.7215, lng: 44.7985, detail: 'c' }]
export const Map = () => { const [n, set] = useState(P); const [mz, z] = useState<any>({ minZoom: 3, maxZoom: 14 }); Object.assign(w, { places: (ids: string) => set(P.filter((p) => ids.includes(p.id))), z }); return <main className="p-4"><GlassMap aria-label="m" tiles={tiles} places={n} className="h-96" {...mz} onSelectedChange={(s) => (w.sel = s)} onValueCommit={(v) => (w.v = v)} /><div className="h-[900px]" /></main> }
const cols: any = [{ accessor: 'name', header: 'Trip' }, { accessor: 'n', header: 'N', align: 'end' }]
const R = (k: number) => Array.from({ length: k }, (_, i) => ({ id: `r${i}`, name: `Row ${i}`, n: i, children: i === k - 1 ? [{ id: 'x', name: 'Last inside', n: 1 }, { id: 'y', name: 'Very last', n: 2 }] : undefined }))
export const Tree = () => { const [d, set] = useState<any>(() => R(30)); Object.assign(w, { rows: (k: number) => set(R(k)), one: () => set([{ id: 'o', name: 'Only', n: 1 }]) }); return <main className="p-4"><GlassTreeTable aria-label="t" columns={cols} data={d} selectable className="max-h-80 max-w-md" onSelectedChange={(s) => (w.sel = s)} /><button>After</button></main> }
async function openPdf({ src, password }: any) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
export const Pdf = () => { const [p, set] = useState<any>({}); w.use = set; return <main className="p-4"><GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="p" className="max-w-lg" onPageChange={(n) => ((w.pages ??= []).push(n))} {...p} /></main> }
const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 300 200"><path fill="#2b7a99" d="M0 0h300v200H0z"/><path stroke="#fff" stroke-width="3" d="M0 50h300M0 100h300M0 150h300M100 0v200M200 0v200"/></svg>')}`
export const Mag = () => { const [p, set] = useState<any>({}); w.use = set; return <main className="p-4"><GlassMagnifier className="max-w-md" {...p}><img src={PIC} alt="x" /></GlassMagnifier><button>After</button></main> }
