import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'
const W = window as any
const say = (n: string) => (...a: any[]) => { (W[n] ??= []).push(a[0]) }
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
export const Guide = () => <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[36rem]" onPageChange={say('page')} onZoomChange={say('zoom')} onLoad={(d) => say('load')(d.numPages)} />
export const Own = () => { const [page, setPage] = useState(1); const [zoom, setZoom] = useState<any>('page'); W.setPage = setPage; return <div className="w-[40rem]"><GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(n) => { say('page')(n); setPage(n) }} zoom={zoom} onZoomChange={(z) => { say('zoom')(z); setZoom(z) }} minZoom={0.5} maxZoom={2} actions={<GlassToolbarGroup><GlassToolbarButton aria-label="Download" onClick={say('down')}>D</GlassToolbarButton></GlassToolbarGroup>} /><output>{page}</output></div> }
export const Chosen = () => { const [file, setFile] = useState<any>(null); return <div><input type="file" onChange={(e) => setFile(e.target.files![0])} /><GlassPdfViewer src={file as File | null} controls={false} onError={say('err')} load={async ({ src, password, signal }) => { W.signal = signal; const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ data: await (src as File).arrayBuffer(), password }).promise }} /></div> }
