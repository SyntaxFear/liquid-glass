'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap, type GlassMapHandle, type GlassMapPlace } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const log = (...a: unknown[]) => ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const SHOPS: GlassMapPlace[] = Array.from({ length: 12 }, (_, i) => ({ id: `s${i}`, label: `Shop ${i}`, lat: 41.69 + i * 0.01, lng: 44.75 + (i % 4) * 0.03, detail: `Street ${i}` }))
export function MapLate() {
  const [places, setPlaces] = useState<GlassMapPlace[]>([])
  const [at, setAt] = useState<string | null>('s3')
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState(false)
  const map = useRef<GlassMapHandle>(null)
  useEffect(() => void wait(700).then(() => setPlaces(SHOPS)), [])
  Object.assign(window as any, { map, setPlaces, SHOPS, setAt, setOpen, setTab })
  const more = <GlassButtonGroupItem aria-label="All shops" onClick={() => map.current?.fit()}>A</GlassButtonGroupItem>
  return <div className="flex flex-col gap-4"><p id="at">{String(at)}</p>
    <GlassMap ref={map} aria-label="Shops" places={places} selected={at} onSelectedChange={(id) => (log('sel', id), setAt(id))} actions={more} className="h-80" onValueCommit={(v) => log('commit', v)} />
    <div style={{ display: tab ? '' : 'none' }}><GlassMap aria-label="Hidden" places={places} className="h-60" /></div>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent className="w-[min(34rem,calc(100vw-2rem))]"><GlassDialogTitle>Where</GlassDialogTitle><GlassMap aria-label="In dialog" places={SHOPS.slice(0, 3)} className="h-60" /></GlassDialogContent></GlassDialog></div>
}
export function Fonts() {
  const [fonts, setFonts] = useState<string[]>([])
  const [v, setV] = useState<string | null>('Futura')
  const [n, setN] = useState(0)
  useEffect(() => void wait(600).then(() => setFonts(['Inter', 'Georgia', 'Lora'])), [])
  return <div className="flex w-72 flex-col gap-4"><GlassFontPicker aria-label="A" value={v} onValueChange={setV} fonts={fonts} /><GlassFontPicker aria-label="B" defaultValue="Georgia" fonts={fonts} name="b" />
    <GlassFontPicker aria-label="C" value={v} onValueChange={setV} fonts={['Inter', 'Lora', 'Georgia']} suggested={['Futura']} loadFont={(f) => { log('load', f); setN((x) => x + 1); return f === 'Lora' ? Promise.reject(new Error('x')) : wait(100) }} />
    <GlassFontPicker aria-label="D" fonts={[{ family: 'My Sans', css: 'var(--mine)', category: 'Ours' }, { family: 'Wingdings', symbols: true, category: 'Signs' }, 'Arial']} defaultValue="My Sans" /><p id="v">{String(v)} {n}</p></div>
}
function Zones({ one }: { one: string }) { const z = useTimeZoneOptions({ chosen: [one], zones: ['Asia/Tokyo', 'Europe/Paris', 'UTC'] }); return <GlassCombobox aria-label="Combo" {...z} defaultValue={one} /> }
export function Zone() {
  const [v, setV] = useState<string | null>('US/Eastern'); const [d, setD] = useState('2027-01-10')
  return <div className="flex w-80 flex-col gap-4"><GlassTimeZonePicker aria-label="A" value={v} date={d} onValueChange={(x) => (log('zone', x), setV(x))} suggested={['local', 'Europe/London', 'Asia/Tbilisi']} /><GlassTimeZonePicker aria-label="B" zones={['Asia/Tokyo', 'Europe/Kiev']} defaultValue="local" name="b" /><Zones one="Asia/Calcutta" /><button onClick={() => setD('2027-07-10')}>July</button>
    <GlassTimeZonePicker aria-label="K" locale="ka" /></div>
}
export function Masks() {
  const [c, setC] = useState('us'); const [v, setV] = useState('94103')
  const M: any = { us: ['#####', '#####-####'], nl: '#### @@', ca: '@#@ #@#' }
  return <form onSubmit={(e) => { e.preventDefault(); log('send', Object.fromEntries(new FormData(e.currentTarget))) }} className="flex w-80 flex-col gap-4">
    <select aria-label="Country" value={c} onChange={(e) => setC(e.target.value)}><option>us</option><option>nl</option><option>ca</option></select>
    <GlassField name="zip"><GlassFieldLabel>Postcode</GlassFieldLabel><GlassMaskedInput mask={M[c]} uppercase value={v} onValueChange={(x, d) => (log('mask', x, d), setV(x))} required className="w-full" /><GlassFieldError match="customError">Not whole.</GlassFieldError></GlassField>
    <GlassMaskedInput aria-label="Phone" name="phone" literals mask={['+1 ### ### ####', '+44 #### ######']} />
    <GlassMaskedInput aria-label="Iban" name="iban" mask="GE## @@## #### #### #### ##" uppercase end="GEL" /><p id="v">{v}</p><button>Send</button></form>
}
export function Price() {
  const [cur, setCur] = useState('USD'); const [per, setPer] = useState('year'); const [have, setHave] = useState('a'); const [havePer, setHavePer] = useState('month')
  return <div><button onClick={() => setCur('JPY')}>yen</button><p id="have">{have} {havePer}</p>
    <GlassPricingTable currency={cur} period={per} onPeriodChange={setPer} currentPlan={have} currentPeriod={havePer} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a year' }]}
      onChoose={async (p, q) => { log('choose', p, q); await wait(500); if (p === 'c') return false; setHave(p); setHavePer(q!) }}
      plans={[{ value: 'a', title: 'A', price: { month: 9.5, year: 95 } }, { value: 'b', title: 'B', price: { month: 1200, year: 12000 }, originalPrice: { year: 14400 }, features: ['x'] }, { value: 'c', title: 'C', price: { month: 5 }, priceLabel: 'Only monthly' }]} /></div>
}
export function Length() {
  const [v, setV] = useState<number | null>(5400000); const [max, setMax] = useState(3 * 3600000)
  return <form onSubmit={(e) => { e.preventDefault(); log('send', Object.fromEntries(new FormData(e.currentTarget))) }} className="flex flex-col gap-4"><GlassDurationPicker aria-label="A" value={v} max={max} step={15} onValueChange={(n) => (log('A', n), setV(n))} name="a" />
    <GlassDurationPicker aria-label="B" units={['minutes']} step={5} max={120 * 60000} defaultValue={45 * 60000} name="b" /><GlassDurationPicker aria-label="D" units={['days', 'hours']} defaultValue={2 * 86400000} name="d" />
    <button type="button" onClick={() => setMax(2 * 3600000)}>shorter</button><button type="button" onClick={() => setV(null)}>none</button><button type="button" onClick={() => setV(2 * 3600000 + 7 * 60000)}>odd</button><button>Send</button><p id="v">{String(v)}</p></form>
}
export function Sky() {
  return <div className="flex flex-wrap gap-4"><GlassWeatherCard place="Same" temperature={-0.4} condition="fog" unit="fahrenheit" hour12={false} high={5} low={5} hours={[{ time: '2026-10-16T00:30:00Z', temperature: 1, condition: 'clear', night: true }, { time: '2026-10-16 13:00', temperature: 1, condition: 'clear' }]} days={[{ date: '2026-10-16T00:00:00', condition: 'clear', low: 5, high: 5 }, { date: '2026-10-17', condition: 'clear', low: null, high: 5 }]} className="w-72" />
    <GlassWeatherCard place="Many hours of a long place name in Wales" temperature={null} condition="storm" className="w-72" hours={Array.from({ length: 48 }, (_, i) => ({ time: `2026-10-1${6 + Math.floor(i / 24)}T${String(i % 24).padStart(2, '0')}:00`, temperature: i, condition: 'wind' as const, rain: 1.4 }))} note="x" /></div>
}
export function Board() {
  const [q, setQ] = useState(''); const [xs, setXs] = useState([['a', 5], ['b', 5], ['c', 5], ['d', 4], ['e', -2], ['f', null], ['g', 3]] as [string, number | null][])
  Object.assign(window as any, { setXs })
  return <div className="flex w-96 flex-col gap-4"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find" /><GlassLeaderboard aria-label="P" podium max={3} items={xs.filter(([n]) => n.includes(q)).map(([n, s]) => ({ id: n, name: `Name ${n}`, score: s, me: n === 'f', href: `#${n}` }))} /><GlassLeaderboard aria-label="Q" goodWhen="down" format={(s) => `${s.toFixed(1)} s`} items={xs.map(([n, s]) => ({ id: n, name: `Name ${n}`, score: s }))} /></div>
}
export function Shell() {
  const [page, setPage] = useState(0)
  return <div className="flex h-screen"><aside className="h-full w-40 overflow-y-auto"><div className="h-[2000px]">side<button onClick={() => setPage((n) => n + 1)} className="sticky top-2">next page</button></div></aside><main id="m" className="min-w-0 flex-1 overflow-y-auto"><div key={page} style={{ height: page % 2 ? 300 : 3000 }}>page {page}</div></main><GlassBackToTop showProgress extended /></div>
}
export function Cards() {
  const [v, setV] = useState<any>(null); const [saved, setSaved] = useState('')
  return <form onSubmit={(e) => { e.preventDefault(); setSaved(v?.number.slice(-4)); setV(null) }} className="flex w-96 flex-col gap-3"><GlassCardInput aria-label="Card" value={v} onValueChange={(c, d) => (log('card', c, d), setV(c))} required /><button>Add</button><p id="v">{saved}</p><GlassChip>x</GlassChip><GlassCardInput aria-label="Two" name="two" brands={['amex']} marks={{ amex: <b>AX</b> }} defaultValue={{ number: '378282246310005' }} /><GlassButton>b</GlassButton></form>
}
