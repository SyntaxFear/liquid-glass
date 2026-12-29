import { useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
const w = window as any, q = new URLSearchParams(location.search), ms = q.get('ms'), R = { US: [{ value: 'NY', label: 'New York' }, { value: 'CA', label: 'California' }] }
export const Zip = () => { const [a, set] = useState<any>({ country: 'US' }); w.a = a; w.set = set
  const change = (next: any) => { const fill = () => set((now: any) => ({ ...now, city: 'Troy', region: 'NY' })); set(next); if (next.postalCode === '12180' && a.postalCode !== '12180') { if (ms) setTimeout(fill, +ms); else set({ ...next, city: 'Troy', region: 'NY' }) } }
  return <GlassForm className="w-[36rem] max-w-full" onSubmit={async (v: any) => { w.sent = v; w.n = (w.n ?? 0) + 1; if (q.has('srv') && w.n === 1) return { 'ship.city': 'We do not go there.' }; if (q.has('clear')) set({ country: 'US' }) }}><GlassAddressInput required name="ship" legend="Ship to" regions={q.has('list') ? R : undefined} value={a} onValueChange={change} /><GlassFormMessage sent="Thank you." /><GlassFormReset /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm> }
