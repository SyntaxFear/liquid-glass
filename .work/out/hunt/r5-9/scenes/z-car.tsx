import { useState } from 'react'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides, createCarouselController } from '@/components/liquid-glass/glass-carousel'
export default function S() {
  const [c] = useState(createCarouselController)
  const [v, set] = useState(1)
  ;(window as any).car = set
  const N = (window as any).N ?? 30
  return (
    <GlassCarousel controller={c} {...({ page: v, onPageChange: set, 'aria-label': 'C' } as any)}>
      <GlassCarouselSlides>{Array.from({ length: N }, (_, i) => <GlassCarouselItem key={i}><div className="grid h-60 place-items-center bg-teal-600">{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides>
      <GlassCarouselControls />
    </GlassCarousel>
  )
}
