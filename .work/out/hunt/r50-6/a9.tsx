import { useState } from 'react'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const log = (s: any) => ((window as any).said ??= []).push(typeof s === 'string' ? s : JSON.stringify(s))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const BG = 'rounded-3xl bg-[linear-gradient(120deg,#0a84ff,#ff375f)] p-6'
export function Tickets() {
  const [s, set] = useState<any>('valid'); (window as any).turnTo = set
  return <div className="grid gap-4"><GlassTicket
    title="Night of the Tides"
    description="Harbour Hall, main floor"
    details={[
      { label: 'Date', value: '14 Feb' },
      { label: 'Doors', value: '19:30' },
      { label: 'Seat', value: 'C 12' },
    ]}
    code="https://harbourhall.example/t/48213"
    number="NT-48213"
    status={s}
  />
  <div className={BG}><GlassTicket variant="glass" title="Harbour to Hill" details={[{ label: 'Passenger', value: 'Ana Maria Beridze' }, { label: 'Gate', value: 'B' }, { label: 'Class', value: '2', wide: true }]} number="77" status="cancelled" labels={{ cancelled: 'Abgesagt' }}><GlassSoftButton onClick={() => log('map')}>Way in</GlassSoftButton></GlassTicket></div>
  <GlassTicket title="No stub" className="max-w-sm" /></div>
}
export function Coupons() {
  const [n, set] = useState(0)
  return <div className="grid gap-4"><GlassCoupon
    offer="20% off"
    title="Your first order"
    description="On everything but gift cards"
    code="HELLO20"
    expires="2027-01-31"
    onApply={async (code) => { log(code); await wait(500); set(n + 1); if (!n) return false; if (n === 1) throw new Error('x') }}
    onAppliedChange={(a) => log('A' + a)}
  />
  <GlassCoupon offer="Free delivery" title="Over $50" expires="2020-02-02" code="OLD" onApply={() => log('no')} />
  <div className={BG}><GlassCoupon variant="glass" offer="€5" title="Read only" expires={new Date().getFullYear() + '-12-31'} locale="de" expiresLabel={(d) => `Bis ${d}`} /></div>
  <GlassCoupon offer="1+1" title="Yours" onApply={() => log('yours')} applied={false} onAppliedChange={(a) => log('Y' + a)} /></div>
}
export function Spots() {
  return <><GlassSpotlightGroup className="grid grid-cols-2 gap-3">
    <GlassSpotlightCard className="p-5">Everywhere</GlassSpotlightCard>
    <GlassSpotlightCard className="p-5">Locked</GlassSpotlightCard>
    <GlassSpotlightCard className="h-60 p-5">Far <a href="#a">link</a></GlassSpotlightCard>
  </GlassSpotlightGroup><GlassSpotlightCard reach={60} className="mt-20 h-40 w-64 p-5">Alone <GlassButton onClick={() => log('buy')}>Buy</GlassButton></GlassSpotlightCard><div className={BG + ' mt-6'}><GlassSpotlightCard variant="glass" className="h-40 w-64 p-5">Glass</GlassSpotlightCard></div></>
}
