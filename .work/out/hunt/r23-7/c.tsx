import { useEffect, useState, type ReactNode } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (w[k] = [...(w[k] ?? []), v])
export const useBusy = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 100); return () => clearInterval(t) }, []); return n }
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const all = ['548 Market Street', '12 Market Road', '9 Marketplace', '77 Mark Lane', '1 Marken', '2 Marker', '3 Marker', '4 Marker', '5 Marker', '6 Marker']
export function Addr() {
  useBusy()
  const [v, set] = useState<Partial<GlassAddress> | null>({ country: 'US', line2: null as never })
  return <GlassAddressInput legend="Ship to" name="s" required value={{ ...v }} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }}
    onValueChange={(a) => { log('addr', a); set(a) }}
    loadOptions={async (q, signal, country) => { log('asked', [q, country]); await wait(150); if (w.fail) throw new Error('x'); return all.filter((l) => l.toLowerCase().includes(q.toLowerCase())).map((l, i) => ({ value: String(i), label: l, description: 'San Francisco', address: async () => { await wait(300); return { country: 'us', line1: l, city: 'San Francisco', region: 'California', postalCode: '94104' } } })) }} />
}
/** From an API: first nothing, then there. */
export function AddrLate() {
  const [v, set] = useState<Partial<GlassAddress> | null>(null)
  const [regions, give] = useState<any>(undefined)
  w.set = set; w.give = give
  return <GlassAddressInput aria-label="Address" value={v} regions={regions} onValueChange={(a) => { log('addr', a); set(a) }} />
}
export function AddrForm() {
  return <div style={{ width: 240 }}><GlassForm onSubmit={(s: any) => { log('sent', s) }}><GlassAddressInput legend="Lieferadresse für Ihre Bestellung" name="s" required defaultValue={{ country: 'DE' }} labels={{ street: 'Straßenverkehrsordnungsnummer und Hausnummer', postalCode: 'Postleitzahlenverzeichnisnummer' }} optionalLabel="Freiwillige Angabe" /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></div>
}
export function Pin() {
  useBusy()
  const [v, set] = useState(''); const [off, setOff] = useState(false)
  return <><output data-v="">{v}</output><GlassNumberKeypad value={v} disabled={off} maxLength={4} onValueChange={(x) => set(x)} onComplete={async (p) => { log('done', p); setOff(true); await wait(500); setOff(false); set('') }} labels={{ pad: 'PIN' }} /></>
}
export function Pad() {
  useBusy()
  const [v, set] = useState('123456789012345')
  return <><output data-v="">{v}</output><GlassNumberKeypad type="decimal" value={v} onValueChange={set} /></>
}
export function PadForm() {
  return <GlassForm onSubmit={(s: any) => { log('sent', s) }}><GlassField name="amount"><GlassFieldLabel>Amount</GlassFieldLabel><GlassNumberKeypad type="decimal" required places={0} defaultValue="0" /><GlassFieldError /></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>
}
export function Dur() {
  useBusy()
  const [v, set] = useState<number | null>(5432100.7)
  w.dur = set
  return <><output data-v="">{String(v)}</output><GlassDurationPicker aria-label="Time" units={['hours', 'minutes']} step={5} value={v} onValueChange={(x) => { log('dur_', x); set(x) }} /></>
}
export function DurLimits() {
  const [m, set] = useState({ min: 30 * 60000, max: 2 * 3600000 }); w.lim = set
  const [v, sv] = useState<number | null>(null); w.dv = sv
  return <><output data-v="">{String(v)}</output><GlassDurationPicker aria-label="Time" {...m} step={15} value={v} onValueChange={(x) => { log('dur_', x); sv(x) }} /></>
}
export function DurHidden() {
  const [on, set] = useState(false); w.show = set
  return <div style={{ display: on ? undefined : 'none' }}><GlassDurationPicker aria-label="Time" units={['days', 'hours', 'minutes', 'seconds']} defaultValue={93784000} /></div>
}
export function Joy() {
  useBusy()
  const [on, set] = useState(true); w.show = set
  return <><div data-box="" style={{ display: on ? undefined : 'none' }}><GlassJoystick aria-label="Move" onValueChange={(v) => log('joy', v)} onHold={(v) => { w.holds = (w.holds ?? 0) + 1 }} /></div><button>other</button></>
}
export const Labels = () => <div style={{ width: 240 }} dir="auto"><GlassJoystick label="Kamerasteuerungseinheitsbezeichnung" /><GlassJoystick size="sm" label="カメラの向きを変えるためのスティックです" className="w-full" /></div>
