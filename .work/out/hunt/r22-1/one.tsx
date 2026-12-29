import { useState, useEffect } from 'react'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: any) => void (w[n] = [...(w[n] ?? []), v])
export const Mask = () => {
  const [plate, setPlate] = useState<string | undefined>(undefined)
  const [data, setData] = useState<{ tax: string } | null>(null)
  useEffect(() => { setTimeout(() => setData({ tax: '123456789' }), 300) }, [])
  return <div className="grid w-80 gap-4">
    <GlassMaskedInput id="a" aria-label="Plate" mask="@@-###-@@" uppercase value={plate} onValueChange={(v) => { log('la', v); setPlate(v) }} />
    <GlassMaskedInput id="b" aria-label="Tax" mask="##-###-####" value={data?.tax ?? ''} onValueChange={(v) => { log('lb', v); setData({ tax: v }) }} />
    <GlassMaskedInput id="c" aria-label="Trim" mask="@@@ @@@" literals value={plate} onValueChange={(v) => setPlate(v.trim())} />
    <GlassMaskedInput id="d" aria-label="iban" mask={['@@## **** **** **** **** **', '@@## **** **** **** **** **** **** **']} uppercase />
    <button onClick={() => setData({ tax: '' })}>empty</button>
  </div>
}
export const Checkout = () => {
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  const [card, setCard] = useState<any>(null)
  return <GlassForm className="grid w-full max-w-md gap-5" onSubmit={async (data: any) => { log('sent', [...(data instanceof FormData ? data : new FormData(data.currentTarget))]); await new Promise((r) => setTimeout(r, 200)); if (w.bad) return { errors: w.bad }; log('card', card) }}>
    <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /></GlassField>
    <GlassAddressInput legend="Shipping address" name="ship" required value={address} onValueChange={(a) => { log('address', a); setAddress(a) }}
      loadOptions={async (q, signal, country) => { log('asked', [q, country]); await new Promise((r) => setTimeout(r, 80)); return [{ value: '1', label: '1 Main St', description: 'Reno', address: { line1: '1 Main St', city: 'Reno', region: 'NV', postalCode: '89501' } }, { value: '2', label: '12 Main St', description: 'Sparks', address: { line1: '12 Main St', city: 'Sparks', region: 'NV', postalCode: '89431', country: 'US' } }] }} />
    <GlassField><GlassFieldLabel>Card</GlassFieldLabel>
      <GlassCardInput required className="w-full" onValueChange={(c, { complete }) => setCard(complete ? c : null)} />
      <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassButton type="submit">Pay</GlassButton><GlassButton type="reset">Clear</GlassButton>
  </GlassForm>
}
export const Zones = () => {
  const [z, setZ] = useState<string | null>(null)
  const [many, setMany] = useState<string[]>(['Asia/Tokyo'])
  const [c, setC] = useState<string | null>('fr')
  return <div className="grid w-80 gap-4">
    <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker value={z} onValueChange={(v) => { log('z', v); setZ(v) }} className="w-full" /></GlassField>
    <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker value={c} onValueChange={(v) => { log('c', v); setC(v) }} suggested={['GE', 'TR']} className="w-full" /></GlassField>
    <GlassMultiSelect aria-label="Zones" {...useTimeZoneOptions({ chosen: many })} value={many} onValueChange={setMany} />
    <button onClick={() => { setZ('Europe/Paris'); setC('DE') }}>set</button><output>{z}|{c}</output>
  </div>
}
export const InDialog = () => <GlassDialog><GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Card</GlassDialogTitle>
  <GlassCardInput required className="w-full" /><GlassMaskedInput aria-label="m" mask="##-##" className="w-full" /><GlassCountryPicker aria-label="Country" className="w-full" /><GlassTimeZonePicker aria-label="Zone" className="w-full" /></GlassDialogContent></GlassDialog>
