import { useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const find = async (q: string) => { log('q', q); await wait(q.length < 4 ? 700 : 150); return [{ value: q + '1', label: q + ' Market', address: { country: 'US', line1: q + ' Market', city: 'Boston', region: 'MA', postalCode: '02116' } }, { value: q + '2', label: q + ' Lane', address: { country: 'FR', line1: q + ' Lane', city: 'Lyon', region: '', postalCode: '69001' } }] }
export const Two = () => { const [a, setA] = useState<any>({ country: 'US' }), [here, setHere] = useState(true); (window as any).S = { setA, setHere }
  return <main className="p-6"><form id="f" className="grid grid-cols-2 gap-6">{here && <><GlassAddressInput aria-label="Ship" name="ship" value={a} onValueChange={(x) => { log('ship', JSON.stringify(x)); setA(x) }} loadOptions={find} /><GlassAddressInput aria-label="Bill" name="bill" defaultValue={{ country: 'US' }} loadOptions={find} /></>}</form></main> }
