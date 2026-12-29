import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest, type GlassPdfZoom } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import Actions from '@/docs/demos/glass-pdf-viewer-actions'
import Basic from '@/docs/demos/glass-pdf-viewer-basic'
import Contents from '@/docs/demos/glass-pdf-viewer-contents'
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
export const Reader = () => {
  const [doc, setDoc] = useState('guide'); const [there, setThere] = useState(true)
  const key = (d: string) => 'page-' + d
  const [page, setPage] = useState(() => Number(localStorage.getItem(key('guide')) ?? 1)); const [zoom, setZoom] = useState<GlassPdfZoom>('width'); const [n, setN] = useState(0)
  return <div className="mx-auto flex max-w-3xl flex-col gap-4"><h1 className="text-2xl font-bold">Travel papers</h1>
    <div className="flex flex-wrap items-center gap-3"><GlassTabs aria-label="Paper" size="sm" value={doc} onValueChange={(d) => { setDoc(d); setPage(Number(localStorage.getItem(key(d)) ?? 1)) }} options={[{ value: 'guide', label: 'Guide' }, { value: 'copy', label: 'Copy' }]} /><GlassButton size="sm" onClick={() => setPage(5)}>Prices</GlassButton><GlassButton size="sm" onClick={() => setThere(!there)}>Hide</GlassButton>
      <GlassDialog><GlassDialogTrigger asChild><GlassButton size="sm">Big</GlassButton></GlassDialogTrigger><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Guide</GlassDialogTitle><GlassPdfViewer src="/guide.pdf" load={openPdf} defaultPage={2} aria-label="Big" className="h-96" /></GlassDialogContent></GlassDialog></div>
    <p id="now">{doc} {page}/{n} {String(zoom)}</p>
    {there && <GlassPdfViewer src={doc === 'guide' ? '/guide.pdf' : '/guide.pdf?copy'} load={openPdf} page={page} onPageChange={(p) => { setPage(p); localStorage.setItem(key(doc), String(p)) }} zoom={zoom} onZoomChange={setZoom} onLoad={(d) => setN(d.numPages)} aria-label="Paper" className="h-[30rem]" />}<footer>Foot</footer></div>
}
export const Demos = () => <div className="flex flex-col gap-6"><Basic /><Actions /><Contents /></div>
