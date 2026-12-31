import { useEffect, useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
const W = () => window as any
const log = (...a: any[]) => { (W().heard ??= []).push(a) }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const ROWS: any[] = [
  { value: '1', label: '548 Market Street', description: 'San Francisco, CA', address: { line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' } },
  { value: '2', label: '12 Market Place', description: 'Two steps', address: async () => { await wait(700); return { line1: '12 Market Place', city: 'Boston', region: 'Massachusetts', postalCode: '02116' } } },
  { value: '3', label: '9 Market Row', description: 'Fails', address: async () => { await wait(300); throw new Error('no') } },
  { value: '4', label: 'Marktstraße 21', description: 'München', address: { country: 'DE', line1: 'Marktstraße 21', city: 'München', postalCode: '80331' } },
]
const load = async (q: string, signal: AbortSignal, country: string | null) => { log('ask', q, country); signal.addEventListener('abort', () => log('aborted', q)); await wait(200); if (q.includes('down')) throw new Error('down'); return ROWS.filter((r) => r.label.toLowerCase().includes(q.toLowerCase())) }
export function Use() {
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  const [v, setV] = useState<any>({})
  useEffect(() => void Object.assign(W(), { use: setV, address, setAddress }))
  return <div className="max-w-xl p-6 pb-96"><GlassAddressInput legend="Shipping address" value={address} onValueChange={(a, d) => { log('told', JSON.stringify(a), d.option?.value); setAddress(a) }} loadOptions={load} {...v} /></div>
}
const REG = { US: [{ value: 'CA', label: 'California' }, { value: 'MA', label: 'Massachusetts' }, { value: 'ME', label: 'Maine' }] }
export const Form = () => (
  <div className="max-w-xl p-6 pb-96">
    <GlassForm onSubmit={async (sent: any) => { log('sent', JSON.stringify(sent)); await wait(200); if (sent['billing.city'] === 'Atlantis') return { 'billing.city': 'No letter gets there.' } }}>
      <GlassAddressInput legend="Billing address" name="billing" autoComplete="billing" required defaultValue={{ country: 'US' }} regions={REG} loadOptions={load} />
      <GlassAddressInput aria-label="One" name="one" countries={['DE']} labels={{ street: 'Straße und Hausnummer', apartment: 'Zusatz', city: 'Ort', postalCode: 'Postleitzahl' }} />
      <GlassFormMessage sent="Saved." /><GlassFormSubmit>Save</GlassFormSubmit><button type="reset">Reset</button>
    </GlassForm>
  </div>
)
export const Pic = () => <div className="relative isolate p-6"><div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,#7dd3fc,#fde68a_40%,#fca5a5)]" /><GlassAddressInput className="max-w-lg" legend="Billing address" name="billing" required defaultValue={{ country: 'US', line1: '548 Market Street', region: 'CA' }} regions={REG} loadOptions={load} /></div>
