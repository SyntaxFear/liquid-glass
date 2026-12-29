import { useState, useTransition } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
const w = window as any
const say = (n: string, v: any) => { w[n] = [...(w[n] ?? []), v] }
const kept = { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }
const US = { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }
const S = ({ fix, load, regions }: any) => {
  const [value, set] = useState<Partial<GlassAddress>>({ country: 'GB' })
  w.set = set
  return <form onSubmit={(e) => { e.preventDefault(); say('sent', Object.fromEntries(new FormData(e.currentTarget))) }}><GlassAddressInput legend="Address" name="ship" regions={regions} loadOptions={load} value={value} onValueChange={(v) => { say('said', `${v.country}|${v.line1}|${v.city}|${v.region}|${v.postalCode}`); fix(v, set) }} />
    <GlassButton type="button" onClick={() => set(kept)}>Copy</GlassButton><GlassButton type="submit">Save</GlassButton></form>
}
const none = async () => []
export const Upper = () => <S fix={(v: any, set: any) => set({ ...v, postalCode: v.postalCode.toUpperCase() })} />
export const Late = () => <S fix={(v: any, set: any) => setTimeout(() => set({ ...v, postalCode: v.postalCode.toUpperCase() }), 80)} />
export const Trim = () => <S fix={(v: any, set: any) => set({ ...v, city: v.city.replace(/[^a-z ]/gi, '') })} />
export const Refuse = () => <S fix={(v: any, set: any) => { if (!/7/.test(v.postalCode)) set(v) }} />
export const Plain = () => <S load={none} regions={US} fix={(v: any, set: any) => set(v)} />
