import { useState } from 'react'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const S = <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
export function Spots() {
  const [n, setN] = useState(0), [many, setMany] = useState(6)
  return (
    <main className="space-y-6 text-neutral-900 dark:text-white">
      <h1 className="text-center text-3xl font-semibold">Everything a shop needs</h1>
      <p data-out="">{n}</p><button onClick={() => setMany(many === 6 ? 7 : 6)}>more</button>
      <GlassSpotlightGroup className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: many }, (_, i) => (
          <GlassSpotlightCard key={i} className={`flex flex-col p-6 ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
            {S}
            <h2 className="mt-6 text-[17px] leading-6 font-semibold">{['Payments', 'Delivery to every door in the country', 'Returns', 'Stock', 'Tax', 'Staff', 'Extra'][i]}</h2>
            <p className="mt-1 flex-1 text-sm opacity-70">{i % 2 ? 'Short.' : 'What is paid today is in your account tomorrow, whichever card or bank it came from.'}</p>
            <GlassSoftButton className="mt-4 self-start" onClick={() => setN(n + 1)}>Read more</GlassSoftButton>
          </GlassSpotlightCard>
        ))}
      </GlassSpotlightGroup>
      <div className="relative isolate -mx-4 overflow-clip bg-[#30b0c7] p-6">
        <span className="absolute top-4 left-4 -z-10 size-40 rounded-full bg-[#ff9f0a]" />
        <GlassSpotlightCard variant="glass" className="mx-auto max-w-sm rounded-[36px] p-6"><p className="text-3xl font-semibold">$12</p><p className="mt-2 text-sm opacity-70">a month for each of you</p></GlassSpotlightCard>
      </div>
    </main>
  )
}
export function Settings() {
  const [zone, setZone] = useState<string | null>('Europe/Berlin'), [land, setLand] = useState<string | null>(null), [sent, setSent] = useState(''), [log, setLog] = useState<string[]>([])
  return (
    <main className="mx-auto max-w-lg text-neutral-900 dark:text-white">
      <h1 className="mb-4 text-2xl font-semibold">Settings</h1>
      <GlassPanel className="p-5">
        <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
          <div className="grid gap-5 sm:grid-cols-2">
            <GlassField name="country"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required suggested={['GE', 'TR']} value={land} onValueChange={(v) => { setLand(v); setLog((l) => [...l, `c:${v}`]) }} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
            <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker value={zone} onValueChange={(v) => { setZone(v); setLog((l) => [...l, `z:${v}`]) }} className="w-full" /><GlassFieldHint>For your calendar</GlassFieldHint></GlassField>
          </div>
          <div className="flex justify-end gap-2"><GlassButton type="reset">Reset</GlassButton><GlassButton type="submit" material="tinted">Save</GlassButton></div>
        </form>
      </GlassPanel>
      <p data-out="">{sent}</p><p data-log="">{log.join(' ')}</p>
      <div className="h-[600px]" />
    </main>
  )
}
const make = (n: number, base: number) => Array.from({ length: n }, (_, i) => { const at = (k: number) => base + base * 0.1 * Math.sin(k / 4) + base * 0.02 * Math.sin(k * 2.3); const o = at(i), c = at(i + 1); return { day: new Date(Date.UTC(2026, 6, 1 + i)).toISOString().slice(0, 10), open: +o.toFixed(2), high: +(Math.max(o, c) + base * 0.02).toFixed(2), low: +(Math.min(o, c) - base * 0.02).toFixed(2), close: +c.toFixed(2) } })
const SETS = { week: make(5, 64000), month: make(30, 64000), quarter: make(90, 64000) }
export function Price() {
  const [r, setR] = useState<keyof typeof SETS>('month'), [a, setA] = useState<number | null>(null), rows = SETS[r]
  return (
    <main className="text-neutral-900 dark:text-white">
      <GlassPanel className="mx-auto max-w-3xl p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-sm opacity-70">Bitcoin</h1><p className="text-2xl font-semibold tabular-nums">{(rows[a ?? rows.length - 1]?.close ?? 0).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</p></div>
          <GlassTabs aria-label="Range" size="sm" value={r} onValueChange={setR} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'quarter', label: 'Quarter' }]} /></div>
        <GlassCandlestickChart aria-label="Bitcoin by day" data={rows} x="day" xLabel="Day" active={a} onActiveChange={setA} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} />
      </GlassPanel>
      <p data-out="">{String(a)}</p>
      <div className="mt-6 grid gap-6 md:grid-cols-2"><GlassCandlestickChart aria-label="Bare" data={SETS.week} x="day" upTone="blue" downTone="orange" height={180} /><GlassCandlestickChart aria-label="None" data={[]} x="day" height={180} empty="No trades yet" /></div>
    </main>
  )
}
