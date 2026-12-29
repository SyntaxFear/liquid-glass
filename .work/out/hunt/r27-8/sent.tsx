import { useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const kept = { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const S = ({ address, after, server }: any) => {
  const [value, set] = useState<Partial<GlassAddress> | null>(kept), [who, name] = useState('Ann')
  return (
    <GlassForm onSubmit={async () => { await wait(300); name(server ? 'Ann Lee' : ''); set(server ? { ...kept, line1: '548 MARKET ST', postalCode: '94104-5401' } : null); if (after) await wait(after) }}>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={who} onValueChange={name} className="w-full" /></GlassField>
      {address && <GlassAddressInput legend="Ship to" name="ship" required value={value} onValueChange={set} />}
      <GlassFormSubmit>Save</GlassFormSubmit><GlassFormMessage sent="Thank you. It is on its way." />
    </GlassForm>
  )
}
export const Emptied = () => <S address />
export const Corrected = () => <S address server />
export const Without = () => <S />
