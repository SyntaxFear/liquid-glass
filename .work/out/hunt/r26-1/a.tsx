import { useEffect, useRef, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import SignBasic from '@/docs/demos/glass-sign-in-buttons-basic'
import SignGlass from '@/docs/demos/glass-sign-in-buttons-glass'
import ClockBasic from '@/docs/demos/glass-analog-clock-basic'
import ClockPlaces from '@/docs/demos/glass-analog-clock-places'
import CandleBasic from '@/docs/demos/glass-candlestick-chart-basic'
import CandleRange from '@/docs/demos/glass-candlestick-chart-range'
import WeatherBasic from '@/docs/demos/glass-weather-card-basic'
import WeatherGlass from '@/docs/demos/glass-weather-card-glass'

const w = () => window as any
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={12} cy={12} r={8} /></svg>
const Head = ({ title }: { title: string }) => <header className="mb-6 flex items-center justify-between"><h1 className="text-xl font-semibold">{title}</h1><GlassButton size="sm">Menu</GlassButton></header>

export const DemosA = () => <div className="flex flex-col items-center gap-8"><SignBasic /><SignGlass /><ClockBasic /><ClockPlaces /></div>
export const DemosB = () => <div className="flex flex-col items-center gap-8"><CandleBasic /><CandleRange /><WeatherBasic /><WeatherGlass /></div>

/** A page to sign in: fails once, then works; the way is kept for the next visit. */
export function Login() {
  const [who, setWho] = useState<string | null>(null)
  const [last, setLast] = useState<string | null>(null)
  const tries = useRef(0)
  useEffect(() => setLast(localStorage.getItem('way')), [])
  if (who) return <div><Head title="Trips" /><p id="in">Signed in with {who}</p><GlassButton onClick={() => setWho(null)}>Sign out</GlassButton></div>
  return (
    <div>
      <Head title="Trips" />
      <GlassPanel className="mx-auto w-full max-w-sm p-6">
        <form onSubmit={(e) => { e.preventDefault(); w().sent = (w().sent ?? 0) + 1 }} className="flex flex-col gap-3">
          <GlassInput name="mail" aria-label="Email" placeholder="you@example.com" />
          <GlassSignInButtons last={last} onSignIn={async (way) => {
            w().told = [...(w().told ?? []), way]
            await new Promise((d) => setTimeout(d, 500))
            if (way === 'passkey' && tries.current++ < 2) throw new Error('nope')
            localStorage.setItem('way', way); setWho(way)
          }}>
            <GlassSignInButton value="email" icon={<Dot />}>Continue with email</GlassSignInButton>
            <GlassSignInButton value="passkey" icon={<Dot />}>Continue with a passkey</GlassSignInButton>
            <GlassSignInButton value="work" icon={<Dot />} asChild><a href="#work">Continue with work</a></GlassSignInButton>
          </GlassSignInButtons>
        </form>
      </GlassPanel>
      <footer className="mt-6 text-sm">Terms and privacy</footer>
    </div>
  )
}
/** The same in a dialog that closes as it works. */
export function LoginDialog() {
  const [open, setOpen] = useState(false)
  return <div><Head title="Shop" /><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger asChild><GlassButton>Sign in</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle>
    <GlassSignInButtons onSignIn={async (way) => { await new Promise((d) => setTimeout(d, 400)); if (way === 'b') throw 1; setOpen(false) }} last="b">
      <GlassSignInButton value="a" icon={<Dot />}>Email</GlassSignInButton><GlassSignInButton value="b" icon={<Dot />}>Passkey</GlassSignInButton></GlassSignInButtons></GlassDialogContent></GlassDialog></div>
}
export function Clocks() {
  const [zone, setZone] = useState('Europe/London')
  return <div><Head title="Offices" /><div className="flex items-center gap-4"><GlassAnalogClock seconds aria-label="Local time" size="sm" /><GlassSelect aria-label="City" value={zone} onValueChange={(v: any) => setZone(v)} options={['Europe/London', 'Asia/Tokyo', 'Asia/Kolkata', 'America/New_York'].map((value) => ({ value, label: value }))} /></div>
    <GlassPanel className="mt-4 grid grid-cols-2 gap-4 p-4 sm:grid-cols-4"><GlassAnalogClock label={zone} timeZone={zone} size="md" seconds color="#e11d48" /><GlassAnalogClock label="Bare" timeZone={zone} variant="bare" className="w-full" /><GlassAnalogClock at="2026-10-16T09:00Z" timeZone="Nowhere/X" label="Unknown" size="md" /><GlassAnalogClock at="2026-10-16T09:00Z" timeZone="Asia/Tokyo" label="Kick-off" numerals size="md" /></GlassPanel></div>
}
const row = (i: number, close = 100 + 8 * Math.sin((i + 1) / 3)) => { const open = 100 + 8 * Math.sin(i / 3); return { t: new Date(Date.UTC(2026, 9, 1, 9, i * 5)).toISOString(), open, close, high: Math.max(open, close) + 2, low: Math.min(open, close) - 2 } }
export function Live() {
  const [rows, setRows] = useState<ReturnType<typeof row>[]>([])
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => { w().load = (n: number) => setRows(Array.from({ length: n }, (_, i) => row(i))); w().tick = (c: number) => setRows((r) => [...r.slice(0, -1), { ...r[r.length - 1], close: c, high: Math.max(c, r[r.length - 1].high), low: Math.min(c, r[r.length - 1].low) }]); w().add = () => setRows((r) => [...r, row(r.length)]) }, [])
  return <div><Head title="Coffee" /><p id="a">{String(active)}</p><GlassPanel className="p-4"><GlassCandlestickChart aria-label="Coffee" data={rows} x="t" format={{ style: 'currency', currency: 'USD' }} onActiveChange={setActive} upTone="blue" downTone="orange" height={220} /></GlassPanel></div>
}
const sky = (n: number) => Array.from({ length: 24 }, (_, i) => ({ time: `2026-10-${16 + (i + 14 > 23 ? 1 : 0)}T${String((i + 14) % 24).padStart(2, '0')}:00`, temperature: n + i % 5, condition: 'rain' as const, rain: i / 24, night: i > 5 && i < 17 }))
export function Weather() {
  const [f, setF] = useState<'c' | 'f'>('c'); const [city, setCity] = useState('Lisbon'); const [got, setGot] = useState(false)
  useEffect(() => { setGot(false); const t = setTimeout(() => setGot(true), 500); return () => clearTimeout(t) }, [city])
  const base = city === 'Lisbon' ? 16 : -12, conv = (n: number) => (f === 'c' ? n : n * 1.8 + 32)
  return <div><Head title="Weather" /><div className="mb-4 flex flex-wrap gap-3"><GlassTabs aria-label="Unit" size="sm" value={f} onValueChange={setF} options={[{ value: 'c', label: '°C' }, { value: 'f', label: '°F' }]} /><GlassTabs aria-label="City" size="sm" value={city} onValueChange={setCity} options={[{ value: 'Lisbon', label: 'Lisbon' }, { value: 'Yakutsk', label: 'Yakutsk' }]} /></div>
    <div className="flex flex-wrap gap-4"><GlassWeatherCard id="w" place={city} temperature={got ? conv(base) : null} condition="cloudy" unit={f === 'c' ? 'celsius' : 'fahrenheit'} high={got ? conv(base + 3) : null} low={got ? conv(base - 4) : null} hours={got ? sky(base).map((h) => ({ ...h, temperature: conv(h.temperature) })) : []} days={got ? [17, 18, 19].map((d) => ({ date: `2026-10-${d}`, condition: 'snow' as const, high: conv(base + d - 15), low: conv(base - d + 12), rain: 0.35 })) : []} note={got ? 'Updated now' : 'Looking it up'} /><GlassWeatherCard place="Porto" temperature={14} condition="wind" className="w-56" /></div></div>
}
