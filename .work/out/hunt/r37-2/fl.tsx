'use client'
import { useState } from 'react'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
const A = { files: [{ label: 'Photos', value: 30e9 }, { label: 'Films', value: 9e9 }, { label: 'Mail', value: 2e9 }], ways: [{ from: 'Order', to: 'Paid?' }, { from: 'Paid?', to: 'Pack', label: 'Yes' }, { from: 'Paid?', to: 'Remind', label: 'No' }], goods: ['mug', 'rope', 'lamp', 'coat'], taken: ['rope'], at: '2026-12-30T09:15Z', cart: [{ id: 'mug', title: 'Mug', price: 24, quantity: 2 }, { id: 'rope', title: 'Rope', price: 18.25, quantity: 1 }], sky: 'linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)', status: 'valid', code: 'HELLO20', done: false, light: 30, on: true }
const B: typeof A = { files: [{ label: 'Films', value: 40e9 }, { label: 'Mail', value: 1e9 }], ways: [{ from: 'Order', to: 'Pack' }, { from: 'Pack', to: 'Post' }, { from: 'Post', to: 'Done' }], goods: ['tea', 'mug', 'salt'], taken: ['tea', 'salt'], at: '2026-12-30T17:40Z', cart: [{ id: 'tea', title: 'Tea', price: 4, quantity: 9 }], sky: 'radial-gradient(circle, #fdf3e1 0%, #00c3d0 40%, #ff8d28 100%)', status: 'used', code: 'TEA', done: true, light: 90, on: false }
const NONE: typeof A = { files: [], ways: [], goods: [], taken: [], at: '', cart: [], sky: '', status: 'valid', code: '', done: false, light: 0, on: false }
/** One customer and the next, with nothing between them while the server is asked. */
export const App = () => {
  const [d, set] = useState(A); (window as any).show = (w: string) => set(w === 'a' ? A : w === 'b' ? B : NONE)
  return (
    <div className="grid max-w-5xl grid-cols-3 items-start gap-6" data-all="">
      <GlassStorageMeter label="Files" max={64e9} data={d.files} /><GlassFlowDiagram aria-label="Way" data={d.ways} /><GlassTransferList aria-label="Goods" size="sm" options={d.goods.map((value) => ({ value, label: value }))} value={d.taken} />
      <GlassAnalogClock at={d.at} timeZone="Asia/Tbilisi" /><GlassShoppingCart items={d.cart} onQuantityChange={() => {}} onRemove={() => {}} /><GlassGradientPanel aria-label="Sky" value={d.sky} />
      <GlassTicket title="Hatch" code={d.code} number={d.code} status={d.status as any} /><GlassCoupon offer="20%" title="First" code={d.code} applied={d.done} onApply={() => {}} /><GlassControlCenter aria-label="Till"><GlassControlSlider label="Light" icon="L" value={d.light} /><GlassControlToggle label="On" icon="O" pressed={d.on} /></GlassControlCenter>
    </div>
  )
}
