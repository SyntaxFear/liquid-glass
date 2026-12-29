import { useState } from 'react'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
const w = globalThis as any; w.log = []
const all = [['Photos', 41.2e9], ['Apps', 22.8e9], ['Music', 6.1e9], ['Mail', 2e9], ['Videos', 30e9], ['System', 12e9], ['Books', 1e8], ['Trash', 3e9]] as const
export const Disk = () => { const [out, set] = useState<string[]>([]), [there, setThere] = useState(false); const data = there ? all.filter(([l]) => !out.includes(l)).map(([label, value]) => ({ label, value })) : []
  return <div className="flex flex-col gap-6"><button id="load" onClick={() => setThere(!there)}>load</button><div className="flex gap-3">{all.map(([l]) => <button key={l} data-b={l} onClick={() => set((o) => o.includes(l) ? o.filter((x) => x !== l) : [...o, l])}>{l}</button>)}</div>
    <GlassStorageMeter label="MacBook" max={128e9} data={data} /><GlassStorageMeter label="Plain" tube={false} size="sm" max={128e9} data={data} />
    <GlassPanel className="w-72 p-4"><GlassStorageMeter label="Cloud of the whole family" size="lg" max={50e9} data={data} /></GlassPanel><GlassStorageMeter label="Seats" max={10} data={[{ label: 'Pro', value: 3 }, { label: 'Free seats', value: 2, tone: 'green' }]} format={(n) => `${n} seats`} /></div> }
export const Pay = () => { const [c, set] = useState<any>(null), [d, setD] = useState<any>(null), [sent, setSent] = useState('')
  return <GlassForm className="flex max-w-lg flex-col gap-4" onSubmit={async () => { await new Promise((r) => setTimeout(r, 300)); setSent(JSON.stringify(c)); set({ number: '', expiry: '', cvc: '' }) }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput id="who" className="w-full" /></GlassField>
    <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput id="card" required className="w-full" value={c} onValueChange={(v, x) => { set(v); setD(x) }} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassField name="zip"><GlassFieldLabel>ZIP</GlassFieldLabel><GlassInput id="zip" className="w-full" /></GlassField>
    <GlassFormSubmit>Pay</GlassFormSubmit><GlassFormMessage /><p id="s">{JSON.stringify([c, d])}</p><p id="sent">{sent}</p></GlassForm> }
export const Offers = () => { const [cart, setCart] = useState(''), [total, setT] = useState(80)
  return <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
    <GlassCoupon id="one" offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2027-01-31" onApply={async (code) => { await new Promise((r) => setTimeout(r, 400)); w.log.push(code); setT(64) }} />
    <GlassCoupon id="no" offer="$10" title="Over $100" code="TEN-OFF" expires="2026-12-29" onApply={async () => { await new Promise((r) => setTimeout(r, 200)); return total > 100 }} />
    <GlassCoupon id="old" offer="Free delivery" title="Autumn" code="FALL" expires="2026-11-30" onApply={() => {}} />
    <GlassCoupon id="mine" offer="15% off" title="Shoes" code="SHOES" applied={cart === 'SHOES'} onAppliedChange={() => setCart('SHOES')} onApply={() => {}} /><GlassCoupon id="mine2" offer="5% off" title="Hats" code="HATS" applied={cart === 'HATS'} onApply={(c) => { setCart(c) }} />
    <GlassCoupon offer="Free delivery" title="Over $50" /><GlassButton onClick={() => setCart('')}>Take it out</GlassButton><div className="rounded-3xl bg-[linear-gradient(120deg,#2563eb,#f59e0b)] p-6"><GlassCoupon variant="glass" offer="2 for 1" title="Museum tickets" code="MUSEUM" onApply={() => {}} /></div></div> }
