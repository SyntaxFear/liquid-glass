import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'

// Without `onQuantityChange` and `onRemove` it is only read: the summary beside a payment form.
export default function Demo() {
  return (
    <GlassShoppingCart
      title="Your order"
      items={[
        { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 },
        { id: 'book', title: 'Field notebook', price: 6.8, quantity: 3 },
      ]}
      adjustments={[
        { label: 'Delivery', amount: 4.5 },
        { label: 'Tax', amount: 13.68 },
      ]}
      className="max-w-sm"
    />
  )
}
