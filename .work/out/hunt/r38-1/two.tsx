import { useState, type ReactNode, type CSSProperties } from 'react'
const w = (typeof window === 'undefined' ? {} : window) as any
w.S ??= { p: {}, e: {} }
/** Props and place are kept on the window, so that a part mounted anew stands in the same state at once. */
export function Stage({ part, base = {} }: { part: (p: any) => ReactNode; base?: any }) {
  const [, again] = useState(0)
  w.use = (p: any, e: any = {}) => { w.S = { p: { ...w.S.p, ...p }, e: { ...w.S.e, ...e } }; again((n) => n + 1) }
  const { e } = w.S, p = { ...base, ...w.S.p }
  for (const k in p) if (p[k] === '@undef') p[k] = undefined
  const bg: CSSProperties = e.bg === 'photo' ? { background: 'linear-gradient(135deg,#f2c14e,#c2185b 45%,#0a84ff)' } : e.bg ? { background: e.bg } : {}
  return (
    <div style={{ padding: 24, width: e.width ?? 480, display: e.hidden ? 'none' : undefined, animation: e.slide ? 'slidein .7s ease-out both' : undefined, ...bg }} data-stage="">
      <style>{'@keyframes slidein { from { opacity: 0; transform: translateY(60px) scale(.96) } }'}</style>
      <div style={{ height: e.above ?? 0 }} />
      {part(p)}
      <p style={{ marginTop: 12 }}>What comes after</p>
    </div>
  )
}
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
const side = (i: number, n: number, hue: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="${100 + 60 * Math.sin((i * 2 * Math.PI) / n)}" y="100" width="${120 + 60 * Math.cos((i * 4 * Math.PI) / n)}" height="200" fill="hsl(${hue} 60% 50%)"/><text x="200" y="210" font-size="50" text-anchor="middle">${i}</text></svg>`)}`
const set = (n: number, hue: number) => Array.from({ length: n }, (_, i) => side(i, n, hue))
const SETS: any = { oak: set(24, 30), blue: set(24, 210), few: set(8, 120), one: set(1, 300), none: [] }
export const Viewer = () => <Stage base={{ alt: 'A box', images: 'oak', defaultValue: 30, className: 'max-w-64' }} part={(p) => <GlassViewer360 {...p} images={SETS[p.images]} />} />
const mug = side(3, 24, 200)
export const Product = () => <Stage base={{ title: 'Enamel mug', description: 'Sea blue, 350 ml', href: '#m', price: 24, originalPrice: 32, currency: 'EUR', rating: 4.6, ratingCount: 128, badge: 'New', className: 'max-w-64', add: true, pic: true, ratio: 1.6 }} part={({ add, pic, act, ...p }) => <GlassProductCard {...p} media={pic ? <GlassImage src={mug} alt="A mug" /> : undefined} mediaAction={<GlassToggle size="sm" tone="red" icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /></svg>} aria-label="Keep" />} onAdd={add ? () => new Promise((r) => setTimeout(r, 400)) : undefined} actions={act ? <GlassSoftButton size="lg">Choose a size</GlassSoftButton> : undefined} />} />
const STEPS = [['account', 'Make an account', 'Your trips are kept there.'], ['home', 'Say where you start', 'So that we know your station.'], ['friends', 'Bring your friends', 'They see the plan.'], ['trip', 'Plan your first trip', 'Two days are enough.']].map(([value, label, description]) => ({ value, label, description, action: <GlassSoftButton>Go</GlassSoftButton> }))
export const Checklist = () => <Stage base={{ title: 'Get ready to travel', doneTitle: 'You are ready', value: ['account'], n: 4 }} part={({ n, turned, ...p }) => { const s = STEPS.slice(0, n); return <GlassOnboardingChecklist {...p} steps={turned ? s.reverse() : s} /> }} />
export const Address = () => <Stage base={{ legend: 'Shipping address', defaultValue: undefined, value: { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' } }} part={({ choose, load, ...p }) => <GlassAddressInput {...p} regions={choose ? { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] } : undefined} loadOptions={load ? async () => [] : undefined} />} />
export const Zone = () => <Stage base={{ value: 'Europe/Paris', 'aria-label': 'Time zone', className: 'w-72' }} part={(p) => <GlassTimeZonePicker {...p} />} />
