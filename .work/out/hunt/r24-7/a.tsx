import { useEffect, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const L = ((window as any).log = [] as any[])
// a desk of clocks: choose a place, seconds on and off, 12 in a folding grid
export function Desk() {
  const [zone, setZone] = useState('Europe/London'); const [sec, setSec] = useState(true); const [at, setAt] = useState<string | undefined>()
  return <div className="flex flex-col gap-4">
    <GlassTabs aria-label="Zone" value={zone} onValueChange={setZone} options={[{ value: 'Europe/London', label: 'London' }, { value: 'Asia/Tokyo', label: 'Tokyo' }, { value: 'Asia/Kolkata', label: 'Delhi' }]} />
    <div className="flex gap-2"><button id="sec" onClick={() => setSec(!sec)}>seconds</button><button id="at" onClick={() => setAt(at ? undefined : '2026-10-16T09:00Z')}>call</button></div>
    <GlassPanel className="flex items-center justify-between p-4"><div>Now there</div><GlassAnalogClock id="main" timeZone={zone} seconds={sec} at={at} size="md" label={zone} /></GlassPanel>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{['America/New_York', 'Europe/Paris', 'Asia/Tokyo', 'Australia/Sydney'].map((z) => <GlassCard key={z} className="flex flex-col items-center p-4"><GlassAnalogClock timeZone={z} variant="bare" className="w-full" label={z.split('/')[1].replace('_', ' ')} /></GlassCard>)}</div>
    <GlassDialog><GlassDialogTrigger asChild><GlassButton>Meet</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>When?</GlassDialogTitle><div className="flex justify-around"><GlassAnalogClock size="sm" timeZone="Asia/Tokyo" label="Aiko" /><GlassAnalogClock size="sm" timeZone="Europe/Rome" label="Luca" /></div></GlassDialogContent></GlassDialog>
  </div>
}
// a weather page: search a place, loading, error, there again; hours change
const DATA: any = {
  Oslo: { temperature: -2, condition: 'snow', high: 1, low: -7, hours: Array.from({ length: 24 }, (_, i) => ({ time: `2026-10-16T${String(i).padStart(2, '0')}:00`, temperature: i - 12, condition: 'snow', night: i < 7 || i > 18 })), days: Array.from({ length: 10 }, (_, i) => ({ date: `2026-10-${17 + i}`, condition: i % 2 ? 'rain' : 'clear', low: -9 + i, high: i, rain: i % 2 ? 0.5 : 0 })) },
  Cairo: { temperature: 41, condition: 'clear', high: 43, low: 25, hours: Array.from({ length: 6 }, (_, i) => ({ time: `2026-10-16T${12 + i}:30`, temperature: 41 - i, condition: 'clear' })), days: [] },
}
export function Weather() {
  const [q, setQ] = useState('Oslo'); const [d, setD] = useState<any>(null); const [f, setF] = useState(false)
  useEffect(() => { let on = true; setD(null); wait().then(() => on && setD(DATA[q] ?? 'none')); return () => { on = false } }, [q])
  const c = (n: number | null | undefined) => (n == null ? n : f ? (n * 9) / 5 + 32 : n)
  const ok = d && d !== 'none'
  return <div className="flex flex-col gap-3"><GlassTabs aria-label="Place" value={q} onValueChange={setQ} options={['Oslo', 'Cairo', 'Atlantis'].map((v) => ({ value: v, label: v }))} />
    <button id="f" onClick={() => setF(!f)}>F</button>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassWeatherCard id="w" place={q} temperature={ok ? c(d.temperature)! : null} condition={ok ? d.condition : 'cloudy'} high={c(ok ? d.high : null)} low={c(ok ? d.low : null)} unit={f ? 'fahrenheit' : 'celsius'} hours={ok ? d.hours.map((h: any) => ({ ...h, temperature: c(h.temperature)! })) : []} days={ok ? d.days.map((h: any) => ({ ...h, low: c(h.low)!, high: c(h.high)! })) : []} note={d === 'none' ? 'We do not know this place' : 'Looked up at 14:00'} />
      <a href="#x" onClick={() => L.push('link')}><GlassWeatherCard place="Your home" temperature={12} condition="fog" high={14} low={9} /></a>
    </div></div>
}
// a wallet of tilting tickets: buttons, link round, in a dialog, in a scroller
export function Wallet() {
  const [n, setN] = useState(0); const [on, setOn] = useState(true); const [t, setT] = useState('')
  return <div className="flex flex-col gap-4"><GlassToaster /><button id="tog" onClick={() => setOn(!on)}>tilt {String(on)}</button>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <GlassTiltCard id="t1" tilt={on ? 12 : 0} className="flex h-52 flex-col justify-between p-5"><GlassTiltLayer depth={50}><h3 className="text-xl font-semibold">Night at the opera</h3></GlassTiltLayer><GlassInput id="f" aria-label="Name" value={t} onValueChange={setT} /><GlassTiltLayer depth={30}><GlassButton size="sm" id="use" onClick={async () => { setN(n + 1); await wait(); toast('Used') }}>Use {n}</GlassButton></GlassTiltLayer></GlassTiltCard>
      <a id="lnk" href="#gone" className="block rounded-[28px]"><GlassTiltCard variant="bare" className="h-52 overflow-hidden bg-[#2f5d46] p-5 text-white">Porto<GlassTiltLayer depth={-40} className="absolute inset-0"><span className="absolute top-10 left-10 size-20 rounded-full bg-amber-300" /></GlassTiltLayer></GlassTiltCard></a>
    </div>
    <GlassDialog><GlassDialogTrigger asChild><GlassButton>Show</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your card</GlassDialogTitle><GlassTiltCard id="t3" className="h-40 p-5">Member 12<GlassTiltLayer className="mt-4">Gold</GlassTiltLayer></GlassTiltCard></GlassDialogContent></GlassDialog></div>
}
// features with a filter; cards come and go under the light; a link round and a button in
export function Features() {
  const [k, setK] = useState('all'); const all = ['Fast', 'Safe', 'Small', 'Open', 'Kind', 'Quiet']; const [v, setV] = useState<'plain' | 'glass'>('plain')
  return <div className="flex flex-col gap-4"><button id="v" onClick={() => setV(v === 'plain' ? 'glass' : 'plain')}>look</button><GlassTabs aria-label="Which" value={k} onValueChange={setK} options={[{ value: 'all', label: 'All' }, { value: 'some', label: 'Some' }]} />
    <GlassSpotlightGroup id="g" className="grid grid-cols-1 gap-3 sm:grid-cols-3">{all.filter((_, i) => k === 'all' || i % 2).map((x) => <GlassSpotlightCard variant={v} key={x} id={x} className="flex h-40 flex-col p-5"><h3>{x}</h3><p className="text-sm opacity-70">A few words</p><GlassButton size="sm" className="mt-auto self-start" onClick={() => L.push(x)}>More</GlassButton></GlassSpotlightCard>)}</GlassSpotlightGroup>
    <a href="#p" id="alink" className="block"><GlassSpotlightCard id="solo" className="p-5">Alone, a link</GlassSpotlightCard></a></div>
}
