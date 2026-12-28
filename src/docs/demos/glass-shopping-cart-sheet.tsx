import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ShoppingBag02Icon } from '@hugeicons/core-free-icons'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'

/** Flat pictures where you would have photos. */
const picture = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${ground}" d="M0 0h64v64H0z"/>${shapes}</svg>`)}`
const pack = picture('#cfe3d6', '<path fill="#2f7a5c" d="M20 22a12 12 0 0 1 24 0v30H20z"/><path fill="#1d5540" d="M24 34h16v14H24z"/><path fill="#f0b429" d="M24 34h16v4H24z"/>')
const tent = picture('#26406b', '<path fill="#1a2d4d" d="M0 46h64v18H0z"/><path fill="#ef8a4c" d="M32 16 54 48H10z"/><path fill="#ffe9b8" d="M32 28l7 20H25z"/>')

const first: GlassShoppingCartItem[] = [
  { id: 'pack', title: 'Ridge backpack', description: '32 l, moss green', media: <GlassImage src={pack} alt="" placeholder="#cfe3d6" />, price: 84 },
  { id: 'tent', title: 'Two-person tent', description: '1.9 kg', media: <GlassImage src={tent} alt="" placeholder="#26406b" />, price: 249, soldOut: true },
]

// The cart beside the page. In a sheet it is `bare`: the sheet is the glass, and has the title. A thing that
// was sold meanwhile stays, says so and is not counted. (`initialFocus`: or the first number would have the focus,
// and a phone would bring its keyboard.)
export default function Demo() {
  const [items, setItems] = useState(first)
  return (
    <div className="flex h-60 items-center justify-center">
      <GlassSheet side="right">
        <GlassSheetTrigger size="lg" icon={<HugeiconsIcon icon={ShoppingBag02Icon} />} iconPosition="start">
          Cart
        </GlassSheetTrigger>
        <GlassSheetContent initialFocus="content">
          <GlassSheetTitle>Cart</GlassSheetTitle>
          <GlassSheetBody>
            <GlassShoppingCart
              variant="bare"
              title={null}
              aria-label="Cart"
              items={items}
              onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
              onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
              onCheckout={() => new Promise((resolve) => setTimeout(resolve, 1200))}
            />
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
