import { useRef, useState } from 'react'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const w = window as any
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
/** A check-in: who, a note, a code, then the ticket. The keyboard stays at the foot. */
export const Kiosk = () => {
  const [step, setStep] = useState(0); const [name, setName] = useState(''); const [note, setNote] = useState(''); const [code, setCode] = useState(''); const [dlg, setDlg] = useState(false); const [off, setOff] = useState(false); w.setOff = setOff; const [mail, setMail] = useState(''); const [wide, setWide] = useState<any>('qwerty'); w.setLayout = setWide; const [there, setThere] = useState(true); w.setThere = setThere
  Object.assign(w, { step, name, note, code, mail })
  return <main className="min-h-dvh pb-80"><GlassNavbar><GlassNavbarBrand href="#top">Check in</GlassNavbarBrand></GlassNavbar><div className="mx-auto grid max-w-160 gap-4 p-4">
    {step === 0 && <GlassForm onSubmit={async (s: any) => { w.sent = s; await wait(500); setStep(1) }}>
      <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput autoFocus inputMode="none" required value={name} onValueChange={(v: string) => setName(v)} className="w-full" /><GlassFieldError match="valueMissing">Your name, please.</GlassFieldError></GlassField>
      <GlassField name="mail"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" inputMode="none" value={mail} onValueChange={(v: string) => setMail(v)} className="w-full" /></GlassField>
      <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassMaskedInput mask="(###) ###-####" inputMode="none" className="w-full" /></GlassField>
      <GlassField name="guests"><GlassFieldLabel>Guests</GlassFieldLabel><GlassNumberInput defaultValue={2} min={1} max={40} /></GlassField>
      <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassCombobox options={['Berlin', 'Boston', 'Tbilisi'].map((value) => ({ value, label: value }))} className="w-full" /></GlassField>
      <GlassTextarea aria-label="Note" inputMode="none" maxLength={20} value={note} onValueChange={(v: string) => setNote(v)} rows={2} className="w-full" />
      <div className="flex"><GlassButton type="button" onClick={() => setDlg(true)}>Company</GlassButton><GlassFormMessage /><GlassFormSubmit className="ms-auto">Next</GlassFormSubmit></div></GlassForm>}
    {step === 1 && <><h1>Code</h1><GlassOtpInput length={4} aria-label="Code" value={code} onValueChange={(v: string) => { setCode(v); if (v.length === 4) setStep(2) }} autoFocus /></>}
    {step === 2 && <><GlassTicket title={`Welcome, ${name}`} number={code} details={[{ label: 'Note', value: note || 'none' }]} /><GlassInput aria-label="Find" /></>}
    </div>
    <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent className="max-w-lg"><GlassDialogTitle>Company</GlassDialogTitle><GlassInput aria-label="Firm" inputMode="none" autoFocus className="w-full" /><GlassVirtualKeyboard data-testid="k2" size="sm" extra={['GmbH']} className="mt-3 w-full" /></GlassDialogContent></GlassDialog>
    {there && <GlassVirtualKeyboard data-testid="k1" listen layout={wide} disabled={off} extra={['@', '.com']} className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" />}
  </main>
}
