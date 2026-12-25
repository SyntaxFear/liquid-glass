import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
const n = +(new URLSearchParams(location.search).get('n') ?? 9)
export default function M() { return <div className="p-4"><GlassCarousel aria-label="c"><GlassCarouselSlides>{Array.from({ length: n }, (_, i) => <GlassCarouselItem key={i}><div className="grid h-40 place-items-center rounded-2xl bg-teal-700 text-white">{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div> }
