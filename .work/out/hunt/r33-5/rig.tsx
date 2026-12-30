import { Activity, useState, useEffect, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassWheelPicker, GlassWheel } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
w.calls = []
const say = (n: string) => (...a: any[]) => { w.calls.push(n + ':' + (() => { try { return JSON.stringify(a[0])?.slice(0, 80) } catch { return '?' } })()); if (w.answer) return w.answer(n) }
export const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><rect width="90" height="160" fill="${c}"/></svg>`)}`
const people = () => ['Ana', 'Ben', 'Cleo'].map((name, i) => ({ id: name, name, src: pic('teal'), stories: [1, 2, 3].map((k) => ({ id: name + k, src: pic(['navy', 'olive', 'maroon'][(i + k) % 3]), alt: 'pic ' + k, caption: 'c' + k, when: k + 'h' })) }))
const slots = () => ['2027-01-05', '2027-01-06', '2027-02-11'].flatMap((d) => ['09:00', '09:30', '13:00', '18:00'].map((t, i) => ({ value: `${d}T${t}`, disabled: i === 1 })))
const tree = () => [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal', children: [{ value: 'lis', label: 'Lisbon' }, { value: 'opo', label: 'Porto' }] }, { value: 'fr', label: 'France', children: [{ value: 'par', label: 'Paris' }] }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }] }, { value: 'far', label: 'Far', children: [] }]
const plans = () => [
  { value: 'solo', title: 'Solo', price: 0, features: ['1 seat', { label: 'Shared', included: false }] },
  { value: 'team', title: 'Team', price: { month: 15, year: 12 }, originalPrice: { year: 15 }, highlighted: true, badge: 'Most taken', features: ['10 seats'] },
]
const F: Record<string, (p: any, i: string) => ReactNode> = {
  'story-viewer': (p, i) => <GlassStoryViewer people={people()} onSeen={say(i + 'seen')} onOpenChange={say(i + 'open')} onPersonChange={say(i + 'person')} {...p} />,
  'story-held': (p, i) => <GlassStoryViewer people={people()} duration={Infinity} onSeen={say(i + 'seen')} onOpenChange={say(i + 'open')} onPersonChange={say(i + 'person')} {...p} />,
  'xy-pad': (p, i) => <GlassXYPad x={{ label: 'Pan', min: -50, max: 50, name: 'pan' }} y={{ label: 'Depth' }} onValueChange={say(i + 'change')} onValueCommit={say(i + 'commit')} {...p} />,
  'booking-slots': (p, i) => <GlassBookingSlots slots={slots()} onValueChange={say(i + 'change')} {...p} />,
  'booking-wait': (p, i) => <GlassBookingSlots slots={[]} loading onMonthChange={say(i + 'month')} onValueChange={say(i + 'change')} {...p} />,
  'gradient-picker': (p, i) => <GlassGradientPicker presets={['linear-gradient(90deg, red, blue)', 'radial-gradient(#fff, #000)']} onValueChange={say(i + 'change')} onValueCommit={say(i + 'commit')} onOpenChange={say(i + 'open')} {...p} />,
  'gradient-panel': (p, i) => <GlassGradientPanel onValueChange={say(i + 'change')} onValueCommit={say(i + 'commit')} {...p} />,
  'time-zone-picker': (p, i) => <GlassTimeZonePicker aria-label="Zone" defaultValue="local" onValueChange={say(i + 'change')} {...p} />,
  'card-input': (p, i) => <GlassCardInput name="card" onValueChange={say(i + 'change')} {...p} />,
  'radar-chart': (p, i) => <GlassRadarChart aria-label="Phones" x="k" data={['Camera', 'Screen', 'Battery', 'Speed', 'Price'].map((k, j) => ({ k, a: 5 + j, b: 9 - j }))} series={[{ key: 'a', label: 'One' }, { key: 'b', label: 'Two' }] as any} max={10} onActiveChange={say(i + 'active')} {...p} />,
  'workspace-switcher': (p, i) => <GlassWorkspaceSwitcher workspaces={['Acme', 'Beta', 'Corp'].map((name) => ({ value: name.toLowerCase(), name, detail: '3 members' }))} onAdd={say(i + 'add')} onValueChange={say(i + 'change')} onOpenChange={say(i + 'open')} {...p} />,
  calculator: (p, i) => <GlassCalculator onValueChange={say(i + 'change')} onResult={say(i + 'result')} {...p} />,
  'number-keypad': (p, i) => <GlassNumberKeypad maxLength={4} name="pin" onValueChange={say(i + 'change')} onComplete={say(i + 'complete')} {...p} />,
  'product-card': (p, i) => <div style={{ width: 240 }}><GlassProductCard title="Teapot" description="Blue" media={<img alt="" src={pic('teal')} />} price={24.5} originalPrice={30} rating={4.5} ratingCount={12} badge="New" href="#pot" onAdd={say(i + 'add')} {...p} /></div>,
  'product-glass': (p, i) => <div style={{ width: 240 }}><GlassProductCard variant="glass" title="Teapot" media={<img alt="" src={pic('teal')} />} price={24.5} onAdd={say(i + 'add')} {...p} /></div>,
  cascader: (p, i) => <GlassCascader options={tree()} aria-label="Place" loadChildren={async () => { say(i + 'load')(); return (await w.fetched) ?? [{ value: 'x', label: 'Xland' }] }} onValueChange={say(i + 'change')} onOpenChange={say(i + 'open')} {...p} />,
  'pricing-table': (p, i) => <GlassPricingTable plans={plans()} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, yearly' }]} compare={[{ label: 'Seats', values: { solo: 1, team: 10 } }, { label: 'Shared', values: { solo: false, team: true } }]} onChoose={say(i + 'choose')} onPeriodChange={say(i + 'period')} {...p} />,
  'pricing-glass': (p, i) => <GlassPricingTable variant="glass" plans={plans()} onChoose={say(i + 'choose')} {...p} />,
  'wheel-picker': (p, i) => <GlassWheelPicker aria-label="Size" options={['XS', 'S', 'M', 'L', 'XL', 'XXL']} defaultValue="M" onValueChange={say(i + 'change')} {...p} />,
  'wheel-two': (p, i) => <GlassWheelPicker aria-label="Time" {...p}><GlassWheel aria-label="Hours" options={Array.from({ length: 24 }, (_, k) => k)} loop unit="h" defaultValue={7} onValueChange={say(i + 'h')} /><GlassWheel aria-label="Minutes" options={Array.from({ length: 60 }, (_, k) => k)} loop unit="min" defaultValue={30} onValueChange={say(i + 'm')} /></GlassWheelPicker>,
  'country-picker': (p, i) => <GlassCountryPicker aria-label="Country" suggested={['pt', 'fr']} defaultValue="PT" onValueChange={say(i + 'change')} {...p} />,
}
w.names = Object.keys(F)
/** rig.set({ name, p, n, tick, on, place }) */
export function Rig() {
  const [s, set] = useState<any>({ name: '', p: {}, n: 1, tick: 0, on: true, key: 0 }), [, beat] = useState(0)
  useEffect(() => { w.rig = (o: any) => flushSync(() => set((x: any) => ({ ...x, ...o }))) }, [])
  useEffect(() => { if (!s.tick) return; const t = setInterval(() => beat((x) => x + 1), s.tick); return () => clearInterval(t) }, [s.tick])
  const make = F[s.name]
  const list = make && s.on ? Array.from({ length: s.n }, (_, i) => <div key={i + '/' + s.key} data-one={i} style={{ marginBottom: 12 }}>{make(s.p, s.n > 1 ? i + '/' : '')}</div>) : null
  return <div><button data-out="" style={{ display: 'block' }}>outside</button><input data-text="" aria-label="text" /><div style={{ height: s.top ?? 0 }} /><div data-rig="">{s.act ? <Activity mode={s.act}>{list}</Activity> : list}</div><div style={{ height: 3000 }} /></div>
}
