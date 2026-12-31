import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
export const Real = () => { const [page, set] = useState(1); (window as any).page = page; return <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[36rem]" page={page} onPageChange={(n) => { ((window as any).pages ??= []).push(n); set(n) }} onZoomChange={(z) => { ((window as any).zooms ??= []).push(z) }} /> }
