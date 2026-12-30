import { useState } from 'react'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { plans, periods } from './hand'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w.log = [...(w.log ?? []), `${n}:${typeof v === 'object' ? JSON.stringify(v) : v}`])
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export function Prices() {
  const [on, turn] = useState(true), [mine, own] = useState<string | undefined>(), [list, set] = useState<any[]>(plans), [cur, money] = useState('USD'), [x, more] = useState<object>({})
  Object.assign(w, { turn, own, set, plans, money, more })
  return on ? <div className="w-[640px] text-center"><GlassPricingTable plans={list} periods={periods} currentPlan={mine} currency={cur} onChoose={async (p, q) => { log('ask', `${p}/${q}`); await (w.never ? new Promise(() => {}) : wait(300)); if (w.fail) throw new Error('no'); if (w.takes) own(p) }} compare={[{ label: 'Seats', values: { solo: 1, team: '10' } }, { label: 'Pages', values: { team: true } }]} onPeriodChange={(p) => log('period', p)} {...x} /></div> : null
}
const D = [{ label: 'Photos', value: 46.4e9 }, { label: 'Videos', value: 31.8e9 }, { label: 'Apps', value: 22.6e9 }]
export function Stores() {
  const [d, set] = useState(D), [max, setMax] = useState(128e9), [on, turn] = useState(true); Object.assign(w, { set, D, setMax, turn })
  return on ? <div className="grid w-96 gap-6 text-center"><GlassStorageMeter id="a" label="Phone" max={max} data={d} /><GlassStorageMeter id="b" label="Phone" max={max} data={d} tube={false} /></div> : null
}
const C = [{ timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Tokyo', name: 'Office' }, { timeZone: 'Asia/Tokyo', name: 'Office' }, { timeZone: 'America/New_York' }]
export function Clocks() {
  const [c, set] = useState(C); Object.assign(w, { set, C })
  return <div className="w-96 text-center"><GlassWorldClock cities={c} onRemove={(gone) => (log('rm', gone.timeZone), set((l) => l.filter((x) => x !== gone)))} /></div>
}
export function Langs() {
  const [v, set] = useState('en'), [on, turn] = useState(true), [ls, setLs] = useState<any[]>(['en', 'de', 'ja', 'ar']); Object.assign(w, { set, turn, setLs })
  return <div className="flex gap-4"><div id="mine">{on && <GlassLanguageSwitcher languages={ls} value={v} onValueChange={(x) => (log('mine', x), set(x))} />}</div><div id="own"><GlassLanguageSwitcher languages={ls} onValueChange={(x) => log('own', x)} /></div>
    <div id="links"><GlassLanguageSwitcher languages={[{ value: 'en', href: '#en' }, { value: 'de', href: '#de' }]} onValueChange={(x) => log('link', x)} /></div></div>
}
export function Sky() {
  const [p, set] = useState<any>({ place: 'Lisbon', temperature: null, condition: 'cloudy' }); Object.assign(w, { set })
  return <div className="w-80 text-center"><GlassWeatherCard {...p} /></div>
}
