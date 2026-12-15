import { useState } from 'react'
import { Page, long } from './parts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const people = [{ name: 'Ana Beridze', what: 'Guide' }, { name: 'Zurab Lomidze', what: 'Driver' }]
export default function Scene() {
  const [sheet, setSheet] = useState(false), [ask, setAsk] = useState(false), [dlg, setDlg] = useState(false), [ask2, setAsk2] = useState(false)
  const [who, setWho] = useState<(typeof people)[number] | null>(null)
  const [win, setWin] = useState<(typeof people)[number] | null>(null)
  const [err, setErr] = useState<string | null>(null), [ban, setBan] = useState<string | null>(null)
  const [tour, setTour] = useState(false), [step, setStep] = useState(0)
  const [busy, setBusy] = useState(false), [draft, setDraft] = useState('')
  return (
    <Page tall={false}>
      <GlassButton onClick={() => setSheet(true)}>NestSheet</GlassButton>
      <GlassSheet open={sheet} onOpenChange={setSheet}><GlassSheetContent><GlassSheetTitle>Edit trip</GlassSheetTitle><p>Name and days.</p>
        <GlassSoftButton onClick={() => setAsk(true)}>AskSheet</GlassSoftButton>
        <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent data-t="ask"><GlassDialogTitle>Discard the changes?</GlassDialogTitle><GlassDialogDescription>They will be lost.</GlassDialogDescription><GlassDialogFooter><GlassSoftButton onClick={() => setAsk(false)}>Keep</GlassSoftButton><GlassSoftButton onClick={() => { setAsk(false); setSheet(false) }}>DiscardSheet</GlassSoftButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
      </GlassSheetContent></GlassSheet>
      <GlassButton onClick={() => setDlg(true)}>NestDialog</GlassButton>
      <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent data-t="outer"><GlassDialogTitle>Edit trip</GlassDialogTitle><GlassDialogDescription>Name and days.</GlassDialogDescription>
        <GlassSoftButton onClick={() => setAsk2(true)}>AskDialog</GlassSoftButton>
        <GlassDialog alert open={ask2} onOpenChange={setAsk2}><GlassDialogContent data-t="ask"><GlassDialogTitle>Discard the changes?</GlassDialogTitle><GlassDialogDescription>They will be lost.</GlassDialogDescription><GlassDialogFooter><GlassSoftButton onClick={() => setAsk2(false)}>Keep</GlassSoftButton><GlassSoftButton onClick={() => { setAsk2(false); setDlg(false) }}>DiscardDialog</GlassSoftButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
      </GlassDialogContent></GlassDialog>
      {people.map((p) => <GlassButton key={p.name} onClick={() => setWho(p)}>{'Who ' + p.what}</GlassButton>)}
      <GlassDialog open={who !== null} onOpenChange={(o) => !o && setWho(null)}><GlassDialogContent data-t="who"><GlassDialogTitle>{who?.name}</GlassDialogTitle><GlassDialogDescription>{who?.what}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Shut</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      {people.map((p) => <GlassButton key={p.name} onClick={() => setWin(p)}>{'Win ' + p.what}</GlassButton>)}
      <GlassFloatingWindow open={win !== null} onOpenChange={(o) => !o && setWin(null)} title={win?.name ?? ''} corner="bottom-end"><p>{win?.what}</p></GlassFloatingWindow>
      <GlassButton onClick={() => setErr('The card was refused.')}>Err</GlassButton><GlassButton onClick={() => setErr('No network. ' + long)}>Err2</GlassButton><GlassButton onClick={() => setErr(null)}>NoErr</GlassButton>
      <GlassButton onClick={() => setTour(true)}>Tour</GlassButton>
      <GlassTour open={tour} step={step} onStepChange={setStep} onOpenChange={(o) => { setTour(o); if (!o) setStep(0) }} steps={[{ title: 'First', content: 'One.' }, { title: 'Second', content: 'Two.' }]} />
      <GlassPopconfirm title="Remove Ana?" confirmLabel="Remove" cancelLabel="Keep" tone="red" onConfirm={() => new Promise((d) => setTimeout(d, 300))}>Pop</GlassPopconfirm>
      <div className="w-full"><GlassAlert tone="red" open={err !== null} title="Not paid" actions={<GlassAlertAction>Try again</GlassAlertAction>}>{err}</GlassAlert><p>under it</p></div>
      <button onClick={() => { setBusy(!busy); setDraft('') }}>{draft}</button>
    </Page>
  )
}
