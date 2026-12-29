import { useState } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = window as any
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const US = { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }
const full = { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }
const load = async (q: string) => { await wait(60); return [{ value: '1', label: '548 Market Street', description: 'San Francisco', address: async () => { await wait(700); if (w.fail) { w.fail = false; throw new Error('no') } return full } }, { value: '2', label: '12 Broadway', description: 'New York', address: { line1: '12 Broadway', city: 'New York', region: 'New York', postalCode: '10004', country: 'US' } }].filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) }
const Shell = ({ children, server }: any) => <GlassForm onSubmit={async (d: any) => { const o = d; w.sent = [...(w.sent ?? []), o]; await wait(150); if (server && o['ship.postalCode'] === '00000') return { 'ship.postalCode': 'Not in this city.', 'ship.city': 'Check the city.' } as any }}><GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue="Ann" className="w-full" /></GlassField>{children}<GlassFormSubmit>Save</GlassFormSubmit><GlassButton type="reset">Reset</GlassButton><GlassFormMessage sent="Thank you." /></GlassForm>
/** The page knows the city of a ZIP. */
export const Zip = () => { const [v, set] = useState<Partial<GlassAddress>>({ country: 'US' }); w.v = v; return <Shell server><GlassAddressInput legend="Ship to" name="ship" required regions={US} value={v} onValueChange={(n) => set(n.postalCode === '94104' && n.city === '' ? { ...n, city: 'San Francisco', region: 'CA' } : n)} /></Shell> }
export const Upper = () => { const [v, set] = useState<Partial<GlassAddress>>({ country: 'GB' }); w.v = v; return <Shell><GlassAddressInput legend="Ship to" name="ship" required value={v} onValueChange={(n) => { w.n = (w.n ?? 0) + 1; set({ ...n, postalCode: n.postalCode.toUpperCase() }) }} /></Shell> }
export const Kept = () => { const [v, set] = useState<Partial<GlassAddress>>({ country: 'US' }); w.v = v; return <Shell server><GlassAddressInput legend="Ship to" name="ship" required regions={US} loadOptions={load} value={v} onValueChange={set} /></Shell> }
export const Free = () => <Shell server><GlassAddressInput legend="Ship to" name="ship" required regions={US} loadOptions={load} defaultValue={{ country: 'US', city: 'Boston' }} onValueChange={(n) => { w.v = n }} /></Shell>
export const Code = () => { const [a, A] = useState('const one = 1\nconst two = 2\n'), [b, B] = useState('abc def'), [c, C] = useState('late text'), [d, De] = useState('num 12'); w.c = c; return <div className="flex flex-col gap-4"><GlassCodeEditor aria-label="upper" lang="js" value={a} onValueChange={(n) => A(n.toUpperCase())} /><GlassCodeEditor aria-label="refuse" lang="js" value={b} onValueChange={(n) => { if (!/z/.test(n)) B(n) }} /><GlassCodeEditor aria-label="late" lang="js" value={c} onValueChange={(n) => setTimeout(() => C(n.replace(/q/g, 'Q')), 80)} /><GlassCodeEditor aria-label="same" lang="js" value={d} onValueChange={De} /></div> }
const R = [{ label: 'A', seats: ['A1', 'A2', null, 'A3', 'A4'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3', 'B4'] }]
export const Hall = () => { const [v, set] = useState<string[]>([]), [t, T] = useState(['A3']); w.T = T; w.v = v; w.both = (a: string[], b: string[]) => { set(a); T(b) }; return <GlassSeatPicker aria-label="Seats" rows={R} taken={t} value={v} onValueChange={set} /> }
/** The server is asked at each press, and answers with the hall. */
export const HallAsk = () => { const [v, set] = useState<string[]>([]), [t, T] = useState(['A3']); w.v = v; return <GlassSeatPicker aria-label="Seats" rows={R} taken={t} value={v} onValueChange={(n) => { w.say = [...(w.say ?? []), n.join()]; set(n); if (n.includes('B1')) setTimeout(() => T(['A3', 'B1']), 150) }} /> }
export const HallFree = () => { const [t, T] = useState(['A3']); w.T = T; return <GlassSeatPicker aria-label="Seats" rows={R} taken={t} onValueChange={(n) => { w.v = n }} /> }
export const Wheel = () => <Shell><GlassField name="m"><GlassFieldLabel>Month</GlassFieldLabel><GlassWheelPicker required><GlassWheel aria-label="Month" options={['January', 'February', 'September'].map((x) => ({ value: x, label: x }))} /></GlassWheelPicker></GlassField></Shell>
void GlassButton
