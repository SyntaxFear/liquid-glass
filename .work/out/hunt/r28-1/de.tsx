import { useMemo, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))
const w = () => window as any
const periods = [
  { value: 'month', label: 'Monthly', unit: 'a month' },
  { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' },
]
const PLANS = [
  { value: 'solo', title: 'Solo', description: 'For one person and their notes.', price: 0, unit: 'for good', features: ['1 seat', '3 notebooks', { label: 'Shared pages', included: false }] },
  { value: 'team', title: 'Team', description: 'For people who write together.', price: { month: 15, year: 12 }, originalPrice: { year: 15 }, highlighted: true, badge: 'Most taken', features: ['10 seats', 'Benutzerverwaltung und Rechnungsadressen', 'Shared pages'] },
  { value: 'studio', title: 'Studio', description: 'For a whole company.', price: { month: 45, year: 36 }, originalPrice: { year: 45 }, features: ['50 seats', 'Everything in Team', 'Your own address'] },
]
const compare = [
  { label: 'Seats', values: { solo: 1, team: 10, studio: 50 } },
  { label: 'Writing' },
  { label: 'Shared pages', values: { solo: false, team: true, studio: true } },
  { label: 'Versionsgeschichte der Seiten', values: { solo: '7 days', team: '1 year', studio: 'No limit' } },
]
const KNOWN = [
  ['US', '548 Market Street', '94104', 'San Francisco', 'CA'],
  ['US', '1200 Market Street', '94102', 'San Francisco', 'CA'],
  ['US', '233 Marcy Avenue', '11211', 'Brooklyn', 'NY'],
  ['DE', 'Marktstraße 21', '80331', 'München', ''],
  ['GB', '12 Market Place', 'BS1 5TR', 'Bristol', ''],
]
const STATES = 'AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,ME Maine,MA Massachusetts,NM New Mexico,NY New York,TX Texas,WA Washington'.split(',').map((one) => ({ value: one.slice(0, 2), label: one.slice(3) }))
const find = async (query: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  await wait(250)
  signal.throwIfAborted()
  const words = query.toLowerCase().split(/\s+/)
  return KNOWN.filter(([code, ...rest]) => (!country || code === country) && words.every((one) => rest.join(' ').toLowerCase().includes(one))).map(([code, line1, postalCode, city, region]) => ({
    value: `${line1}, ${city}`, label: line1, description: [city, region, postalCode].filter(Boolean).join(', '), address: { country: code, line1, city, region, postalCode },
  }))
}
const COUPONS: Record<string, number> = { HELLO20: 0.2, TEAM5: 0.05 }

export function Billing() {
  const [step, setStep] = useState<'plans' | 'pay' | 'result'>('plans')
  const [have, setHave] = useState({ plan: 'solo', period: undefined as string | undefined })
  const [period, setPeriod] = useState('month')
  const [chosen, setChosen] = useState('team')
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  const [coupon, setCoupon] = useState<string | null>(null)
  const [answer, setAnswer] = useState<'pending' | 'done' | 'error'>('pending')
  const [dialog, setDialog] = useState(false)
  const plan = PLANS.find((one) => one.value === chosen)!
  const price = typeof plan.price === 'number' ? plan.price : plan.price[period as 'month' | 'year']
  const sum = price * (1 - (coupon ? COUPONS[coupon] : 0))
  w().state = { step, have, period, chosen, address, coupon, answer }
  const bank = async () => { setAnswer('pending'); await wait(1200); const good = !w().refuse; setAnswer(good ? 'done' : 'error'); if (good) setHave({ plan: chosen, period: chosen === 'solo' ? undefined : period }) }
  return (
    <main className="mx-auto min-h-screen max-w-5xl scroll-pt-20 px-4 pb-16">
      <GlassToaster />
      {step === 'plans' && (
        <>
          <GlassPageHeader title="Plan" description="Harbour Notes, 4 people." actions={<GlassSoftButton size="lg" onClick={() => setDialog(true)}>I have a code</GlassSoftButton>} />
          <GlassPricingTable plans={PLANS} periods={periods} period={period} onPeriodChange={setPeriod} currentPlan={have.plan} currentPeriod={have.period} compare={compare}
            onChoose={async (to) => { await wait(500); if (w().down) throw new Error('closed'); setChosen(to); setStep('pay') }} />
        </>
      )}
      {step === 'pay' && (
        <>
          <GlassPageHeader title="Check out" description={`${plan.title}, $${sum.toFixed(2)} a month`} back={<GlassPageHeaderBack onClick={() => setStep('plans')}>Plan</GlassPageHeaderBack>} />
          <div className="grid gap-6 md:grid-cols-[1fr_20rem]">
            <GlassForm className="min-w-0" onSubmit={async (sent: Record<string, string>) => {
              w().sent = sent
              await wait(400)
              if (sent['billing.city'].toLowerCase() === 'atlantis') return { 'billing.city': 'No letter gets there any more.' }
              setStep('result'); void bank()
            }}>
              <GlassField name="company"><GlassFieldLabel>Company</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is it for?</GlassFieldError></GlassField>
              <GlassAddressInput legend="Billing address" name="billing" autoComplete="billing" required loadOptions={find} regions={{ US: STATES }} suggested={['US', 'GB', 'DE']} value={address} onValueChange={setAddress} />
              <div className="flex items-center gap-4"><GlassFormMessage className="ps-4" /><GlassFormSubmit pendingLabel="Paying" successLabel="Paid" className="ms-auto">Pay ${sum.toFixed(2)}</GlassFormSubmit></div>
            </GlassForm>
            <div className="flex min-w-0 flex-col gap-4">
              <GlassCoupon offer="20 % Rabatt" title="Für Ihre erste Bestellung" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" applied={coupon === 'HELLO20'} onAppliedChange={() => setCoupon('HELLO20')} onApply={async () => { await wait(500) }} />
              <GlassCoupon offer="Versandkostenfrei" title="For teams" code="TEAM5" expires="2027-01-31" applied={coupon === 'TEAM5'} onAppliedChange={() => setCoupon('TEAM5')} onApply={async () => { await wait(500); return chosen === 'team' }} />
              <GlassCoupon offer="$5 off" title="Autumn days" code="LEAVES5" expires="2026-11-30" onApply={() => wait(500)} />
              <GlassPanel className="p-4"><GlassDescriptionList variant="bare"><GlassDescriptionItem label="Plan">{plan.title}</GlassDescriptionItem><GlassDescriptionItem label="To pay">${sum.toFixed(2)}</GlassDescriptionItem></GlassDescriptionList></GlassPanel>
            </div>
          </div>
        </>
      )}
      {step === 'result' && (
        <GlassResultPage autoFocus kind={answer} title={answer === 'done' ? `You are on ${plan.title}` : answer === 'error' ? 'Your card was refused' : 'Waiting for your bank'}
          details={<GlassDescriptionList><GlassDescriptionItem label="Order" copy>HN-2041</GlassDescriptionItem><GlassDescriptionItem label="To">{[address.line1, address.city, address.region].filter(Boolean).join(', ')}</GlassDescriptionItem><GlassDescriptionItem label="Paid">{answer === 'done' ? `$${sum.toFixed(2)}` : null}</GlassDescriptionItem></GlassDescriptionList>}
          actions={answer === 'pending' ? undefined : <><GlassResultPageAction onClick={() => (answer === 'done' ? setStep('plans') : void bank())}>{answer === 'done' ? 'Back to the plan' : 'Try again'}</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => (answer === 'done' ? toast('Receipt sent') : setStep('pay'))}>{answer === 'done' ? 'Send the receipt' : 'Change the order'}</GlassResultPageAction></>}>
          {answer === 'done' ? 'The receipt is on its way to you.' : answer === 'error' ? 'Nothing was paid. Your bank can say why.' : 'This takes a few seconds. Leave the page open.'}
        </GlassResultPage>
      )}
      <GlassDialog open={dialog} onOpenChange={setDialog}><GlassDialogContent><GlassDialogTitle>Your codes</GlassDialogTitle><div className="flex flex-col gap-3">
        <GlassCoupon offer="20 % Rabatt" title="Für Ihre erste Bestellung" code="HELLO20" expires="2099-01-31" applied={coupon === 'HELLO20'} onAppliedChange={() => { setCoupon('HELLO20'); setDialog(false); toast.success('20% off') }} onApply={() => wait(500)} />
      </div></GlassDialogContent></GlassDialog>
    </main>
  )
}
