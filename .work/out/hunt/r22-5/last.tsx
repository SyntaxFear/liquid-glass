import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassTiltCard } from '@/components/liquid-glass/glass-tilt-card'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSpotlightCard } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
export const All = () => <div className="grid grid-cols-3 items-start gap-6">
  <GlassTestimonial variant="glass" name="Ana" rating={4} role="Chef">The words of it are here.</GlassTestimonial>
  <GlassWeatherCard variant="glass" place="Lisbon" temperature={16} condition="cloudy" high={18} low={9} />
  <GlassProductCard variant="glass" title="Mug" price={18} oldPrice={24} onAdd={() => {}} />
  <GlassCoupon variant="glass" title="20% off" code="HELLO" >Everything</GlassCoupon>
  <GlassReceipt title="North" items={[{ name: 'Mug', price: 3 }]} total={3} />
  <GlassShoppingCart items={[{ id: 'a', title: 'Mug', price: 3, quantity: 2 }]} onQuantityChange={() => {}} onCheckout={() => {}} />
  <GlassCardStack aria-label="S">{['One', 'Two', 'Three'].map((x) => <p key={x}>{x} card</p>)}</GlassCardStack>
  <GlassTiltCard>Tilt</GlassTiltCard><GlassFlipCard back="Back">Front</GlassFlipCard><GlassSpotlightCard>Spot</GlassSpotlightCard>
  <GlassBentoGrid className="col-span-3">{['A', 'B', 'C'].map((x) => <GlassBentoTile key={x} title={x} description="Words of it" />)}</GlassBentoGrid>
  <GlassMasonryGrid className="col-span-3">{[40, 80, 60, 30].map((h, i) => <div key={i} style={{ height: h }} className="rounded-xl bg-current/10 p-2">{i}</div>)}</GlassMasonryGrid>
</div>
