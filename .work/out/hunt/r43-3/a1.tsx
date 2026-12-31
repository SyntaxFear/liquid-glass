import { useState } from 'react'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import SA from '@/docs/demos/glass-sign-in-buttons-basic'
import SB from '@/docs/demos/glass-sign-in-buttons-glass'
import WA from '@/docs/demos/glass-weather-card-basic'
import WB from '@/docs/demos/glass-weather-card-glass'
const I = () => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
const W = () => window as any
export const SignDemos = () => <div className="flex flex-col gap-6"><SA /><SB /></div>
export function Sign() {
  const [o, set] = useState<any>({}); W().set = (n: any) => set((a: any) => ({ ...a, ...n })); W().told ??= []
  return <div className="flex w-full max-w-96 flex-col gap-4" id="root1">
    <GlassSignInButtons onSignIn={(v) => { W().told.push(v); return W().how?.() }} last="email" {...o} data-testid="g" id="g">
      <GlassSignInButton value="email" icon={<I />} aria-describedby="x" title="mail" onClick={() => W().told.push('click')} ref={(e) => { W().one = e }}>Continue with email</GlassSignInButton>
      <GlassSignInButton value="passkey" icon={<I />} name="n">Continue with a passkey</GlassSignInButton>
      <GlassSignInButton value="work" icon={<I />} asChild className="mine"><a href="#work" id="lnk">Continue with work</a></GlassSignInButton>
      <GlassSignInButton value="none" disabled>Off</GlassSignInButton>
      <GlassSignInButton value="offl" asChild disabled><a href="#off" id="offl">Off link</a></GlassSignInButton>
    </GlassSignInButtons></div>
}
export const SignVar = () => <div className="grid w-full max-w-3xl gap-6 md:grid-cols-2">
  <div className="rounded-3xl bg-[#0f766e] p-6"><GlassSignInButtons variant="glass" size="md" last="b" lastLabel="Zuletzt benutzt" error={<>No <b>luck</b></>}><GlassSignInButton value="a" icon={<I />}>Email</GlassSignInButton><GlassSignInButton value="b">No icon</GlassSignInButton></GlassSignInButtons></div>
  <GlassPanel className="p-5"><GlassSignInButtons layout="row" size="md" last="b" pending="b" pendingLabel="Un momento"><GlassSignInButton value="a" icon={<I />}>Email</GlassSignInButton><GlassSignInButton value="b" icon={<I />}>Passkey</GlassSignInButton><GlassSignInButton value="c">Work</GlassSignInButton></GlassSignInButtons></GlassPanel>
  <GlassPanel className="p-5"><GlassSignInButtons size="md" disabled last="a" className="w-60"><GlassSignInButton value="a" icon={<I />}>Email</GlassSignInButton><GlassSignInButton value="b" asChild><a href="#z" id="z">Passkey</a></GlassSignInButton></GlassSignInButtons></GlassPanel>
  <div className="rounded-3xl bg-[#0f766e] p-6"><GlassSignInButtons variant="glass" layout="row" last="b"><GlassSignInButton value="a" icon={<I />}>Email</GlassSignInButton><GlassSignInButton value="b">Passkey</GlassSignInButton><GlassSignInButton value="c" icon={<I />}>Work account</GlassSignInButton></GlassSignInButtons></div>
</div>
const hrs = [{ time: '2026-10-16T00:00', temperature: null, condition: 'fog' }, { time: '2026-10-16T12:30', temperature: -0.4, condition: 'wind', rain: 0 }, { time: '2026-10-16T23:00', temperature: -12, condition: 'storm', rain: 1.2 }, { time: '2026-10-16T13:00', temperature: 100, condition: 'snow', rain: 0.05, night: true }] as const
const dys = [{ date: 'Tomorrow', condition: 'drizzle', high: null, low: 3 }, { date: '2026-10-17', condition: 'fog', high: 104, low: -4, rain: 0.4 }, { date: '2026-10-18', condition: 'wind', high: 5, low: 5 }] as const
export const WeatherDemos = () => <div className="flex flex-col gap-6"><WA /><WB /></div>
export function Weather() {
  const [o, set] = useState<any>({}); W().set = (n: any) => set((a: any) => ({ ...a, ...n }))
  return <GlassWeatherCard place={<>Porto <i>Foz</i></>} temperature={null} condition="partly-cloudy" night high={null} low={-0.2} hours={hrs} days={dys} note={<>By <a href="#m">Met</a></>} unit="fahrenheit" hour12={false} conditionLabels={{ fog: 'Nebel', 'partly-cloudy': 'Wolkig' }} highLabel="Hoch" lowLabel="Tief" rainLabel="Regen" hoursLabel="Stunden" daysLabel="Tage" emptyLabel="Nichts" id="wx" data-x="1" ref={(e) => { W().el = e }} {...o} />
}
export const WeatherVar = () => <div className="flex flex-wrap items-start gap-5 rounded-3xl bg-[#7dd3fc] p-5">
  <GlassWeatherCard variant="glass" place="San Francisco International Airport" temperature={-12} condition="storm" night high={104} low={-40} hours={hrs} days={dys} note="Updated 14:05" />
  <GlassWeatherCard variant="glass" place="Rio" temperature={38} condition="partly-cloudy" night hours={[...hrs, ...hrs, ...hrs]} className="w-44" note="x" />
  <GlassWeatherCard place="Tbilisi" temperature={3} condition="wind" days={dys} locale="ka" className="w-72" />
  <GlassWeatherCard place="Kairo" temperature={31} condition="fog" days={dys} hours={hrs} locale="ar-EG" hour12 className="w-72" />
</div>
