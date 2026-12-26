import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

// It slides out of its slot once, as it is first shown. The number of the order can be copied, and the code
// at the foot opens the same receipt on a phone.
export default function Demo() {
  return (
    <GlassReceipt
      title="North & Pine"
      description="12 Harbour Street"
      details={[
        { label: 'Order', value: 'NP-20417', copy: true },
        { label: 'Date', value: '28 Dec 2026, 14:05' },
      ]}
      items={[
        { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 },
        { id: 'lamp', title: 'Reading lamp', price: 89.5 },
      ]}
      adjustments={[
        { label: 'Welcome, 10% off', amount: -13.75 },
        { label: 'Delivery', amount: 'Free' },
      ]}
      payments={[{ label: 'Visa ending 4242', amount: 123.75 }]}
      code="https://northandpine.example/r/20417"
    >
      Thank you. Anything can come back within 30 days.
    </GlassReceipt>
  )
}
