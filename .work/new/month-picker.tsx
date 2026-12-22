import { StrictMode, useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const T = '2026-10-16'

export const Basic = () => <GlassMonthPicker aria-label="Billing month" onValueChange={log('said')} />
export const Long = () => <GlassMonthPicker aria-label="Month" placeholder="Choose the month in which the contract is to begin, or leave it" className="w-40" locale="de" />
export const Set = () => <GlassMonthPicker aria-label="Billing month" today={T} defaultValue="2026-03" onValueChange={log('said')} />
export const Limits = () => <GlassMonthPicker aria-label="Month" today={T} min="2026-03" max="2027-02" onValueChange={log('said')} />
export const Backwards = () => <GlassMonthPicker aria-label="Month" today={T} min="2026-08" max="2026-02" onValueChange={log('said')} />
export const Outside = () => <GlassMonthPicker aria-label="Month" today={T} min="2025-03" max="2026-02" onValueChange={log('said')} />
export const Edge = () => (
  <>
    <GlassMonthPicker aria-label="First" today={T} defaultValue="0001-01" />
    <GlassMonthPicker aria-label="Last" today={T} defaultValue="9999-12" />
    <GlassMonthPicker aria-label="Wrong" today={T} defaultValue="2026-13" />
    <GlassMonthPicker aria-label="Whole day" today={T} defaultValue="2026-02-28" />
  </>
)
export const Live = () => {
  const [more, set] = useState<any>({})
  w.more = set
  return <GlassMonthPicker aria-label="Month" today={T} defaultValue="2026-05" onValueChange={log('said')} {...more} />
}
export const Refusing = () => <GlassMonthPicker aria-label="Month" today={T} name="m" value="2026-05" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<string | null>('2026-05')
  w.other = set
  return (
    <form onChange={() => log('changes')(w.sees())} onSubmit={(e) => e.preventDefault()}>
      <GlassMonthPicker aria-label="Month" today={T} name="m" value={value} onValueChange={(v) => setTimeout(() => set(v), 300)} />
    </form>
  )
}
export const InForm = () => {
  const [off, setOff] = useState(false)
  w.off = setOff
  return (
    <form
      onChange={() => log('changes')(w.sees())}
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
    >
      <fieldset disabled={off}>
        <GlassField name="month">
          <GlassFieldLabel>Start</GlassFieldLabel>
          <GlassMonthPicker required today={T} min="2026-02" onValueChange={log('said')} />
          <GlassFieldError match="valueMissing">Choose a month.</GlassFieldError>
        </GlassField>
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
export const Range = () => {
  const [from, setFrom] = useState<string | null>(null)
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
    >
      <GlassMonthPicker aria-label="From" today={T} name="from" value={from} onValueChange={setFrom} />
      <GlassField name="to">
        <GlassFieldLabel>To</GlassFieldLabel>
        <GlassMonthPicker today={T} defaultValue="2026-04" min={from ?? undefined} />
        <GlassFieldError match="rangeUnderflow">Too early.</GlassFieldError>
      </GlassField>
      <button>Save</button>
    </form>
  )
}
export const Off = () => (
  <>
    <GlassMonthPicker aria-label="Off" disabled defaultValue="2026-04" name="off" />
    <GlassMonthPicker aria-label="Read" readOnly defaultValue="2026-04" name="read" />
  </>
)
export const Own = () => {
  const [there, setThere] = useState(true)
  const [open, setOpen] = useState(false)
  w.there = setThere
  w.setOpen = setOpen
  return (
    <StrictMode>
      {there && <GlassMonthPicker ref={(el) => void (w.root = el)} id="mine" data-mine="1" title="Mine" aria-label="Month" size="sm" className="w-full rounded-2xl" today={T} open={open} onOpenChange={(o) => (log('opened')(o), setOpen(o))} currentLabel="Now" clearLabel="None" chooseLabel="Pick one" onKeyDown={() => log('keys')(1)} />}
      <GlassMonthPicker aria-label="Large" size="lg" today={T} className="w-96" />
    </StrictMode>
  )
}
export const Open = () => <GlassMonthPicker aria-label="Month" defaultOpen today={T} />
export const Speech = () => {
  const [locale, set] = useState('ar-EG')
  w.speak = set
  return <GlassMonthPicker aria-label="Month" today={T} defaultValue="2026-04" locale={locale} />
}
export const InDialog = () => (
  <GlassDialog defaultOpen onOpenChange={log('dialog')}>
    <GlassDialogContent>
      <GlassDialogTitle>Report</GlassDialogTitle>
      <GlassMonthPicker aria-label="Month" today={T} />
    </GlassDialogContent>
  </GlassDialog>
)
export const OnCard = () => (
  <GlassCard className="w-80 bg-[#0088ff] p-6">
    <GlassMonthPicker aria-label="Month" today={T} defaultValue="2026-04" className="w-full" />
  </GlassCard>
)
