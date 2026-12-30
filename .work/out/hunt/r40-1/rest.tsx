import { useState } from 'react'
import { GlassPdfViewer } from '@/components/liquid-glass/glass-pdf-viewer'
const w = (typeof window === 'undefined' ? {} : window) as any
async function openPdf({ src, password }: any) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
const one = async (r: any) => { const d = await openPdf(r); return new Proxy(d, { get: (t: any, k) => (k === 'numPages' ? 1 : typeof t[k] === 'function' ? t[k].bind(t) : t[k]) }) }
export const One = () => <main className="p-4"><GlassPdfViewer src="/guide.pdf" load={one as any} aria-label="p" onPageChange={(n) => (w.n = n)} /></main>
export const Find = () => { const [on, set] = useState(true); w.on = set; return <main className="p-4"><div style={{ display: on ? undefined : 'none' }}><GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="p" /></div></main> }
