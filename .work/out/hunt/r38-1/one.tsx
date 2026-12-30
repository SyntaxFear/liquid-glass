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
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
const Dot = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8" /></svg>
export const Coupon = () => <Stage base={{ offer: '20% off', title: 'Your first order', description: 'On everything but gift cards', code: 'HELLO20', expires: '2099-01-31', onApply: () => new Promise((r) => setTimeout(r, 400)) }} part={(p) => <GlassCoupon {...p} />} />
const GB = 1e9
export const Meter = () => <Stage base={{ label: 'Phone', max: 128 * GB, data: [{ label: 'Photos', value: 46.4 * GB }, { label: 'Videos', value: 31.8 * GB }, { label: 'Apps', value: 22.6 * GB }, { label: 'Mail', value: 0.3 * GB }] }} part={(p) => <GlassStorageMeter {...p} />} />
export const Ticket = () => <Stage base={{ title: 'Night of the Tides', description: 'Harbour Hall', details: [{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }], code: 'https://harbourhall.example/t/48213', number: 'NT-48213' }} part={(p) => <GlassTicket {...p} />} />
export const SignIn = () => <Stage base={{ last: 'email' }} part={({ gone, icons = true, ...p }) => <GlassSignInButtons {...p}><GlassSignInButton value="email" icon={icons ? <Dot /> : undefined}>Continue with email</GlassSignInButton>{!gone && <GlassSignInButton value="passkey" icon={icons ? <Dot /> : undefined}>Continue with a passkey</GlassSignInButton>}<GlassSignInButton value="work" asChild icon={icons ? <Dot /> : undefined}><a href="#work">Continue with work</a></GlassSignInButton></GlassSignInButtons>} />
