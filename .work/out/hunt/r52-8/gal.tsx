'use client'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${c}"/><circle cx="400" cy="300" r="180" fill="white"/></svg>`)}`
const C = ['#0a84ff', '#34c759', '#ff9f0a', '#ff375f', '#5e5ce6', '#64d2ff', '#884400']
const I = (p: { className: string }) => C.map((c, i) => <GlassLightboxImage key={c} src={pic(c)} alt={`View ${i + 1}`} width={800} height={600} {...p} />)
export const Slides = () => <main className="mx-auto max-w-4xl p-4"><GlassLightbox><GlassCarousel aria-label="Pictures"><GlassCarouselSlides>{I({ className: 'aspect-[4/3] w-full rounded-[20px]' }).map((x, i) => <GlassCarouselItem key={i}>{x}</GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></GlassLightbox></main>
export const Strip = () => <main className="mx-auto max-w-xl p-4"><GlassLightbox><div className="flex gap-2 overflow-x-auto">{I({ className: 'aspect-square h-40 shrink-0' })}</div></GlassLightbox></main>
export const Area = () => <main className="mx-auto max-w-xl p-4"><GlassLightbox><GlassScrollArea className="h-64"><div className="grid grid-cols-2 gap-2">{I({ className: 'aspect-square' })}</div></GlassScrollArea></GlassLightbox></main>
export const Plain = () => <main className="mx-auto max-w-xl p-4"><GlassLightbox><div className="grid grid-cols-2 gap-2">{I({ className: 'aspect-square' })}</div></GlassLightbox></main>
