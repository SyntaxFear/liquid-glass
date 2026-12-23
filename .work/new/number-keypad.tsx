import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSheet, GlassSheetContent } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

export const Basic = () => <GlassNumberKeypad onValueChange={log('said')} />
export const Many = () => (
  <div className="flex flex-wrap items-start gap-4">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassNumberKeypad key={size} size={size} letters={size !== 'sm'} labels={{ pad: size }} type={size === 'sm' ? 'decimal' : 'phone'} defaultValue="12" />
    ))}
  </div>
)
export const Pin = () => <GlassNumberKeypad maxLength={4} onValueChange={log('said')} onComplete={log('done')} />
export const Decimal = () => <GlassNumberKeypad type="decimal" maxLength={5} onValueChange={log('said')} onComplete={log('done')} />
export const Whole = () => <GlassNumberKeypad type="decimal" places={0} onValueChange={log('said')} />
export const Phone = () => <GlassNumberKeypad type="phone" letters maxLength={11} onValueChange={log('said')} onComplete={log('done')} />
export const InForm = () => {
  const [shut, setShut] = useState(false)
  w.shut = setShut
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}
      // (React hears only of what is typed in an input itself.)
      ref={(el) => { if (el && !w.hears) for (const type of ['input', 'change']) el.addEventListener(type, () => log(type + 's')(1)); w.hears = true }}>
      <GlassField name="amount" disabled={shut}>
        <GlassFieldLabel>Amount</GlassFieldLabel>
        <GlassNumberKeypad type="decimal" required onValueChange={log('said')} />
        <GlassFieldError match="valueMissing">Enter an amount.</GlassFieldError>
      </GlassField>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
/** Refuses every text with a 7 in it. */
export const Refusing = () => {
  const [v, set] = useState<any>('12')
  w.set = set
  return <GlassNumberKeypad name="a" value={v} onValueChange={(next) => { log('said')(next); if (!next.includes('7')) set(next) }} />
}
export const Late = () => {
  const [v, set] = useState('')
  return (
    <>
      <GlassNumberKeypad name="a" value={v} onValueChange={(next) => { log('said')(next); setTimeout(() => set(next), 80) }} />
      <output>{v}</output>
    </>
  )
}
/** The keys write into a code, while a field of the page has the focus. */
export const Beside = () => {
  const [v, set] = useState('')
  return (
    <div className="grid justify-items-center gap-4">
      <GlassOtpInput aria-label="Code" length={4} value={v} onValueChange={set} />
      <GlassNumberKeypad maxLength={4} value={v} onValueChange={set} corner={<GlassSoftButton size="sm" variant="bare" onClick={() => log('corner')(1)}>Help</GlassSoftButton>} />
    </div>
  )
}
/** Goes with its last digit, and what lies under it must not be pressed. */
export const Goes = () => {
  const [gone, go] = useState(false)
  return (
    <div className="relative">
      <button className="block h-60 w-72 bg-black/5" onClick={() => log('under')(1)}>Under</button>
      {!gone && <GlassNumberKeypad className="absolute! inset-0" maxLength={2} onComplete={() => go(true)} />}
    </div>
  )
}
export const InSheet = () => (
  <GlassSheet defaultOpen>
    <GlassSheetContent aria-label="PIN">
      <GlassNumberKeypad className="mx-auto" defaultValue="12345678901234567890" onValueChange={log('said')} />
    </GlassSheetContent>
  </GlassSheet>
)
/** What stands over it gets taller with every digit. */
export const Pushed = () => {
  const [n, set] = useState(0)
  return <><div style={{ height: n * 30 }} /><GlassNumberKeypad onValueChange={() => set((x) => x + 1)} /></>
}
export const Own = () => (
  <div className="grid w-80 gap-4">
    <GlassNumberKeypad id="mine" data-x="1" style={{ marginTop: 1 }} className="h-80 w-full rounded-2xl" aria-label="Mine" onKeyDown={() => log('keys')(1)} ref={(el) => void (w.el = el)} />
    <GlassPanel className="p-3"><GlassNumberKeypad size="sm" disabled /></GlassPanel>
  </div>
)
/** A telephone number in a form, and a pad that can be turned off from outside. */
export const PhoneForm = () => {
  const [off, set] = useState(false)
  w.off = set
  return <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><GlassNumberKeypad type="phone" name="phone" required disabled={off} /><button>Save</button></form>
}
export const Held = () => {
  const [off, set] = useState(false)
  w.off = set
  return <GlassNumberKeypad disabled={off} defaultValue={'1'.repeat(40)} />
}
