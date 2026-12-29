import { useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldset } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = () => window as any
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const say = (n: string, v: unknown) => void (w().log ??= []).push([n, v])
const Foot = () => <div className="flex gap-3"><GlassFormMessage sent="Saved." /><GlassFormReset>Reset</GlassFormReset><GlassFormSubmit>Save</GlassFormSubmit></div>
const submit = async (v: any) => { say('sent', v); await wait(200); return w().wrong }

/** All three, uncontrolled, each with a server's answer. */
export const Three = () => (
  <GlassForm onSubmit={submit} className="max-w-120 p-4">
    <GlassField name="a"><GlassFieldLabel>First</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <GlassField name="plate"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask="@@-###" uppercase required className="w-full" /><GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError><GlassFieldError match="customError">Not whole.</GlassFieldError><GlassFieldError /></GlassField>
    <GlassField name="length"><GlassFieldLabel>Length</GlassFieldLabel><GlassDurationPicker required className="w-full" /><GlassFieldError match="valueMissing">Say how long.</GlassFieldError><GlassFieldError /></GlassField>
    <GlassAddressInput legend="Ship to" name="ship" required defaultValue={{ country: 'GB' }} />
    <GlassField name="z"><GlassFieldLabel>Last</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
    <Foot />
  </GlassForm>
)
/** The page keeps what is seen. */
export const Seen = () => { const [t, set] = useState('AB1'); return <div className="p-4"><GlassMaskedInput aria-label="Plate" mask="@@-###-@@" uppercase value={t} onValueChange={(_, { text }) => set(text)} /><output>{t}</output></div> }
/** Whole: on to the next. */
export const Next = () => {
  const [t, set] = useState(''); const next = useRef<HTMLInputElement>(null); const [all, add] = useState<string[]>([])
  return <div className="flex flex-col gap-3 p-4"><GlassMaskedInput aria-label="Sort" mask="##-##" onValueChange={(_, { complete }) => complete && next.current?.focus()} /><GlassInput ref={next} aria-label="Account" />
    <GlassMaskedInput aria-label="Serial" mask="@##" uppercase value={t} onValueChange={(v, { complete }) => { if (!complete) return set(v); add((a) => [...a, v]); set('') }} /><output>{all.join()}</output></div>
}
/** The country beside it says the shape. */
export const Shape = () => { const [c, set] = useState<'de' | 'fr'>('de'); return <div className="flex flex-col gap-3 p-4"><GlassTabs aria-label="Country" options={[{ value: 'de', label: 'DE' }, { value: 'fr', label: 'FR' }]} value={c} onValueChange={set} /><GlassField name="p"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput key={c} mask={c === 'de' ? '@@-####' : '@@-###-@@'} uppercase required /><GlassFieldError /></GlassField></div> }
/** An address that the page shares: same for billing, saved in the address bar, a dialog that edits it and is shut on Save. */
export const Edit = () => {
  const [a, set] = useState<Partial<GlassAddress>>({ country: 'US', line1: '1 Main St', city: 'Austin', region: 'TX', postalCode: '73301' }); const [open, setOpen] = useState(false); const [draft, setDraft] = useState(a)
  return <div className="p-4"><output>{a.line1}, {a.city}</output><GlassDialog open={open} onOpenChange={(o) => (setOpen(o), o && setDraft(a))}><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Address</GlassDialogTitle><GlassForm onSubmit={async (v) => { say('sent', v); await wait(200); if (w().wrong) return w().wrong; set(draft); setOpen(false) }}><GlassAddressInput aria-label="Address" name="to" required value={draft} onValueChange={setDraft} regions={{ US: [{ value: 'TX', label: 'Texas' }, { value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog></div>
}
/** Two addresses, the second folded away while it is the same. */
export const Same = () => {
  const [ship, setShip] = useState<Partial<GlassAddress>>({ country: 'US' }); const [same, setSame] = useState(true)
  return <GlassForm onSubmit={submit} className="max-w-120 p-4"><GlassAddressInput legend="Shipping" name="ship" required value={ship} onValueChange={setShip} />
    <GlassButton type="button" aria-pressed={same} onClick={() => setSame(!same)}>Same for billing</GlassButton>
    {!same && <GlassAddressInput legend="Billing" name="bill" required defaultValue={ship} />}<Foot /></GlassForm>
}
/** Time kept with a list: a wheel in a dialog that adds a row. */
export const Timer = () => {
  const [ms, set] = useState<number | null>(300000); const [all, add] = useState<number[]>([]); const [off, setOff] = useState(false)
  return <div className="p-4"><GlassPanel className="p-4"><GlassFieldset disabled={off}><GlassField name="t"><GlassFieldLabel>Timer</GlassFieldLabel><GlassDurationPicker units={['minutes', 'seconds']} value={ms} onValueChange={(v) => { say('ms', v); set(v); add((l) => [...l, v].sort((a, b) => a - b)); setOff(true); setTimeout(() => setOff(false), 50) }} /></GlassField></GlassFieldset></GlassPanel><output>{all.length} {ms}</output></div>
}
/** A list that is scanned, in a form with a submit. */
export const Scan = () => {
  const [codes, set] = useState<string[]>([])
  return <GlassForm onSubmit={submit} className="max-w-120 p-4"><GlassField name="n"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField><GlassBarcodeScanner continuous onScan={({ value }) => set((l) => (l.includes(value) ? l : [value, ...l]))} /><ul>{codes.map((c) => <li key={c}>{c}</li>)}</ul><Foot /></GlassForm>
}
