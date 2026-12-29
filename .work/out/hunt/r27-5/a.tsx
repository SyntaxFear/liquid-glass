import { useEffect, useMemo, useState } from 'react'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
const w = window as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const I = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9" /></svg>
const days = (n: number, from = 0) => Array.from({ length: n }, (_, i) => { const o = 100 + Math.round(20 * Math.sin((i + from) / 3)), c = 100 + Math.round(20 * Math.sin((i + from + 1) / 3)); return { day: new Date(Date.UTC(2026, 9, 1 + i + from)).toISOString().slice(0, 10), open: o, high: Math.max(o, c) + 4, low: Math.min(o, c) - 4, close: c } })
export const Candles = () => {
  const [on, set] = useState<number | null>(null)
  const data = useMemo(() => days(20), [])
  return <div className="grid gap-6 max-w-xl"><GlassCandlestickChart aria-label="Coffee" data={data} x="day" active={on} onActiveChange={(i) => { log('active')(i); set(i) }} /><GlassChart aria-label="Close" data={data} x="day" series={[{ key: 'close', label: 'Close' }]} active={on} onActiveChange={set} mark="bar" /></div>
}
export const Live = () => {
  const [data, set] = useState<ReturnType<typeof days>>([])
  useEffect(() => { let n = 0; const t = setInterval(() => { n++; set(n < 3 ? [] : days(20, 0).map((d, i) => i === 19 ? { ...d, close: d.close + (n % 5), high: d.high + 5 } : d)) }, 300); return () => clearInterval(t) }, [])
  return <GlassCandlestickChart aria-label="Live" data={data} x="day" format={{ style: 'currency', currency: 'USD' }} />
}
export const Hidden = () => {
  const [t, set] = useState('a')
  return <div><GlassTabs aria-label="T" value={t} onValueChange={set} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /><div style={{ display: t === 'b' ? 'block' : 'none' }}><GlassCandlestickChart aria-label="H" data={days(20)} x="day" /></div></div>
}
export const Odd = () => <div className="grid gap-4 w-80"><GlassCandlestickChart aria-label="one" data={days(1)} x="day" /><GlassCandlestickChart aria-label="flat" data={days(3).map((d) => ({ ...d, open: 5, high: 5, low: 5, close: 5 }))} x="day" /><GlassCandlestickChart aria-label="many" data={days(400)} x="day" /><GlassCandlestickChart aria-label="tiny" data={days(20).map((d) => ({ ...d, open: d.open / 1e6, high: d.high / 1e6, low: d.low / 1e6, close: d.close / 1e6 }))} x="day" format={{ maximumSignificantDigits: 3 }} /></div>
export const Pin = () => {
  const [pin, set] = useState(''); const [busy, wait] = useState(false); const [bad, setBad] = useState(false)
  return <div className="grid gap-4 w-72"><GlassOtpInput aria-label="PIN" length={4} value={pin} onValueChange={set} invalid={bad} /><GlassNumberKeypad value={pin} onValueChange={(v) => { setBad(false); set(v) }} maxLength={4} disabled={busy} onComplete={async (v) => { log('done')(v); wait(true); await new Promise((r) => setTimeout(r, 400)); wait(false); setBad(true); set('') }} /></div>
}
export const PinNow = () => { const [pin, set] = useState(''); return <div><output>{pin}</output><GlassNumberKeypad value={pin} onValueChange={set} maxLength={4} onComplete={(v) => { log('done')(v); if (v !== '2580') set('') }} /></div> }
export const PadForm = () => <GlassForm onSubmit={((e: any) => { e.preventDefault?.(); log('sent')(1) }) as any}><GlassField name="amount"><GlassFieldLabel>Amount</GlassFieldLabel><GlassNumberKeypad type="decimal" required /><GlassFieldError /></GlassField><GlassButton type="submit">Pay</GlassButton><GlassButton type="reset">Reset</GlassButton></GlassForm>
export const Docks = () => {
  const [open, set] = useState<string[]>([])
  return <div style={{ height: 1500 }}><button id="under" style={{ position: 'fixed', left: 8, bottom: 30 }} onClick={() => log('under')(1)}>Help</button><GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
    {['Mail', 'Notes', 'Music', 'Maps', 'Photos', 'Clock', 'Files'].map((n, i) => <GlassDockItem key={n} label={n} icon={<I />} badge={i === 0 ? 120 : i === 1 ? 'New' : 0} running={open.includes(n)} onSelect={async () => { log('sel')(n); await new Promise((r) => setTimeout(r, 300)); set((o) => [...o, n]) }} />)}
    <GlassDockSeparator /><GlassDockItem label="Help" icon={<I />} asChild><a href="#help" /></GlassDockItem><GlassDockItem label="Off" icon={<I />} disabled onSelect={() => log('sel')('Off')} />
  </GlassDock></div>
}
export const Spots = () => { const [n, set] = useState(3); const [v, setV] = useState<'plain' | 'glass'>('plain'); w.n = set; w.v = setV; return <GlassSpotlightGroup className="grid grid-cols-3 gap-3">{Array.from({ length: n }, (_, i) => <GlassSpotlightCard key={i} variant={v} className="p-5"><a href="#x">Card {i}</a><p>Words of it</p><button onClick={() => log('btn')(i)}>Do {i}</button></GlassSpotlightCard>)}</GlassSpotlightGroup> }
export const Says = () => <div className="grid gap-4"><div className="grid grid-cols-3 gap-4"><GlassTestimonial name="Ana Beridze" description="Runs a bakery" rating={5}>We were open again by noon.</GlassTestimonial><GlassTestimonial name="Mateo Silva" href="https://example.com" lines={2} rating={4.5} trailing="May 2026">It took a moment to learn, and then it was the only thing we used for the whole of the season; I would not go back to what we had before, and neither would anyone here in the shop at all.</GlassTestimonial><GlassTestimonial variant="plate" name="Hana Mori" avatar={null}>Good.</GlassTestimonial></div><div className="flex gap-4"><GlassTestimonial name="A B">One</GlassTestimonial><GlassTestimonial size="lg" name="C D">Two two two</GlassTestimonial></div></div>
