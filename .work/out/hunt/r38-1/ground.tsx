import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { useState } from 'react'
const A = 'linear-gradient(135deg,#f2c14e,#e8590c)', B = 'linear-gradient(135deg,#0a84ff,#063)'
const svg = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="${a}"/><circle cx="200" cy="200" r="120" fill="${b}"/></svg>`)}`
const Things = () => <><GlassButton>Press</GlassButton><GlassToggle aria-label="Keep" icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" /></svg>} /><GlassCard className="p-3">A card</GlassCard></>
/** A hero whose picture is changed: as a gradient, by a class, and as an img. */
export function Hero() {
  const [on, set] = useState(false); (window as any).turn = set
  return <main style={{ width: 460 }}>
    <section style={{ background: on ? B : A, padding: 24 }} className="flex gap-3">{<Things />}</section>
    <section className={`flex gap-3 p-6 ${on ? 'bg-[linear-gradient(135deg,#0a84ff,#063)]' : 'bg-[linear-gradient(135deg,#f2c14e,#e8590c)]'}`}><Things /></section>
    <section className="relative p-6"><img src={on ? svg('#0a84ff', '#063') : svg('#f2c14e', '#e8590c')} alt="" className="absolute inset-0 size-full object-cover" /><div className="relative flex gap-3"><Things /></div></section>
    <section style={{ background: on ? B : A, padding: 24 }}><GlassCoupon variant="glass" offer="20% off" title="Yours" code="HELLO" /></section>
  </main>
}
