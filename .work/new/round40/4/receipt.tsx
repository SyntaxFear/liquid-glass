import { useState } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const mug = { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }
export const Ends = () => { const [n, set] = useState(3); return <div className="flex flex-col gap-4 p-4">
  <button onClick={() => set(n - 1)}>less</button>
  <GlassReceipt id="r1" title="Changing" items={[mug, { id: 'l', title: 'Lamp', price: 89.5 }, { id: 'z', title: 'Bag', price: 0.1, quantity: 3 }].slice(0, Math.max(0, n))} />
  <GlassReceipt id="none" title="Nothing" items={[]} />
  <GlassReceipt id="free" title="Free" items={[{ id: 'a', title: 'Sample', price: 0 }, { id: 'b', title: 'Unknown', price: null }, { id: 'c', title: 'Returned', price: 12, quantity: -1 }]} adjustments={[{ label: 'Delivery', amount: 0 }]} total={0} payments={[{ label: 'Cash', amount: 20 }, { label: 'Change', amount: -20 }]} code="x" />
  <GlassReceipt id="mid" className="max-w-md mx-auto rounded-xl shadow-none text-lg p-6" title="Classes" items={[mug]} details={[{ label: 'Order', value: 'NP-20417', copy: true }]}>Thanks</GlassReceipt>
  <GlassCard className="p-6"><GlassReceipt id="bare" variant="bare" title="Bare" items={[mug]} /></GlassCard>
</div> }
