import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton, GlassToolbarGroup } from '@/components/liquid-glass/glass-toolbar'
import Actions from '@/docs/demos/glass-pdf-viewer-actions'
import Contents from '@/docs/demos/glass-pdf-viewer-contents'
const W = window as any
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const log = (k: string) => (a: any) => { (W[k] ??= []).push(a) }
export function Ends() {
  const [o, set] = useState<any>({}); W.set = (n: any) => set((w: any) => ({ ...w, ...n }))
  return <GlassPdfViewer id="v" data-x="1" src="/guide.pdf" load={openPdf} onLoad={log('load')} onError={log('error')} onZoomChange={log('zoom')} onPageChange={log('page')} aria-label="The guide" className="h-[36rem]" {...o} />
}
export function File() {
  const [file, set] = useState<any>(null)
  return <div><input type="file" onChange={(e) => set(e.target.files?.[0] ?? null)} /><GlassPdfViewer src={file as Blob | null} load={async ({ src, password }) => {
    const pdf = await import('pdfjs-dist')
    pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
    return pdf.getDocument({ data: await src.arrayBuffer(), password }).promise
  }} /></div>
}
export const Demos = () => <div className="flex flex-col gap-8"><Actions /><Contents /></div>
export const Acts = () => <div className="w-[340px]"><GlassPdfViewer src="/guide.pdf" load={openPdf} actions={<GlassToolbarGroup label="Paper"><GlassToolbarButton label="Print" icon={<b>P</b>} onSelect={() => log('print')(1)} /><GlassToolbarButton label="Mail" icon={<b>M</b>} onSelect={() => log('mail')(1)} /></GlassToolbarGroup>} /></div>
