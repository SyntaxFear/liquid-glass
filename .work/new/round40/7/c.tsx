import { useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { ICONS } from './kit'
export const Corner = () => <GlassCard className="relative h-60 w-80 p-5"><p data-t="text">A folder</p>
  <div data-t="icon"><GlassIconPicker aria-label="Icon" icons={ICONS} defaultValue="sun" className="absolute top-4 right-4" /></div>
  <div data-t="month"><GlassMonthPicker aria-label="Month" className="absolute bottom-4 left-4" /></div>
  <div data-t="mask"><GlassMaskedInput aria-label="Plate" mask="@@-###" className="absolute top-20 left-4 w-40" /></div>
  <div data-t="hold"><GlassHoldButton variant="soft" onConfirm={() => {}} className="absolute bottom-4 right-4">Hold</GlassHoldButton></div></GlassCard>
export const Phone = () => <div className="flex gap-2"><div data-h="hold"><GlassHoldButton onConfirm={() => {}} className="hidden sm:flex">Hold to delete</GlassHoldButton></div><div data-h="button"><GlassButton className="hidden sm:flex">Plain</GlassButton></div><div data-h="buttoninline"><GlassButton className="hidden sm:inline-flex">Plain</GlassButton></div><div data-h="mask"><GlassMaskedInput aria-label="P" mask="##" className="hidden sm:flex" /></div></div>
export const Bar = () => { const [n, set] = useState(1); return <><p>Page</p><GlassShoppingCart variant="panel" title={null} items={[{ id: 'a', title: 'Mug', price: 4, quantity: n }]} onQuantityChange={(_, q) => set(q)} onCheckout={() => {}} className="fixed bottom-4 inset-x-4" /></> }
export const Said = () => <GlassTestimonial name="Ana" className="fixed bottom-4 inset-x-4">Good.</GlassTestimonial>
export const Pad = () => <GlassCardStack aria-label="x" className="fixed bottom-4 inset-x-4"><p>One</p><p>Two</p></GlassCardStack>
