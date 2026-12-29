import { useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: any) => void (w[n] = [...(w[n] ?? []), v])
export const Undo = () => <div className="grid w-80 gap-4"><GlassMaskedInput id="m" aria-label="m" mask="@@-###-@@" uppercase onValueChange={(v) => log('said', v)} /><GlassCardInput id="c" /><GlassPhoneInput id="f" aria-label="p" defaultCountry="US" /></div>
export const Rtl = () => <div className="grid w-full gap-4"><GlassMaskedInput aria-label="m" mask="@@-###-@@" uppercase defaultValue="ab1" start="No." end="ok" /><GlassCardInput className="w-full" /><GlassCountryPicker aria-label="c" defaultValue="GB" /><GlassTimeZonePicker aria-label="z" defaultValue="Asia/Kolkata" /></div>
const REGIONS = { US: [{ value: 'CA', label: 'California' }, { value: 'NV', label: 'Nevada' }], CA: [{ value: 'ON', label: 'Ontario' }] }
export const Regions = () => { const [a, set] = useState<any>({ country: 'US', region: 'NV', city: 'Reno' }); const [r, setR] = useState<any>(undefined); w.late = () => setR(REGIONS); w.set = set
  return <><GlassAddressInput aria-label="Address" regions={r} value={a} onValueChange={set} countries={['us', 'ca', 'de', 'jp']} suggested={['de']} /><output>{JSON.stringify(a)}</output></> }
export const Twice = () => <div className="flex gap-3">{['shipping', 'billing'].map((k) => <GlassAddressInput key={k} legend={k} name={k} autoComplete={k} defaultValue={{ country: k === 'shipping' ? 'DE' : 'JP' }} loadOptions={async () => { throw new Error('x') }} />)}</div>
