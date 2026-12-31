'use client'
// A car rental: when, which car, who drives, the damage looked at, the signature.
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const car = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500"><rect width="900" height="500" fill="#d8e2dc"/><rect x="150" y="220" width="600" height="130" rx="60" fill="${c}"/><circle cx="270" cy="350" r="50"/><circle cx="630" cy="350" r="50"/></svg>`)}`
const cars = [{ id: 'mini', name: 'Mini', price: 39, about: 'Four seats, two bags.' }, { id: 'van', name: 'Van', price: 88, about: 'Eight seats, all the bags there are.' }, { id: 'cabrio', name: 'Cabrio', price: 71, about: 'Two seats and no roof.' }]
export function App() {
  const [page, setPage] = useState('Rent'); const [step, setStep] = useState('when'); const [days, setDays] = useState<GlassDateRange | null>(null); const [at, setAt] = useState<string | null>('10:00'); const [offer, setOffer] = useState<typeof cars | null>(null); const [which, setWhich] = useState<string | null>(null); const [extras, setExtras] = useState<string[]>([])
  const [phone, setPhone] = useState('+995555123456'); const [code, setCode] = useState<'right' | 'wrong' | null>(null); const [papers, setPapers] = useState<File[]>([]); const [sig, setSig] = useState<any>(null); const [done, setDone] = useState(false); const [tries, setTries] = useState(0); const [err, setErr] = useState(false)
  const nights = days ? Math.round((+new Date(days[1]) - +new Date(days[0])) / 864e5) : 0
  useEffect(() => { if (!days) return setOffer(null); let on = true; setOffer(null); void wait(900).then(() => { if (!on) return; const list = nights > 5 ? cars.filter((c) => c.id !== 'cabrio') : cars; setOffer(list); setWhich((w) => (list.some((c) => c.id === w) ? w : null)) }); return () => { on = false } }, [days, nights])
  const chosen = cars.find((c) => c.id === which); const total = chosen ? (chosen.price + extras.length * 7) * Math.max(1, nights) : 0
  const reset = () => { setStep('when'); setDays(null); setWhich(null); setExtras([]); setCode(null); setPapers([]); setSig(null); setDone(false) }
  const steps = [{ value: 'when', label: 'When', done: !!days }, { value: 'car', label: 'Car', done: !!which, error: err && !which }, { value: 'you', label: 'You', done: code === 'right' }, { value: 'sign', label: 'Sign', done }]
  return <><GlassNavbar><GlassNavbarBrand href="#">Wheels</GlassNavbarBrand><GlassNavbarLinks aria-label="Wheels">{['Rent', 'Return'].map((n) => <GlassNavbarLink key={n} href="#" current={n === page} onClick={(e) => (e.preventDefault(), setPage(n))}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => toast('We call you back', { action: { label: 'Undo', onAction: () => {} } })}>Help</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto max-w-2xl p-4 pb-24">
      <div className={page === 'Rent' ? '' : 'hidden'}>
        <GlassStepper aria-label="Rent a car" steps={steps} value={step} onValueChange={(s) => { if (s === 'you' && !which) { setErr(true); toast.error('Choose a car first'); return } setErr(false); setStep(s) }}>
          <GlassStepperPanel value="when" className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-[minmax(0,1fr)_auto]"><GlassField name="days"><GlassFieldLabel>Days</GlassFieldLabel><GlassDateRangePicker value={days} onValueChange={setDays} nights min="2027-01-01" className="w-full" /><GlassFieldHint>From five nights on there is no cabrio.</GlassFieldHint></GlassField><GlassField name="at"><GlassFieldLabel>Picked up at</GlassFieldLabel><GlassTimePicker value={at} onValueChange={setAt} min="08:00" max="20:00" /></GlassField></GlassStepperPanel>
          <GlassStepperPanel value="car" className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5">{offer ? <GlassChoiceCardGroup aria-label="Car" value={which} onValueChange={(v: any) => setWhich(v)}>{offer.map((c) => <GlassChoiceCard key={c.id} value={c.id} title={c.name} trailing={`$${c.price}`} description={c.about} />)}</GlassChoiceCardGroup> : <GlassSkeleton className="h-24 w-full" />}
            <GlassField name="extras"><GlassFieldLabel>Extras</GlassFieldLabel><GlassMultiSelect options={['Child seat', 'Snow chains', 'Roof box', 'Second driver', 'Satnav'].map((l) => ({ value: l, label: l }))} value={extras} onValueChange={setExtras} placeholder="None" className="w-full" /></GlassField></GlassStepperPanel>
          <GlassStepperPanel value="you" className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput autoComplete="name" className="w-full" /></GlassField><GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput value={phone} onValueChange={(v: any) => { setPhone(v ?? ''); setCode(null) }} defaultCountry="GE" className="w-full" /></GlassField>
            <div><p className="mb-2 text-sm">The code we sent (it is 1234)</p><GlassOtpInput aria-label="Code" length={4} onValueChange={() => setCode(null)} onComplete={(c) => setCode(c === '1234' ? 'right' : 'wrong')} success={code === 'right'} invalid={code === 'wrong'} /></div>
            <GlassFileUpload multiple accept="image/*,.pdf" hint="Your licence, both sides" value={papers} onValueChange={setPapers} upload={async (_f: File, { onProgress }: any) => { for (let i = 1; i < 5; i++) { await wait(120); onProgress(i / 5) } if (_f.name.startsWith('bad')) throw new Error('Not to be read') }} /></GlassStepperPanel>
          <GlassStepperPanel value="sign" keepMounted={false} className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5"><GlassDescriptionList><GlassDescriptionItem label="Car">{chosen?.name}</GlassDescriptionItem><GlassDescriptionItem label="Nights">{nights || null}</GlassDescriptionItem><GlassDescriptionItem label="Extras">{extras.join(', ')}</GlassDescriptionItem><GlassDescriptionItem label="Phone" copy>{phone}</GlassDescriptionItem></GlassDescriptionList>
            <GlassSignaturePad aria-label="Your signature" value={sig} onValueChange={setSig} />
            <GlassSlideToConfirm disabled={!sig || code !== 'right'} errorLabel="The card said no" successLabel="Yours" onConfirm={async () => { await wait(700); setTries((t) => t + 1); if (!tries) throw new Error('no'); setDone(true); toast.success('The car is yours') }}>{`Slide to pay $${total}`}</GlassSlideToConfirm>{done && <GlassQrCode value="wheels:4821" className="size-40" />}</GlassStepperPanel>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3"><p className="text-xl font-semibold">$<GlassNumberTicker value={total} /></p><div className="flex gap-3"><GlassStepperPrevious /><GlassStepperNext disabled={step === 'when' && !days} /></div></div>
        </GlassStepper>
        <div className="mt-6"><GlassPopconfirm tone="red" title="Throw it all away?" confirmLabel="Throw away" cancelLabel="Keep it" onConfirm={async () => { await wait(500); reset() }}>Start again</GlassPopconfirm></div></div>
      <div className={page === 'Return' ? 'grid grid-cols-[minmax(0,1fr)] gap-5' : 'hidden'}><GlassCompareSlider before={<img src={car('#c8553d')} alt="As you got it" />} after={<img src={car('#7a2f22')} alt="As you bring it back" />} beforeLabel="Then" afterLabel="Now" className="aspect-[9/5]" /><GlassButton onClick={() => toast.success('Thank you')}>No new scratches</GlassButton></div>
    </main><output data-state="" className="hidden">{JSON.stringify({ page, step, days, at, offer: offer?.length, which, extras, phone, code, papers: papers.length, sig: !!sig, done, tries, total })}</output><GlassToaster /></>
}
