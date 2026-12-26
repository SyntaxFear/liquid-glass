import { useState, type FormEvent } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'

const first: GlassShoppingCartItem[] = [
  { id: 'beans', title: 'Coffee beans', description: 'House roast, 500 g', price: 14.5, quantity: 2 },
  { id: 'filter', title: 'Paper filters', description: 'Size 02, box of 100', price: 6, max: 5 },
]

// What stands between the sums and the button is yours: here a field for a code. Write HELLO and press
// Apply: a line comes in, and the total rolls down.
export default function Demo() {
  const [items, setItems] = useState(first)
  const [code, setCode] = useState('')
  const [taken, setTaken] = useState(false)
  const [wrong, setWrong] = useState(false)
  const things = items.reduce((sum, { price, quantity = 1 }) => sum + (price ?? 0) * quantity, 0)

  const apply = (event: FormEvent) => {
    event.preventDefault()
    const right = code.trim().toUpperCase() === 'HELLO'
    setTaken(right)
    setWrong(!right)
  }
  return (
    <GlassShoppingCart
      items={items}
      currency="EUR"
      onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
      onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
      adjustments={[{ label: 'Delivery', amount: 'Free' }, ...(taken ? [{ label: 'HELLO, 10% off', amount: -things / 10 }] : [])]}
      onCheckout={() => new Promise((resolve) => setTimeout(resolve, 1200))}
      className="max-w-sm"
    >
      <form onSubmit={apply}>
        <GlassInputGroup variant="soft" className="w-full">
          <GlassInputGroupInput aria-label="Code" placeholder="HELLO" value={code} onValueChange={(next) => (setCode(next), setWrong(false))} aria-invalid={wrong || undefined} autoComplete="off" />
          <GlassInputGroupButton type="submit">{taken ? 'Applied' : 'Apply'}</GlassInputGroupButton>
        </GlassInputGroup>
        {wrong && (
          <p role="status" className="mt-1.5 px-4 text-[13px] text-current/70">
            This code is not known.
          </p>
        )}
      </form>
    </GlassShoppingCart>
  )
}
