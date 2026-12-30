'use client'
// The way most apps do it: every change is a request, and what is seen comes from asking again.
import { useCallback, useEffect, useRef, useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
const w = window as any
const db = (w.db = { cart: [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 1 }, { id: 'rope', title: 'Hemp rope', price: 18.25, quantity: 1 }, { id: 'coat', title: 'Oilskin coat', price: 164, quantity: 1 }], coupon: null as string | null, follows: false, files: 12e9, rights: ['read'], status: 'valid' as 'valid' | 'used' })
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export const App = () => {
  const [data, setData] = useState<typeof db | null>(null)
  const again = useCallback(async () => { await wait(350); setData(JSON.parse(JSON.stringify(db))) }, [])
  useEffect(() => { again(); const t = setInterval(again, 2500); return () => clearInterval(t) }, [again])
  w.again = again
  if (!data) return <GlassSkeleton className="h-40 w-80" />
  const things = data.cart.reduce((s, c) => s + c.price * c.quantity, 0)
  return (
    <div className="grid max-w-5xl grid-cols-1 items-start gap-6 md:grid-cols-2">
      <GlassShoppingCart items={data.cart} onRemove={async (id) => { await wait(300); db.cart = db.cart.filter((c) => c.id !== id); again() }} onQuantityChange={(id, quantity) => { setData((d) => d && { ...d, cart: d.cart.map((c) => (c.id === id ? { ...c, quantity } : c)) }); db.cart = db.cart.map((c) => (c.id === id ? { ...c, quantity } : c)) }} adjustments={data.coupon ? [{ label: data.coupon, amount: -things / 5 }] : undefined} />
      <div className="flex flex-col gap-4">
        <GlassCoupon offer="20% off" title="Your first order" code="HELLO20" applied={data.coupon === 'HELLO20'} onApply={async (code) => { await wait(400); db.coupon = code; again() }} />
        {data.coupon && <button type="button" data-off="" onClick={async () => { db.coupon = null; await again() }}>Take it off</button>}
        <GlassFollowButton aria-label="Follow Ana" pressed={data.follows} onPressedChange={async (on) => { await wait(300); db.follows = on; await again() }} />
        <GlassTicket title="Hatch" number="TT-1" code="tt-1" status={data.status} details={[{ label: 'Things', value: data.cart.length }]} />
        <GlassStorageMeter label="Files" max={64e9} data={[{ label: 'Pictures', value: data.files }, { label: 'Films', value: 9e9 }]} />
      </div>
      <GlassTransferList aria-label="Rights" options={['read', 'write', 'pay', 'send'].map((value) => ({ value, label: value }))} value={data.rights} onValueChange={(rights) => { setData((d) => d && { ...d, rights }); db.rights = rights }} />
      <GlassFlowDiagram aria-label="Way" data={[{ from: 'Order', to: 'Paid?' }, { from: 'Paid?', to: 'Pack', label: 'Yes' }, { from: 'Paid?', to: 'Remind', label: 'No' }]} nodes={[{ id: data.status === 'used' ? 'Pack' : 'Order', tone: 'green' }]} />
    </div>
  )
}
/** An offer page: coupons in a carousel on a phone, the ways to sign in under them, a list that is filtered as one ticks. */
export const Offers = () => {
  const [on, set] = useState<string | null>(null)
  return (
    <div className="flex max-w-full flex-col gap-8">
      <GlassCarousel aria-label="Coupons" slideSize="85cqw"><GlassCarouselSlides>{['A10', 'B20', 'C30', 'D40'].map((c, i) => <GlassCarouselItem key={c}><GlassCoupon offer={`${(i + 1) * 10}% off`} title={`Coupon ${c}`} code={c} applied={on === c} onApply={async () => { await wait(300); set(c) }} /></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel>
      <GlassSignInButtons onSignIn={() => { location.hash = 'left'; return new Promise(() => {}) }}><GlassSignInButton value="a">Continue with email</GlassSignInButton><GlassSignInButton value="b">Continue with work</GlassSignInButton></GlassSignInButtons>
    </div>
  )
}
