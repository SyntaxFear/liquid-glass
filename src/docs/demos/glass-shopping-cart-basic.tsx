import { useState } from 'react'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'

/** Flat pictures where you would have photos. */
const picture = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${ground}" d="M0 0h64v64H0z"/>${shapes}</svg>`)}`
const mug = picture('#f3c9a5', '<path fill="none" stroke="#1f5f7a" stroke-width="4" d="M42 27h4a6 6 0 0 1 0 12h-4"/><path fill="#2b7a99" d="M16 18h27v24a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z"/><path fill="#fdf6ea" d="M16 28h27v5H16z"/>')
const lamp = picture('#dfe6ef', '<path fill="#e4573d" d="M24 12h16l8 18H16z"/><path fill="#33415c" d="M30 30h4v18h-4zM22 48h20v4H22z"/>')
const book = picture('#d8ead9', '<path fill="#2e7d5b" d="M18 12h28v40H18z"/><path fill="#f0b429" d="M24 20h16v4H24zM24 28h10v3H24z"/>')

const first: GlassShoppingCartItem[] = [
  { id: 'mug', title: 'Enamel mug', description: 'Sea blue', media: <GlassImage src={mug} alt="" placeholder="#f3c9a5" />, price: 24, originalPrice: 32, quantity: 2 },
  { id: 'lamp', title: 'Reading lamp', description: 'Poppy red', media: <GlassImage src={lamp} alt="" placeholder="#dfe6ef" />, price: 89.5, max: 3 },
  { id: 'book', title: 'Field notebook', description: 'Lined, 96 pages', media: <GlassImage src={book} alt="" placeholder="#d8ead9" />, price: 6.8 },
]

// Change how many there are and the sums roll. The bin takes one out: its row folds, and the focus goes on
// to the next. On a phone a row can be drawn aside too. Take them all out to see it empty.
export default function Demo() {
  const [items, setItems] = useState(first)
  return (
    <GlassShoppingCart
      items={items}
      onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
      onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
      adjustments={[{ label: 'Delivery', amount: 4.5 }]}
      onCheckout={() => new Promise((resolve) => setTimeout(resolve, 1200))}
      className="max-w-sm"
    />
  )
}
