// classes: h-[36rem] max-w-lg flex h-96 flex-col gap-4 overflow-y-auto
import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
export { default as Basic } from '@/docs/demos/glass-pdf-viewer-basic'
export { default as Actions } from '@/docs/demos/glass-pdf-viewer-actions'
export { default as Contents } from '@/docs/demos/glass-pdf-viewer-contents'
const w = () => (typeof window === 'undefined' ? {} : window) as any
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
export const Usage = () => <GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="The guide" className="h-[36rem]" />
const C = ({ c }: { c?: string }) => <div className="flex h-96 flex-col gap-4 overflow-y-auto"><p>{"Please read the guide first. ".repeat(20)}</p><GlassPdfViewer id="v" src="/guide.pdf" load={openPdf} className={c} /><p>{"And then sign. ".repeat(60)}</p></div>
export const Column = () => <C />
export const Shrink = () => <C c="shrink-0" />
export const File_ = () => {
  const [file, setFile] = useState<File | null>(null)
  return <><input type="file" id="f" onChange={(e) => setFile(e.target.files![0])} /><button onClick={() => setFile(null)}>None</button><GlassPdfViewer
    src={file}
    load={async ({ src, password, signal }) => {
      (w().log ??= []).push([src.name, password ?? null]); signal.addEventListener('abort', () => w().log.push('abort ' + src.name))
      const pdf = await import('pdfjs-dist')
      pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
      return pdf.getDocument({ data: await src.arrayBuffer(), password }).promise
    }} onLoad={(d: any) => { w().n = d.numPages; d.getMetadata().then((m: any) => (w().title = m.info.Title)); d.getOutline().then((o: any) => (w().outline = o)) }} onError={(e) => (w().err = String(e))} onPageChange={(n) => (w().page = n)} onZoomChange={(z) => (w().zoom = z)} /></>
}
export const Mine = () => <GlassPdfViewer src="/guide.pdf" load={openPdf} defaultPage={3} defaultZoom={0.5} minZoom={0.4} maxZoom={1.2} locale="ar-EG" labels={{ next: 'Weiter', of: (n) => `von ${n}`, find: 'Suchen', noMatch: 'Nichts' }} onZoomChange={(z) => (w().zoom = z)} />
export const Bare = () => <GlassPdfViewer src="/guide.pdf" load={openPdf} controls={false} className="aspect-square max-w-lg" />
