'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'

const views = [
  { place: 'Kazbegi', high: 'h-52', sky: 'bg-[#8ec5e8]', far: 'bg-[#5b87a6]', near: 'bg-[#2f5d46]' },
  { place: 'Vashlovani', high: 'h-36', sky: 'bg-[#f6d6a8]', far: 'bg-[#d99a5b]', near: 'bg-[#8a4f2d]' },
  { place: 'Batumi', high: 'h-44', sky: 'bg-[#f2b5a7]', far: 'bg-[#4d7ea8]', near: 'bg-[#22405f]' },
  { place: 'Mestia', high: 'h-60', sky: 'bg-[#cfd8ea]', far: 'bg-[#8794b8]', near: 'bg-[#3d4a6b]' },
  { place: 'Borjomi', high: 'h-40', sky: 'bg-[#cfe6c8]', far: 'bg-[#6fa07a]', near: 'bg-[#2c5a3f]' },
  { place: 'Vardzia', high: 'h-48', sky: 'bg-[#f3dfb6]', far: 'bg-[#c9935a]', near: 'bg-[#6e4630]' },
  { place: 'Sighnaghi', high: 'h-56', sky: 'bg-[#f7c8a0]', far: 'bg-[#b9695a]', near: 'bg-[#5d3344]' },
  { place: 'Ushguli', high: 'h-36', sky: 'bg-[#b9d7ec]', far: 'bg-[#7d9cb8]', near: 'bg-[#35556f]' },
]

// Narrower columns, and at the most four. What is added goes under the shortest column, and what was there
// stays where it is.
export default function Demo() {
  const [shown, setShown] = useState(5)
  const all = shown === views.length
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5">
      <GlassMasonryGrid columns={4} columnWidth={128}>
        {views.slice(0, shown).map(({ place, high, sky, far, near }) => (
          <figure key={place} className={`relative overflow-hidden rounded-[20px] ${high} ${sky}`}>
            <span className={`absolute top-[34%] left-[20%] size-full rotate-45 rounded-[20px] ${far}`} />
            <figcaption className={`absolute inset-x-0 bottom-0 px-4 pt-2 pb-3 text-sm font-medium text-white ${near}`}>{place}</figcaption>
          </figure>
        ))}
      </GlassMasonryGrid>
      <GlassButton onClick={() => setShown(all ? 5 : views.length)}>{all ? 'Show fewer' : 'Show more'}</GlassButton>
    </div>
  )
}
