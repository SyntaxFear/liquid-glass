import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon } from '@hugeicons/core-free-icons'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

/** A flat picture where you would have a photo. */
const mug = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#f3c9a5" d="M0 0h200v200H0z"/><path fill="#e8b48a" d="M0 138h200v62H0z"/><ellipse cx="98" cy="152" rx="56" ry="8" fill="#c98f66"/><path fill="none" stroke="#1f5f7a" stroke-width="11" d="M134 84h10a18 18 0 0 1 0 42h-12"/><path fill="#2b7a99" d="M54 62h84v74a16 16 0 0 1-16 16H70a16 16 0 0 1-16-16z"/><ellipse cx="96" cy="62" rx="42" ry="9" fill="#174a60"/><path fill="#fdf6ea" d="M54 96h84v14H54z"/></svg>',
)}`

// Press Add to cart: the button waits for the shop and then says Added, with a check. Anywhere else the
// card is the link of its name. The heart keeps it for later, and the price from before is struck through.
export default function Demo() {
  const [kept, setKept] = useState(false)
  return (
    <GlassProductCard
      title="Enamel mug"
      description="Sea blue, 350 ml"
      href="#enamel-mug"
      media={<GlassImage src={mug} alt="A blue mug with a white stripe" placeholder="#f3c9a5" />}
      mediaAction={
        <GlassToggle size="sm" tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} aria-label="Keep for later" pressed={kept} onPressedChange={setKept} />
      }
      badge="New"
      price={24}
      originalPrice={32}
      currency="EUR"
      rating={4.6}
      ratingCount={128}
      onAdd={() => new Promise((resolve) => setTimeout(resolve, 900))}
      className="max-w-64"
    />
  )
}
