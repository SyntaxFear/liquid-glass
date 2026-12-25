import { GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselPlay, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
export default function Car() {
  const p = new URLSearchParams(location.search), n = +(p.get('n') ?? 12), v = p.get('v'), own = p.get('own')
  return <main className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassCarousel aria-label="Places" interval={p.get('play') ? 3000 : undefined} defaultPage={+(p.get('at') ?? 1)} orientation={v ? 'vertical' : 'horizontal'} slideSize={v ? '200px' : '220px'}>
      <GlassCarouselSlides>{Array.from({ length: n }, (_, i) => <GlassCarouselItem key={i}><div className="grid h-48 place-items-center rounded-2xl bg-teal-700 text-2xl text-white">{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides>
      {own ? <GlassCarouselControls className="justify-center"><GlassCarouselPlay /><GlassCarouselIndicators /></GlassCarouselControls> : <GlassCarouselControls />}
    </GlassCarousel></main>
}
