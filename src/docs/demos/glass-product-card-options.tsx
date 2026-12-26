import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'

const sizes = [
  { id: 's', name: '20 l', price: 68, scale: 0.8 },
  { id: 'm', name: '32 l', price: 84, scale: 1 },
  { id: 'l', name: '45 l', price: 112, scale: 1.16 },
]

/** A flat picture where you would have a photo. */
const pack = (scale: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#cfe3d6" d="M0 0h200v200H0z"/><path fill="#b7d3c1" d="M0 150h200v50H0z"/><g transform="translate(100 166) scale(${scale}) translate(-100 -166)"><path fill="none" stroke="#1d4a3a" stroke-width="7" d="M84 62V50a16 16 0 0 1 32 0v12"/><path fill="#2f7d5f" d="M62 86a30 30 0 0 1 30-30h16a30 30 0 0 1 30 30v68a12 12 0 0 1-12 12H74a12 12 0 0 1-12-12z"/><path fill="#1d4a3a" d="M74 116h52v38H74z"/><path fill="#f2b544" d="M74 116h52v7H74zm20 10h12v10H94z"/></g></svg>`,
  )}`

// Choose another size: the price rolls to it, and the picture and the line under the name change with it. What
// stands under the words is yours, and keeps its own press.
export default function Demo() {
  const [size, setSize] = useState(sizes[1])
  return (
    <GlassProductCard
      title="Ridge backpack"
      description={`${size.name}, moss green`}
      media={<img src={pack(size.scale)} alt={`A green backpack of ${size.name}`} />}
      price={size.price}
      onAdd={() => {}}
      className="max-w-64"
    >
      <GlassChipGroup aria-label="Size">
        {sizes.map((one) => (
          <GlassChip key={one.id} pressed={one === size} onPressedChange={() => setSize(one)}>
            {one.name}
          </GlassChip>
        ))}
      </GlassChipGroup>
    </GlassProductCard>
  )
}
