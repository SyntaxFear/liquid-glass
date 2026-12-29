import { useState } from 'react'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
const w = (typeof window === 'undefined' ? {} : window) as any
const pic = (W: number, h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}"><path fill="#2b7a99" d="M0 0h${W}v${h}H0z"/><circle cx="${W / 2}" cy="${h / 2}" r="${W / 4}" fill="#f0b429"/></svg>`)}`
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const plans = [{ value: 'solo', title: 'Solo', price: 0, features: ['1 seat'] }, { value: 'team', title: 'Team', price: 12, highlighted: true, badge: 'Popular', features: ['10 seats'] }]
export const Slides = () => <div className="flex flex-col gap-6"><GlassCarousel aria-label="T"><GlassCarouselSlides>{[1, 2, 3, 4].map((n) => <GlassCarouselItem key={n}><GlassProductCard title={`Mug ${n}`} price={24} media={<GlassImage src={pic(60, 60)} alt="" />} onAdd={() => {}} /></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel><GlassCarousel aria-label="U"><GlassCarouselSlides>{[1, 2, 3].map((n) => <GlassCarouselItem key={n}><GlassTicket title={`Night ${n}`} code={`https://x.example/${n}`} number={`N-${n}`} /></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel></div>
export const Dash = () => <GlassBentoGrid columns={3}><GlassBentoTile across={2} title="Chart"><GlassLineChart data={[{ d: 'Mon', v: 3 }, { d: 'Tue', v: 6 }, { d: 'Wed', v: 4 }]} x="d" series={[{ key: 'v', label: 'Visits' }]} aria-label="c" /></GlassBentoTile><GlassBentoTile className="p-0"><GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" /></GlassBentoTile><GlassBentoTile title="Form"><GlassInput aria-label="Name" /></GlassBentoTile><GlassBentoTile title="Button" ><GlassButton>Go</GlassButton></GlassBentoTile><GlassBentoTile media={<GlassAspectRatio ratio={16 / 9}><img src={pic(60, 60)} alt="" /></GlassAspectRatio>} title="Ratio" /></GlassBentoGrid>
/** Each in the places a page has. */
export const Prop = () => { const [ok, set] = useState(false); return <form onSubmit={(e) => { e.preventDefault(); w.sent = (w.sent ?? 0) + 1 }} className="flex flex-col gap-4">
  <GlassFlipCard aria-label="F" className="w-72 p-5" front={<GlassInput name="a" aria-label="A" />} back={<GlassInput name="b" aria-label="B" />} />
  <GlassPricingTable plans={plans} onChoose={async (p) => { await wait(200); if (!ok) throw new Error('no') ; w.took = p }} />
  <GlassCoupon offer="10%" title="T" code="A" onApply={async () => false} onAppliedChange={() => (w.applied = 1)} />
  <GlassConfetti active={ok}>Text only</GlassConfetti><label><input type="checkbox" id="ok" checked={ok} onChange={(e) => set(e.target.checked)} />ok</label><button id="send">Send</button></form> }
export const TabsIn = () => { const [v, set] = useState('a'); return <div><GlassButton onClick={() => set(v === 'a' ? 'b' : 'a')}>Swap</GlassButton><div hidden={v !== 'a'}><GlassTicket title="A" number="1" code="1" /><GlassMasonryGrid><div>1</div></GlassMasonryGrid></div><div hidden={v !== 'b'}><GlassTicket className="w-80" title="B" number="1" code="1" id="tb" /><GlassReceipt title="R" items={[{ id: 'a', title: 'x', price: 1 }]} /><GlassMasonryGrid id="mb" columnWidth={150}>{[40, 90, 60, 30, 50, 70, 80].map((h, i) => <div key={i} style={{ height: h }} className="bg-red-200" />)}</GlassMasonryGrid><GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" /></div></div> }
const all: any = { flip: <GlassFlipCard front="Front" back="Back of it" className="p-5" />, tilt: <GlassTiltCard className="p-5">Tilt</GlassTiltCard>, spot: <GlassSpotlightCard className="p-5">Spot</GlassSpotlightCard>, stack: <GlassCardStack>{['a', 'b'].map((x) => <p key={x}>Card {x} words</p>)}</GlassCardStack>, bento: <GlassBentoGrid><GlassBentoTile title="A" /><GlassBentoTile title="B" /></GlassBentoGrid>, mason: <GlassMasonryGrid><p>one</p><p>two</p></GlassMasonryGrid>, product: <GlassProductCard title="Mug" price={24} rating={4} onAdd={() => {}} />, cart: <GlassShoppingCart items={[{ id: 'a', title: 'Mug', price: 3 }]} onQuantityChange={() => {}} onRemove={() => {}} onCheckout={() => {}} />, coupon: <GlassCoupon offer="20% off" title="First" code="HELLO" onApply={() => {}} />, receipt: <GlassReceipt title="North" items={[{ id: 'a', title: 'Mug', price: 3 }]} />, ticket: <GlassTicket title="Night" number="N-1" code="x" />, price: <GlassPricingTable plans={plans} onChoose={() => {}} />, weather: <GlassWeatherCard place="Lisbon" temperature={3} condition="rain" hours={[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({ time: `2026-10-16T0${n}:00`, temperature: n, condition: 'rain' }))} />, say: <GlassTestimonial name="Ana">Words of it</GlassTestimonial>, conf: <GlassConfetti active={false}><GlassButton>x</GlassButton></GlassConfetti> }
export const Everywhere = () => <div className="flex flex-col gap-2">{Object.keys(all).map((k) => <div key={k} data-k={k}><div data-p="row" className="flex items-center gap-2"><span>Name</span>{all[k]}<span>after</span></div><div data-p="center" className="flex flex-col items-center">{all[k]}</div><div data-p="between" className="flex w-60 justify-between">{all[k]}<b>end</b></div></div>)}</div>
