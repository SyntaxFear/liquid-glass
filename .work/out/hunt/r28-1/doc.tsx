import { useMemo, useRef, useState } from 'react'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = () => window as any
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
const chapters = ['Cover', 'What is in it', 'The harbour', 'The old streets', 'Boats and prices', 'Where to eat']
export function Review() {
  const [file, setFile] = useState('/guide.pdf')
  const [page, setPage] = useState(1)
  const [notes, setNotes] = useState<{ page: number; text: string }[]>([])
  const [write, setWrite] = useState(false)
  const [done, setDone] = useState<'no' | 'pending' | 'done'>('no')
  const [full, setFull] = useState(false)
  w().s = { page, notes, file, full, done }
  const options = useMemo(() => chapters.map((label, i) => ({ value: String(i + 1), label, trailing: String(i + 1) })), [])
  const reader = (cls: string) => <GlassPdfViewer src={file} load={openPdf} page={page} onPageChange={setPage} aria-label="Five days in Harbour Town" className={cls} actions={<GlassToolbarButton label="Full" icon={<Glyph name="plus" />} onClick={() => setFull(!full)} />} />
  return (
    <main className="relative mx-auto min-h-screen max-w-6xl px-4 pb-20">
      <GlassToaster />
      <GlassPageHeader title="Guide" description="For you to look through until Friday." actions={<GlassSoftButton size="lg" variant="solid" onClick={() => { setDone('pending'); setTimeout(() => setDone('done'), 900) }}>Approve</GlassSoftButton>} />
      {done !== 'no' ? <GlassResultPage autoFocus kind={done} title={done === 'done' ? 'Approved' : 'One moment'} details={undefined} actions={done === 'done' && <GlassResultPageAction onClick={() => setDone('no')}>Read it again</GlassResultPageAction>}>{done === 'done' ? `With ${notes.length} notes.` : 'We tell the others.'}</GlassResultPage> : (
        <div className="flex flex-col gap-4">
          <GlassTabs aria-label="File" value={file} onValueChange={(f) => { setFile(f); setPage(1) }} options={[{ value: '/guide.pdf', label: 'Version 2' }, { value: '/guide.pdf?v=1', label: 'Version 1' }]} />
          <div className="flex flex-col gap-4 md:flex-row">
            <GlassListbox aria-label="Chapters" options={options} value={String(page)} onValueChange={(v) => setPage(Number(v))} className="w-full md:w-56" />
            {reader('h-[34rem] md:flex-1 min-w-0')}
          </div>
          <ul id="notes">{notes.map((n, i) => <li key={i}><button onClick={() => setPage(n.page)}>{n.page}: {n.text}</button></li>)}</ul>
        </div>)}
      {done === 'no' && <GlassRadialMenu className="fixed! end-5 bottom-5 z-30" label="Mark" items={[{ label: 'Note', icon: <Glyph name="plus" />, onSelect: () => setWrite(true) }, { label: 'Fine', icon: <Glyph name="check" />, onSelect: () => { setNotes((n) => [...n, { page, text: 'Fine' }]); toast('Marked as fine') } }, { label: 'Clear', icon: <Glyph name="trash" />, disabled: !notes.length, onSelect: () => setNotes([]) }]} />}
      <GlassSheet open={write} onOpenChange={setWrite}><GlassSheetContent><GlassSheetTitle>{`Note on page ${page}`}</GlassSheetTitle><GlassForm onSubmit={({ text }: { text: string }) => { setNotes((n) => [...n, { page, text }]); setWrite(false) }}><GlassSheetBody><GlassField name="text"><GlassFieldLabel>Words</GlassFieldLabel><GlassInput required className="w-full" /></GlassField></GlassSheetBody><GlassFormSubmit>Keep</GlassFormSubmit></GlassForm></GlassSheetContent></GlassSheet>
    </main>
  )
}
