import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose, GlassDialogFooter, GlassDialogDescription } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'

async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="1200" height="800" fill="${c}"/><circle cx="600" cy="400" r="200" fill="#fff"/></svg>`)}`
const text = (words: string) => `data:text/plain,${encodeURIComponent(words)}`
type Doc = GlassQuickLookFile & { id: number; slow?: boolean }
const store: Doc[] = [
  { id: 1, name: 'Harbour at dawn.svg', size: 248000, src: pic('#f6b38b') },
  { id: 2, name: 'Contract 2027.pdf', size: 48000, src: './guide.pdf' },
  { id: 3, name: 'Meeting notes.txt', size: 9000, src: text('Notes\n' + Array.from({ length: 300 }, (_, i) => `Line ${i} of what was said`).join('\n')) },
  { id: 4, name: 'costs.csv', size: 400, src: text('a,b\n1,2') },
  { id: 5, name: 'A very long name of a file that somebody has given it, final, final version 3.docx', size: 1200000, src: './files/x.docx' },
]
let server = store
/** Every answer is made of new objects, as JSON is. */
const list = () => new Promise<Doc[]>((d) => setTimeout(() => d(JSON.parse(JSON.stringify(server))), 700))
const slowFile = ({ signal, progress }: any) => new Promise<Blob>((done, fail) => { let n = 0; const t = setInterval(() => { progress(++n / 20); if (n === 20) { clearInterval(t); done(new Blob(['x'])) } }, 100); signal.addEventListener('abort', () => { clearInterval(t); fail(signal.reason) }) })

export function Drive() {
  const [files, setFiles] = useState<Doc[] | null>(null)
  const [q, setQ] = useState('')
  const [read, setRead] = useState<Doc | null>(null)
  const [log, setLog] = useState<string[]>([])
  const say = (s: string) => setLog((l) => [...l, s])
  useEffect(() => { const go = () => void list().then(setFiles); go(); const t = setInterval(go, 1500); return () => clearInterval(t) }, [])
  const shown = files?.filter((f) => f.name.toLowerCase().includes(q.toLowerCase())) ?? []
  const remove = (f: Doc) => { server = server.filter((x) => x.id !== f.id); setFiles((now) => now?.filter((x) => x.id !== f.id) ?? null); toast(`${f.name} deleted`, { action: { label: 'Undo', onAction: () => { server = store; void list().then(setFiles) } } }) }
  return (
    <div className="mx-auto max-w-2xl pb-20 text-neutral-900 dark:text-white">
      <GlassScrollProgress />
      <GlassToaster />
      <GlassPageHeader title="Files" description="Harbour project" actions={<GlassSoftButton size="lg">Share</GlassSoftButton>}><GlassInput aria-label="Search" placeholder="Search" value={q} onValueChange={setQ} className="w-full" /></GlassPageHeader>
      <p data-out="" className="text-xs break-all">{log.join(' · ')}</p>
      {!files ? <GlassSkeleton className="mt-4 h-72 w-full" /> : (
        <GlassQuickLook files={shown} onIndexChange={(i) => say(`at ${i}`)} onOpenChange={(o) => say(o ? 'open' : 'shut')} actions={(file) => (<>
          <GlassDownloadButton variant="soft" size="lg" iconOnly label={`Download ${file.name}`} filename={file.name} onDownload={slowFile} onDownloaded={() => say(`got ${file.name}`)} />
          <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.name}`} onClick={() => remove(file as Doc)}><Glyph name="trash" /></GlassSoftButton>
        </>)}>
          <GlassItemGroup className="mt-4">
            {shown.map((file, i) => (
              <GlassItem key={file.id} asChild title={file.name} meta={formatFileSize(file.size ?? 0, 'en')} media={<GlassFileThumb file={file} />} actions={<>
                {file.name.endsWith('.pdf') && <GlassSoftButton size="sm" onClick={() => setRead(file)}>Read</GlassSoftButton>}
                <GlassDownloadButton variant="soft" iconOnly label={`Download ${file.name}`} filename={file.name} onDownload={slowFile} onDownloaded={() => { say(`got ${file.id}`); toast.success(`${file.name} is there`) }} /></>}>
                <GlassQuickLookItem index={i} />
              </GlassItem>
            ))}
          </GlassItemGroup>
          {!shown.length && <p className="p-6 text-center">Nothing found</p>}
        </GlassQuickLook>
      )}
      <GlassDialog open={!!read} onOpenChange={(o) => !o && setRead(null)}>
        <GlassDialogContent className="w-[min(52rem,calc(100%-1rem))]">
          <GlassDialogTitle>{read?.name}</GlassDialogTitle>
          <GlassPdfViewer src={read?.src as string ?? null} load={openPdf} aria-label={read?.name} className="h-[60dvh]" onPageChange={(p) => say(`p${p}`)} actions={<GlassToolbarButton label="Print" icon={<Glyph name="file" />} />} />
          <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => say('signed')}>Sign</GlassDialogClose></GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <article className="mt-10 space-y-4 text-[15px] leading-7">{Array.from({ length: 12 }, (_, i) => <p key={i}>What this folder is for, part {i + 1}. Everything about the harbour lies here, from the first drawings to the letters, and whoever works on it finds it in one place. Please keep the names as they are.</p>)}</article>
    </div>
  )
}
