import { useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const w = globalThis as any
const say = (x: unknown) => { (w.said ??= []).push(x) }
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
/** A file that was just chosen, the page's own example. */
export const Chosen = () => { const [file, set] = useState<File | null>(null); const [p, page] = useState(1); return <><input type="file" aria-label="File" onChange={(e) => set(e.target.files![0])} /><output>{p}</output><GlassPdfViewer src={file} onPageChange={page} onError={(e) => say(String(e))} load={async ({ src, password }) => { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ data: await src.arrayBuffer(), password }).promise }} /></> }
/** Bytes that a fetch gave. */
export const Bytes = () => { const [b, set] = useState<ArrayBuffer | null>(null); return <><button onClick={async () => set(await (await fetch('/guide.pdf')).arrayBuffer())}>get</button><GlassPdfViewer src={b} onError={(e) => say(String(e))} load={async ({ src }) => { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ data: src }).promise }} /></> }
export const Dialog = () => <GlassDialog><GlassDialogTrigger>Read it</GlassDialogTrigger><GlassDialogContent className="w-[600px] max-w-full"><GlassDialogTitle>The guide</GlassDialogTitle><GlassPdfViewer src="/guide.pdf" load={openPdf} className="h-96" defaultPage={3} onPageChange={say} /></GlassDialogContent></GlassDialog>
export const Hidden = () => { const [t, set] = useState('a'); const [page, setPage] = useState(1); w.page = setPage; return <><GlassTabs options={[{ value: 'a', label: 'Notes' }, { value: 'b', label: 'Paper' }]} value={t} onValueChange={set} /><output>{page}</output><div style={{ display: t === 'b' ? 'block' : 'none' }}><GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(p) => { say(p); setPage(p) }} className="h-96" /></div></> }
/** The parent keeps page and file in the address: both go through a router that answers late. */
export const Late = () => { const [page, set] = useState(1); return <><output>{page}</output><GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(p) => { say(p); setTimeout(set, 250, p) }} className="h-96" /></> }
export const Late80 = () => { const [page, set] = useState(1); w.page = set; return <><output>{page}</output><GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(p) => { say(p); setTimeout(set, 80, p) }} className="h-96" /></> }
export const Prompt = () => { const [page, set] = useState(1); w.page = set; return <><output>{page}</output><GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(p) => { say(p); set(p) }} className="h-96" /></> }
export const Refuses = () => { const [page, set] = useState(1); w.page = set; return <><output>{page}</output><GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(p) => { say(p) }} className="h-96" /></> }
