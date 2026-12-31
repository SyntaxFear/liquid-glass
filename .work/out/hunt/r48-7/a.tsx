import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassStepper, GlassStepperPanel, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const Dot = () => <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>
const parts = ['Getting there', 'Where to sleep', 'What to pack', 'The weather', 'Coming home']

/** An app of two pages: a list, and a trip one can rename, share, and go about in by its headings. */
export function Trip() {
  const [page, setPage] = useState('list'); const [name, setName] = useState('Svaneti'); const [edit, setEdit] = useState(false)
  if (page === 'list') return <main className="h-[120vh] w-full"><GlassPageHeader title="Trips" /><GlassButton onClick={() => setPage('trip')}>{name}</GlassButton></main>
  return <main className="w-full bg-white dark:bg-black dark:text-white">
    <GlassPageHeader
      title={<GlassEditableText label="Trip name" value={name} editing={edit} onEditingChange={(e) => { log('editing', e); setEdit(e) }} onValueChange={(v) => { log('name', v); setName(v) }} />}
      description="Six days on foot."
      back={<GlassPageHeaderBack asChild><button onClick={() => setPage('list')}>Trips</button></GlassPageHeaderBack>}
      actions={<>
        <ShareTrip name={name} />
        <GlassDropdownMenu><GlassDropdownMenuTrigger asChild><GlassSoftButton size="lg" iconOnly aria-label="More"><Dot /></GlassSoftButton></GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent align="end"><GlassDropdownMenuItem onSelect={() => setEdit(true)}>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => log('dup')}>Duplicate</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
      </>}
    ><GlassLikeButton count={3} label="Like" /></GlassPageHeader>
    <div className="flex gap-6">
      <article className="min-w-0 flex-1 px-4">{parts.map((t) => <section key={t}><h2 className="scroll-mt-20 text-xl font-semibold">{t}</h2><p className="h-[70vh] bg-gradient-to-b from-orange-200 to-sky-300 dark:from-orange-900 dark:to-sky-900">Text of {t}</p></section>)}</article>
      <GlassTableOfContents from="article" className="top-20 w-44 max-sm:hidden" />
    </div>
    <GlassBackToTop />
  </main>
}
const wait = (ms: number, fail?: boolean) => new Promise<void>((y, n) => setTimeout(() => (fail ? n(new Error('no')) : y()), ms))
function ShareTrip({ name }: { name: string }) {
  const n = useRef(0)
  return <GlassShareSheet onOpenChange={(o) => log('share', o)}>
    <GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Share</GlassSoftButton></GlassShareSheetTrigger>
    <GlassShareSheetContent title={name} url="/trips/svaneti">
      <GlassShareSheetRow label="People">
        <GlassShareSheetTarget label="Ana" shape="circle" onSelect={() => { n.current++; log('send', n.current); return wait(700, n.current % 2 === 1) }} />
        {['Beka', 'Cira', 'Data', 'Eka', 'Fio', 'Gia', 'Hana'].map((p) => <GlassShareSheetTarget key={p} label={p} shape="circle" onSelect={() => log('to', p)} />)}
      </GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied', t)} /><GlassShareSheetAction label="Add to a list" icon={<Dot />} onSelect={(e) => { e.preventDefault(); log('list') }} /></GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
}
/** A row of photos in a popover's place: share from a Popover, and from two sheets in a row, one after the other. */
export function Album() {
  const [which, setWhich] = useState<string | null>(null)
  return <div className="flex w-full max-w-md flex-col gap-3">
    {['Lake', 'Peak'].map((t) => <div key={t} className="flex gap-2"><span>{t}</span><GlassLikeButton label={'Like ' + t} /><GlassButton onClick={() => setWhich(t)}>{'Send ' + t}</GlassButton></div>)}
    <GlassShareSheet open={which !== null} onOpenChange={(o) => { log('open', o); if (!o) setWhich(null) }}>
      <GlassShareSheetContent title={which ?? 'Nothing'} url={'/p/' + which}>
        <GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana" onSelect={() => { log('ana', which); return wait(900) }} /><GlassShareSheetTarget label="Beka" onSelect={() => log('beka', which)} /></GlassShareSheetRow>
        <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied', t)} /></GlassShareSheetActions>
      </GlassShareSheetContent>
    </GlassShareSheet>
    <GlassPopover><GlassPopoverTrigger>Rights</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Who sees it</GlassPopoverTitle><ShareTrip name="Album" /><GlassInput aria-label="Note" /></GlassPopoverContent></GlassPopover>
  </div>
}
/** A checkout in three steps whose last is the result: it fails, is tried again, goes through; then a new one. */
export function Checkout() {
  const [step, setStep] = useState('who'); const [kind, setKind] = useState<'done' | 'pending' | 'error'>('pending'); const n = useRef(0); const [stars, setStars] = useState(0)
  const pay = () => { setKind('pending'); const t = ++n.current; setTimeout(() => setKind(t % 3 === 0 ? 'done' : 'error'), 500) }
  return <GlassStepper className="w-full max-w-lg" value={step} onValueChange={(v) => { log('step', v); setStep(v); if (v === 'end') pay() }} steps={[{ value: 'who', label: 'You' }, { value: 'pay', label: 'Pay' }, { value: 'end', label: 'Done' }]}>
    <GlassStepperPanel value="who"><GlassInput aria-label="Name" /></GlassStepperPanel>
    <GlassStepperPanel value="pay"><p>40 euros</p></GlassStepperPanel>
    <GlassStepperPanel value="end" keepMounted={false}>
      <GlassResultPage autoFocus size="md" kind={kind} title={{ pending: 'One moment', done: 'Booked', error: 'The bank said no' }[kind]}
        details={kind === 'done' ? <GlassRating aria-label="How was it" value={stars} onValueChange={(v) => { log('stars', v); setStars(v ?? 0) }} /> : undefined}
        actions={kind === 'error' ? <><GlassResultPageAction onClick={() => { log('again'); pay() }}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setStep('pay')}>Another card</GlassResultPageAction></> : kind === 'done' ? <><GlassDownloadButton onDownload={() => wait(400)} label="Ticket" /><GlassResultPageAction variant="quiet" onClick={() => setStep('who')}>Book another</GlassResultPageAction></> : undefined}>
        {{ pending: 'We ask the bank.', done: 'See you there.', error: 'Nothing was taken.' }[kind]}
      </GlassResultPage>
    </GlassStepperPanel>
    {step !== 'end' && <div className="flex gap-2"><GlassStepperPrevious /><GlassStepperNext /></div>}
  </GlassStepper>
}
