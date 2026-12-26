// @ts-nocheck
import { useState } from 'react'
import { wait, log, page } from './shared'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
export function Pay() {
  const [way, setWay] = useState('card'), [ask, setAsk] = useState(null), [paid, setPaid] = useState(false), [code, setCode] = useState(''), [off, setOff] = useState(null), [land, setLand] = useState(null)
  return <div className={page + ' flex flex-col items-center gap-6 py-10'}><h1 className="text-2xl font-semibold">Pay</h1>
    {paid ? <GlassAlert tone="green" title="Paid. Thank you.">A receipt is on its way.</GlassAlert> : <GlassCard className="w-full max-w-lg p-6">
      <GlassForm summary="These need another look" onSubmit={async (v) => { log('pay', v); await wait(400); if (v.card?.startsWith('4000')) return { card: 'The bank refused this card.' }; setAsk(v) }}>
        <GlassField name="way"><GlassFieldLabel>Pay with</GlassFieldLabel><GlassChoiceCardGroup value={way} onValueChange={setWay}><GlassChoiceCard value="card" title="Card" description="Visa or Mastercard" /><GlassChoiceCard value="bank" title="Bank transfer" description="Two days longer" /></GlassChoiceCardGroup></GlassField>
        {way === 'card' && <><GlassField name="card"><GlassFieldLabel>Card number</GlassFieldLabel><GlassInput required inputMode="numeric" autoComplete="cc-number" className="w-full" /><GlassFieldError match="valueMissing">Enter the card number.</GlassFieldError></GlassField>
          <GlassFieldRow><GlassField name="until"><GlassFieldLabel>Expires</GlassFieldLabel><GlassInput required placeholder="MM/YY" pattern="\d\d/\d\d" className="w-full" /><GlassFieldError match="valueMissing">Enter the date.</GlassFieldError><GlassFieldError match="patternMismatch">Write it as 04/29.</GlassFieldError></GlassField><GlassField name="cvc"><GlassFieldLabel>Code</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldHint>On the back.</GlassFieldHint><GlassFieldError match="valueMissing">Enter the code.</GlassFieldError></GlassField></GlassFieldRow></>}
        <GlassField name="land"><GlassFieldLabel>Country</GlassFieldLabel><GlassSelect required className="w-full" placeholder="Choose" value={land} onValueChange={setLand} options={[{ value: 'ge', label: 'Georgia' }, { value: 'pt', label: 'Portugal' }, { value: 'de', label: 'Germany' }]} /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
        <GlassInputGroup className="w-full"><GlassInputGroupInput aria-label="Gift code" placeholder="Gift code" value={code} onValueChange={setCode} /><GlassInputGroupButton type="button" onClick={() => { log('code', code); setOff(code) }}>Apply</GlassInputGroupButton></GlassInputGroup>
        {off && <GlassAlert tone="green" title={`${off} takes 10% off`} onClose={() => setOff(null)} />}
        <Checkbox name="keep" label="Remember this card" />
        <div className="flex items-center gap-4"><GlassFormMessage /><GlassFormSubmit className="ms-auto" pendingLabel="Checking">Continue</GlassFormSubmit></div>
      </GlassForm></GlassCard>}
    <GlassDialog open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>Pay $240?</GlassDialogTitle><GlassDialogDescription>From the card that ends in 4242.</GlassDialogDescription><GlassSlideToConfirm onConfirm={async () => { log('paying'); await wait(900); log('paid'); setTimeout(() => { setAsk(null); setPaid(true) }, 1500) }}>Slide to pay</GlassSlideToConfirm><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
}
