import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

export const Clocks = () => {
  const [n, setN] = useState(0)
  const [size, setSize] = useState<'sm' | 'lg'>('sm')
  const [h12, setH12] = useState(true)
  return (
    <div className="flex flex-col items-start gap-5">
      <div className="flex w-full flex-wrap items-end gap-6">
        <GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={h12} size={size} seconds />
        <GlassFlipClock label="Tbilisi" timeZone="Asia/Tbilisi" locale="ka" hour12={h12} size={size} />
        <GlassFlipClock label="Seoul" locale="ko" timeZone="Asia/Seoul" size="sm" hour12 />
      </div>
      <GlassFlipClock at={Date.UTC(2026, 11, 29, 9, 59) + n * 60000} timeZone="UTC" size="lg" label="Departure" />
      <GlassFlipClock at="nonsense" label="Bad" size="sm" />
      <GlassButton onClick={() => setN(n + 1)}>Next minute</GlassButton>
      <GlassButton onClick={() => setSize(size === 'sm' ? 'lg' : 'sm')}>Size</GlassButton>
      <GlassButton onClick={() => setH12(!h12)}>12/24</GlassButton>
      <GlassDialog><GlassDialogTrigger>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Now</GlassDialogTitle><GlassFlipClock seconds className="w-full" /></GlassDialogContent></GlassDialog>
    </div>
  )
}
const long = 'I changed the date twice and never had to call anyone. The second time was half past eleven at night, from a bus with one bar of signal, and the new booking was in my mail before the next stop. My guests never noticed that anything had moved. I would do it again tomorrow if somebody asked me to, and I would tell them the same thing.'
export const Praise = () => (
  <div className="flex w-full flex-col gap-5">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {[['Ana Beridze', long, 5], ['Jo', 'Good.', 3.5], ['Maximiliane Oberhuber-Schachtschneider', long, null]].map(([n, t, r]) => (
        <GlassTestimonial key={n as string} name={n as string} rating={r as number} lines={3} description="Bakery owner" trailing="May 2026" href="#x">{t}</GlassTestimonial>
      ))}
    </div>
    <GlassMarquee>{[1, 2, 3, 4].map((i) => <GlassTestimonial key={i} variant="plate" name={`Person ${i}`} className="w-72" lines={2}>{long}</GlassTestimonial>)}</GlassMarquee>
    <GlassCarousel><GlassCarouselSlides>{[1, 2, 3].map((i) => <GlassCarouselItem key={i}><GlassTestimonial size="lg" name={`Slide ${i}`} lines={2}>{long}</GlassTestimonial></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel>
    <GlassCard className="p-4"><GlassTestimonial name="In a card" lines={2} moreLabel="Mehr" lessLabel="Weniger">{long}</GlassTestimonial></GlassCard>
  </div>
)
