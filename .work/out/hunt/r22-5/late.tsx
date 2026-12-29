import { useState } from 'react'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Cart = () => { const [items, set] = useState([{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }]); return <GlassShoppingCart className="w-80" items={items} onQuantityChange={async (id, quantity) => { (w.told ??= []).push(quantity); await new Promise((r) => setTimeout(r, w.late)); if (!w.no) set((all) => all.map((x) => x.id === id ? { ...x, quantity } : x)) }} /> }
export const Num = () => { const [n, set] = useState<number | null>(2); return <GlassNumberInput aria-label="n" value={n} onValueChange={async (v) => { (w.told ??= []).push(v); await new Promise((r) => setTimeout(r, w.late)); set(v) }} /> }
export const Run = () => <div className="flex flex-col gap-4"><GlassMarquee>{[1, 2, 3].map((n) => <GlassTestimonial key={n} data-m="" variant="plate" name={`Name ${n}`} rating={4}>Words {n}</GlassTestimonial>)}</GlassMarquee><GlassMarquee>{[1, 2, 3].map((n) => <GlassProductCard key={n} data-m="" title={`Mug ${n}`} price={24} onAdd={() => {}} />)}</GlassMarquee><GlassMarquee>{[1, 2, 3].map((n) => <GlassStat key={n} data-m="" label="Visits" value={24} />)}</GlassMarquee><GlassMarquee>{[1, 2, 3].map((n) => <GlassCoupon key={n} data-m="" title="Visits" offer="24" />)}</GlassMarquee></div>
