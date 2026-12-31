'use client'
import { useRef, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const CITIES = ['Lisbon', 'Oslo', 'Tbilisi', 'Batumi', 'Kutaisi', 'Porto'].map((c) => ({ value: c.toLowerCase(), label: c }))
const steps = [{ value: 'trip', label: 'Trip' }, { value: 'who', label: 'Travellers' }, { value: 'extras', label: 'Extras' }, { value: 'review', label: 'Review' }]
const none = { to: null as string | null, day: null as string | null, time: null as string | null, guests: 2, extras: [] as string[], tags: [] as string[], phone: '', note: '', cabin: 'standard' as string | null, color: '#1e6ef4', budget: 60 }

export function App() {
  const [step, setStep] = useState('trip')
  const [v, set] = useState(none)
  const put = <K extends keyof typeof none>(k: K) => (x: (typeof none)[K]) => set((b) => ({ ...b, [k]: x }))
  const [dark, setDark] = useState(false)
  const [signed, setSigned] = useState(false)
  const [sign, setSign] = useState(false)
  const [code, setCode] = useState(false)
  const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  const [done, setDone] = useState(false)
  const [stars, setStars] = useState<number | null>(null)
  const [ask, setAsk] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const check = () => Array.from(box.current!.querySelectorAll<HTMLInputElement>(`[data-panel="${step}"] :is(input,select,textarea)`)).every((el) => el.reportValidity())
  const book = async () => {
    await wait(700)
    if (!signed) { setSign(true); return }
    if (tries === 0) { setTries(1); setFailed(true); return }
    setFailed(false); setDone(true); toast.success('Booked', { description: `${v.guests} seats` })
  }
  return (
    <>
      <GlassBanner action={<GlassBannerAction>See dates</GlassBannerAction>} dismissible>Night trains to Batumi are back.</GlassBanner>
      <GlassNavbar className="top-14">
        <GlassNavbarBrand href="#">Wayfare</GlassNavbarBrand>
        <GlassNavbarActions>
          <GlassNavbarAction onClick={() => { const d = !dark; setDark(d); document.documentElement.dataset.theme = d ? 'dark' : 'light' }}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction>
          <GlassNavbarAction variant="solid" onClick={() => setSign(true)}>{signed ? 'Ana' : 'Sign in'}</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      <main className="mx-auto max-w-2xl p-4 pb-40" ref={box}>
        <GlassBreadcrumb><GlassBreadcrumbItem href="#">Trips</GlassBreadcrumbItem><GlassBreadcrumbItem href="#">Georgia</GlassBreadcrumbItem><GlassBreadcrumbItem>{v.to ?? 'New trip'}</GlassBreadcrumbItem></GlassBreadcrumb>
        <GlassAlert className="my-4" tone="red" title="The payment did not go through" open={failed} onOpenChange={setFailed} dismissible actions={<GlassAlertAction onClick={book}>Try again</GlassAlertAction>}>The bank turned the card down.</GlassAlert>
        {done ? (
          <section aria-label="Done" className="grid gap-4 py-6">
            <h1 className="text-xl font-semibold">You are going to {v.to}</h1>
            <GlassRating aria-label="How was booking?" value={stars} onValueChange={(s) => { setStars(s); if (s) toast('Thank you', { action: { label: 'Undo', onAction: () => setStars(null) } }) }} />
            <GlassButton onClick={() => { setDone(false); setStep('trip'); set(none); setTries(0) }}>Book another</GlassButton>
          </section>
        ) : (
          <GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Booking" className="mt-6">
            <GlassStepperPanel value="trip" data-panel="trip">
              <div className="grid gap-6">
                <GlassField name="to"><GlassFieldLabel>Flying to</GlassFieldLabel><GlassCombobox required options={CITIES} value={v.to} onValueChange={put('to')} placeholder="City" className="w-full" /><GlassFieldError match="valueMissing">Choose a city.</GlassFieldError></GlassField>
                <GlassFieldRow>
                  <GlassField name="guests"><GlassFieldLabel>Guests</GlassFieldLabel><GlassNumberInput value={v.guests} onValueChange={(n) => put('guests')(n ?? 1)} min={1} max={12} className="w-full" /></GlassField>
                  <GlassField name="time"><GlassFieldLabel>Pick-up</GlassFieldLabel><GlassTimePicker required min="09:00" max="18:00" step={15} value={v.time} onValueChange={put('time')} className="w-full" /><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
                </GlassFieldRow>
                <GlassCalendar value={v.day} onValueChange={put('day')} aria-label="Day" min="2026-12-31" defaultMonth="2027-01" />
                <GlassChoiceCardGroup aria-label="Cabin" value={v.cabin} onValueChange={put('cabin')}>
                  <GlassChoiceCard value="standard" title="Standard" trailing="Free" description="A seat" /><GlassChoiceCard value="sleeper" title="Sleeper" trailing="$40" description="A bed for the night" />
                </GlassChoiceCardGroup>
              </div>
            </GlassStepperPanel>
            <GlassStepperPanel value="who" data-panel="who">
              <div className="grid gap-6">
                <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput defaultCountry="GE" required value={v.phone} onValueChange={(x) => put('phone')(x)} className="w-full" /><GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError><GlassFieldError match="customError">That number is not complete.</GlassFieldError></GlassField>
                <GlassField name="tags"><GlassFieldLabel>Names</GlassFieldLabel><GlassTagsInput required max={v.guests} value={v.tags} onValueChange={put('tags')} placeholder="Add a name" className="w-full" /><GlassFieldError>Name at least one.</GlassFieldError></GlassField>
                <GlassField name="note"><GlassFieldLabel>Note for the driver</GlassFieldLabel><GlassTextarea value={v.note} onValueChange={(x) => put('note')(x)} rows={2} maxRows={5} className="w-full" /></GlassField>
              </div>
            </GlassStepperPanel>
            <GlassStepperPanel value="extras" data-panel="extras">
              <div className="grid gap-6">
                <GlassField name="extras"><GlassFieldLabel>Extras</GlassFieldLabel><GlassMultiSelect selectAll options={['Breakfast', 'Bike', 'Skis', 'Lounge', 'Dog'].map((l) => ({ value: l, label: l }))} value={v.extras} onValueChange={put('extras')} placeholder="Add extras" className="w-full" /></GlassField>
                <RangeSlider label="Budget" value={v.budget} onChange={put('budget')} />
                <GlassField name="color"><GlassFieldLabel>Luggage tag</GlassFieldLabel><GlassColorPicker value={v.color} onValueChange={put('color')} swatches={['#ff383c', '#34c759']} /></GlassField>
                <GlassFileUpload multiple accept="image/*,.pdf" maxSize={100000} hint="Passports, up to 100 kB" upload={async (file: File, { onProgress }: any) => { for (let i = 1; i <= 4; i++) { await wait(150); onProgress(i / 4) } if (file.name.startsWith('bad')) throw 'The server did not take it'; return file.name }} onUploaded={(id: string) => toast(`${id} is there`)} />
              </div>
            </GlassStepperPanel>
            <GlassStepperPanel value="review">
              <GlassAccordion variant="tiles" className="w-full">
                <GlassAccordionItem value="a"><GlassAccordionTrigger>Trip to {v.to}</GlassAccordionTrigger><GlassAccordionContent>{v.day} at {v.time}, {v.guests} guests, {v.cabin}</GlassAccordionContent></GlassAccordionItem>
                <GlassAccordionItem value="b"><GlassAccordionTrigger>Travellers</GlassAccordionTrigger><GlassAccordionContent>{v.tags.join(', ')} {v.phone}</GlassAccordionContent></GlassAccordionItem>
                <GlassAccordionItem value="c"><GlassAccordionTrigger>Extras</GlassAccordionTrigger><GlassAccordionContent>{v.extras.join(', ') || 'None'} <GlassSkeleton lines={2} /></GlassAccordionContent></GlassAccordionItem>
              </GlassAccordion>
              <Progress label="Seats taken" value={72} />
            </GlassStepperPanel>
            <div className="mt-8 flex gap-3"><GlassStepperPrevious /><GlassStepperNext onClick={step === 'review' ? book : check}>{step === 'review' ? 'Book' : 'Next'}</GlassStepperNext><GlassButton onClick={() => setAsk(true)}>Start over</GlassButton></div>
          </GlassStepper>
        )}
        <output data-state="" className="hidden">{JSON.stringify({ step, ...v, signed, done })}</output>
      </main>
      <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Start over?</GlassDialogTitle><GlassDialogDescription>What you wrote is lost.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="destructive" onClick={() => { set(none); setStep('trip') }}>Start over</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassSheet side="right" open={sign} onOpenChange={(o) => { setSign(o); if (!o) { setCode(false); setAnswer(null) } }}>
        <GlassSheetContent><GlassSheetTitle>Sign in</GlassSheetTitle><GlassSheetBody>
          {code ? (
            <div className="grid gap-3"><p>We sent a code. It is 123456.</p><GlassOtpInput aria-label="Code" groups={[3, 3]} size="sm" autoFocus invalid={answer === 'wrong'} success={answer === 'right'} onValueChange={() => setAnswer(null)} onComplete={async (c) => { await wait(400); const ok = c === '123456'; setAnswer(ok ? 'right' : 'wrong'); if (ok) { setSigned(true); await wait(600); setSign(false); setCode(false); setAnswer(null); toast.success('Hello, Ana') } }} /></div>
          ) : (
            <GlassForm onSubmit={async ({ email }: any) => { await wait(500); if (email === 'taken@x.ge') return { email: 'No account has that address.' }; setCode(true) }}>
              <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email.</GlassFieldError><GlassFieldError match="typeMismatch">That is no address.</GlassFieldError></GlassField>
              <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required strength rules={[{ label: '8 characters', test: /.{8}/ }]} className="w-full" /><GlassFieldHint>Not your bank's.</GlassFieldHint><GlassFieldError match="valueMissing">Enter your password.</GlassFieldError></GlassField>
              <Checkbox label="I am 18" name="adult" required />
              <GlassFormMessage /><GlassFormSubmit pendingLabel="Signing in">Sign in</GlassFormSubmit>
            </GlassForm>
          )}
        </GlassSheetBody></GlassSheetContent>
      </GlassSheet>
      <GlassToaster />
    </>
  )
}
