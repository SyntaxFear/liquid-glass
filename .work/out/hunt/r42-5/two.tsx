import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
const W = (typeof window === 'undefined' ? {} : window) as any; W.log = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const S = ['2026-10-16T09:00', '2026-10-16T09:30', '2026-10-17T10:00', '2026-10-19T15:00']
const EMPTY = new Set<string>()
export function Clinic() {
  const [rows, setRows] = useState([{ id: 'a', at: S[0] }, { id: 'b', at: S[1] }, { id: 'c', at: S[3] }])
  const [move, setMove] = useState<string | null>(null)
  const [to, setTo] = useState<string | null>(null)
  const [step, setStep] = useState<'pick' | 'pending' | 'done'>('pick')
  const [mins, setMins] = useState<number | null>(30)
  const save = async () => { setStep('pending'); await wait(900); setRows((all) => all.map((r) => (r.id === move ? { ...r, at: to! } : r))); setStep('done') }
  return (
    <main className="mx-auto max-w-2xl p-4">
      <GlassToaster />
      <GlassCookieConsent categories={[{ id: 'n', label: 'Necessary', required: true }, { id: 's', label: 'Statistics' }]} align="center" />
      <h1 className="mb-3 text-2xl font-semibold">Visits</h1>
      <GlassItemGroup>{rows.map((r) => <GlassItem key={r.id} title={r.at.replace('T', ' ')} description={`Visit ${r.id}`} actions={<span className="flex gap-2">
        <GlassButton size="sm" onClick={() => { setMove(r.id); setTo(null); setStep('pick') }}>Move {r.id}</GlassButton>
        <GlassHoldButton variant="soft" size="md" aria-label={`Hold to delete ${r.id}`} pendingLabel="Deleting" onConfirm={async () => { await wait(500); setRows((all) => all.filter((x) => x.id !== r.id)); toast(`Visit ${r.id} deleted`) }}>Hold to delete</GlassHoldButton></span>} />)}</GlassItemGroup>
      <h2 className="mt-6 mb-2 font-semibold">New visit</h2>
      <GlassBookingSlots aria-label="New visit" today="2026-10-15" slots={S} defaultValue={S[2]} />
      <GlassWheelPicker aria-label="Minutes" options={[15, 30, 45]} value={mins} onValueChange={setMins} />
      <GlassDialog open={move !== null} onOpenChange={(o) => !o && setMove(null)}>
        <GlassDialogContent className="max-w-2xl"><GlassDialogTitle className={step === 'pick' ? '' : 'sr-only'}>Move visit {move}</GlassDialogTitle>
          {step === 'pick' ? <>
            <div className="-mx-2 min-h-0 overflow-y-auto px-2">
            <GlassBookingSlots aria-label="New time" variant="plain" today="2026-10-15" slots={S.filter((s) => !rows.some((r) => r.at === s))} value={to} onValueChange={setTo} className="w-full" />
            <GlassWheelPicker aria-label="Minutes" options={[15, 30, 45]} value={mins} onValueChange={setMins} className="mx-auto" />
            <GlassTextarea aria-label="Why" /></div>
            <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassButton disabled={!to} onClick={save}>Move</GlassButton></GlassDialogFooter></>
          : <GlassResultPage size="md" autoFocus kind={step} title={step === 'done' ? 'Moved' : 'Moving'} details={step === 'done' && <GlassDescriptionList variant="bare"><GlassDescriptionItem label="Now" copy>{to}</GlassDescriptionItem></GlassDescriptionList>} actions={step === 'done' && <GlassResultPageAction onClick={() => setMove(null)}>Done</GlassResultPageAction>}>{step === 'done' ? 'We told them.' : 'One moment.'}</GlassResultPage>}
        </GlassDialogContent></GlassDialog>
    </main>
  )
}
