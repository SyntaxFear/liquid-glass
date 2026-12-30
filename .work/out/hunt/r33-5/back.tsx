import { useEffect, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
const w = (typeof window === 'undefined' ? {} : window) as any
const slots = ['2027-01-05', '2027-01-06', '2027-02-11', '2027-03-11'].flatMap((d) => ['09:00', '13:00'].map((t) => `${d}T${t}`))
const tree = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }, { value: 'fr', label: 'France' }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }] }]
// name: [the values one after another, the part with { value, onValueChange } or nothing]
const K: Record<string, [any[], (p: any) => ReactNode]> = {
  'xy-pad': [[{ x: 10, y: 20 }, { x: 80, y: 90 }, { x: 40, y: 5 }], (p) => <GlassXYPad {...p} />],
  'booking-slots': [['2027-01-06T13:00', '2027-02-11T09:00', '2027-03-11T09:00'], (p) => <GlassBookingSlots slots={slots} {...p} />],
  'gradient-panel': [['linear-gradient(90deg, #ff0000 0%, #0000ff 100%)', 'radial-gradient(#00ff00 0%, #ffffff 100%)', 'conic-gradient(from 20deg, #000000 0%, #ffffff 100%)'], (p) => <GlassGradientPanel {...p} />],
  'gradient-picker': [['linear-gradient(90deg, #ff0000 0%, #0000ff 100%)', 'radial-gradient(#00ff00 0%, #ffffff 100%)', 'conic-gradient(from 20deg, #000000 0%, #ffffff 100%)'], (p) => <GlassGradientPicker {...p} />],
  'time-zone-picker': [['Europe/Lisbon', 'Asia/Tokyo', 'UTC'], (p) => <GlassTimeZonePicker aria-label="z" {...p} />],
  'country-picker': [['PT', 'FR', 'GE'], (p) => <GlassCountryPicker aria-label="z" {...p} />],
  'card-input': [[{ number: '4242', expiry: '', cvc: '' }, { number: '4242424242424242', expiry: '12/30', cvc: '123' }, null], (p) => <GlassCardInput {...p} />],
  'radar-chart': [['A', 'B', 'C'], () => <GlassRadarChart aria-label="r" x="k" data={[{ k: 'A', a: 3 }, { k: 'B', a: 5 }, { k: 'C', a: 2 }]} series={[{ key: 'a' }] as any} />],
  'workspace-switcher': [['a', 'b', 'c'], (p) => <GlassWorkspaceSwitcher workspaces={[{ value: 'a', name: 'Acme' }, { value: 'b', name: 'Beta' }, { value: 'c', name: 'Corp' }]} {...p} />],
  calculator: [[1, 22, 333], (p) => <GlassCalculator {...p} />],
  'number-keypad': [['1', '22', '333'], (p) => <GlassNumberKeypad {...p} />],
  'product-card': [[1, 2, 3], () => <GlassProductCard title="Pot" price={3} onAdd={() => {}} />],
  cascader: [[['eu', 'pt'], ['as', 'jp'], null], (p) => <GlassCascader options={tree} aria-label="c" {...p} />],
  'pricing-table': [['month', 'year', 'month'], ({ value, onValueChange }) => <GlassPricingTable plans={[{ value: 'a', title: 'A', price: { month: 5, year: 4 } }]} periods={[{ value: 'month', label: 'M' }, { value: 'year', label: 'Y' }]} period={value} onPeriodChange={onValueChange} />],
  'wheel-picker': [['M', 'XL', 'XS'], (p) => <GlassWheelPicker aria-label="s" options={['XS', 'S', 'M', 'L', 'XL']} {...p} />],
  'story-viewer': [['Ana', 'Ben', 'Ana'], () => <GlassStoryViewer people={[{ id: 'Ana', name: 'Ana', stories: [{ src: 'data:,', alt: 'x' }] }]} />],
}
w.backs = Object.keys(K)
export function Back() {
  const [s, set] = useState<any>({ name: '', on: false, set: 0 }), [held, hold] = useState<any>()
  useEffect(() => { w.back = (o: any) => flushSync(() => { set((x: any) => ({ ...x, ...o })); if (o.name) { hold(K[o.name][0][0]); set((x: any) => ({ ...x, set: 0 })) } if (o.set !== undefined) hold(undefined) }) }, [])
  const at = K[s.name]; const value = held ?? at?.[0][s.set] ?? null
  return <div style={{ display: s.hide ? 'none' : 'flex', gap: 30 }}>{at && <><div data-side="held">{s.on && at[1]({ value, onValueChange: hold })}</div><div data-side="own">{s.on && at[1]({})}</div></>}</div>
}
