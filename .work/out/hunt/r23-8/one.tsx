import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'

const words = 'It was calm and quick, and the team answered each of our questions on the same day, which nobody else had done for us before.'
const Say = (p: { className?: string }) => <GlassTestimonial variant="plate" quote={words} name="Ann Lee" {...p} />
export const Rows = () => (
  <div className="flex w-[900px] flex-col gap-6">
    <div data-row="md"><GlassMarquee>{[1, 2, 3].map((i) => <Say key={i} className="w-full md:w-96" />)}</GlassMarquee></div>
    <div data-row="max"><GlassMarquee>{[1, 2, 3].map((i) => <GlassPanel key={i} className="w-full max-w-md p-4">{words}</GlassPanel>)}</GlassMarquee></div>
    <div data-row="min"><GlassMarquee>{[1, 2, 3].map((i) => <div key={i} className="w-full min-w-[420px] p-4">{words}</div>)}</GlassMarquee></div>
    <div data-row="plain"><GlassMarquee>{[1, 2, 3].map((i) => <Say key={i} />)}</GlassMarquee></div>
  </div>
)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
/** The app keeps `pending` and `error` itself. */
export const Mine = () => {
  const [pending, setPending] = useState<string | null>(null), [error, setError] = useState('')
  const go = async (value: string) => { setPending(value); await wait(200); setError('This account is locked.'); setPending(null) }
  return <GlassSignInButtons pending={pending} error={error} onSignIn={(v) => { void go(v) }}><GlassSignInButton value="email">With email</GlassSignInButton></GlassSignInButtons>
}
/** A handler that answers nothing. */
export const Fire = () => {
  const [error, setError] = useState<string>()
  return <GlassSignInButtons error={error} onSignIn={(v) => { wait(200).then(() => setError('No connection to ' + v)) }}><GlassSignInButton value="google">With Google</GlassSignInButton></GlassSignInButtons>
}
const block = (b: string) => ['A', 'B', 'C'].map((r) => ({ label: r, seats: [1, 2, 3, 4].map((n) => `${b}-${r}${n}`) }))
export const Blocks = () => {
  const [at, setAt] = useState('North'), [seats, setSeats] = useState<string[]>([])
  return <div className="flex flex-col items-center gap-4"><GlassTabs aria-label="Block" options={['North', 'South'].map((value) => ({ value, label: value }))} value={at} onValueChange={(v) => v && setAt(v)} /><GlassSeatPicker aria-label="Seats" rows={block(at)} value={seats} onValueChange={setSeats} max={4} /><p id="seats">{seats.join(' ')}</p></div>
}
const at = (x: (d: number) => string) => [1, 2, 3, 4, 5].map((d) => ({ day: x(d), sold: 10 + d * 3 }))
export const Dates = () => (
  <div className="flex w-[700px] flex-col gap-4">
    <div id="py"><GlassChart data={at((d) => `2026-10-0${d}T09:00:00`)} x="day" series={[{ key: 'sold', label: 'Sold' }] as never} aria-label="a" /></div>
    <div id="us"><GlassChart data={at((d) => `2026-10-0${d}T09:00:00.123456`)} x="day" series={[{ key: 'sold', label: 'Sold' }] as never} aria-label="b" /></div>
    <div id="pg"><GlassChart data={at((d) => `2026-10-0${d} 09:00:00+00`)} x="day" series={[{ key: 'sold', label: 'Sold' }] as never} aria-label="c" /></div>
    <div id="z"><GlassChart data={at((d) => `2026-10-0${d}T09:00:00Z`)} x="day" series={[{ key: 'sold', label: 'Sold' }] as never} aria-label="d" /></div>
  </div>
)
export const Scores = () => <GlassLeaderboard items={[{ id: 'a', name: 'Ann', score: '900' }, { id: 'b', name: 'Ben', score: '1200' }, { id: 'c', name: 'Cy', score: '80' }] as never} />
export const Lang = () => {
  const list = ['en', 'pt-BR', 'pt-PT', 'de']
  return <div><GlassLanguageSwitcher languages={list} onValueChange={(v) => { document.documentElement.lang = v.split('-')[0] }} /></div>
}
export const Stock = () => {
  const [n, setN] = useState(1)
  return <GlassShoppingCart items={[{ id: 'm', title: 'Mug', price: 10, quantity: n }]} currency="EUR" onQuantityChange={(_, q) => { wait(300).then(() => setN(Math.min(3, q))) }} onRemove={() => {}} />
}
export const Lists = () => (
  <div className="grid w-[800px] grid-cols-2 gap-4">
    <div id="block"><GlassVirtualList className="flex-1" items={Array.from({ length: 300 }, (_, i) => i)} getKey={(i: number) => i} estimateSize={() => 40} {...({} as never)}>{((i: number) => <div>Row {i}</div>) as never}</GlassVirtualList></div>
    <div id="rowed" className="flex gap-2"><GlassVirtualList className="flex-1" items={Array.from({ length: 300 }, (_, i) => i)} {...({ getKey: (i: number) => i } as never)}>{((i: number) => <div>Row {i}</div>) as never}</GlassVirtualList><span>beside</span></div>
    <div id="json" className="flex gap-2"><GlassJsonViewer className="flex-1" data={Array.from({ length: 90 }, (_, i) => ({ i }))} defaultExpanded={3 as never} /><span>x</span></div>
    <div id="col" className="flex flex-col"><GlassJsonViewer className="flex-1" data={Array.from({ length: 90 }, (_, i) => ({ i }))} /></div>
  </div>
)
const pic = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900"><rect width="600" height="900" fill="teal"/></svg>')
export const Pics = () => <div className="grid w-[800px] grid-cols-2 gap-4"><div id="p1"><GlassProductCard media={<GlassImage src={pic} alt="" />} title="Mug" price={12} currency="EUR" /></div></div>
export const Bell = () => {
  const [n, setN] = useState(0)
  return <div className="flex gap-4"><GlassTooltip content="News"><GlassNotificationBell id="bell" data-x="1" onClick={() => setN(n + 1)} defaultItems={[{ id: '1', title: 'Hi', time: '2026-12-01T09:00:00Z' }] as never} /></GlassTooltip><span id="n">{n}</span></div>
}
export const Gauges = () => <div className="flex flex-wrap gap-4">{[['ar', 25.5, '°م'], ['en', -12.5, '°C'], ['en', 1013, ' hPa'], ['de', 1234.5, ' kWh'], ['en', 100, '%']].map(([l, v, u], i) => <GlassGauge key={i} aria-label={'g' + i} value={v as number} min={-50} max={2000} size="lg" format={((n: number) => new Intl.NumberFormat(l as string).format(n) + u) as never} />)}</div>
export const Way = () => {
  const map = useRef<GlassMapHandle>(null), [show, setShow] = useState(false)
  useEffect(() => { map.current?.goTo({ lat: 48.85, lng: 2.35, zoom: 11 }) }, [])
  return <div><button onClick={() => setShow(!show)}>show</button><div style={{ display: show ? 'block' : 'none' }}><GlassMap ref={map} aria-label="M" className="h-80 w-[600px]" places={[{ id: 'p', lat: 48.85, lng: 2.35, label: 'Paris' }, { id: 't', lat: 41.7, lng: 44.8, label: 'Tbilisi' }]} /></div></div>
}
