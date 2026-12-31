'use client'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${c}"/><circle cx="400" cy="300" r="180" fill="white"/></svg>`)}`
const C = ['#0a84ff', '#34c759', '#ff9f0a', '#ff375f', '#5e5ce6', '#64d2ff']
const I = () => Array.from({ length: 24 }, (_, i) => <GlassLightboxImage key={i} src={pic(C[i % 6])} alt={`View ${i + 1}`} width={800} height={600} className="aspect-square rounded-2xl" />)
const Glow = () => <div aria-hidden className="pointer-events-none absolute -end-60 top-20 -z-1 size-[600px] rounded-full bg-sky-200" />
const Grid = () => <GlassLightbox><div className="grid grid-cols-2 gap-3 md:grid-cols-3">{I()}</div></GlassLightbox>
// A landing page: a glow that hangs over the edge, cut off by the wrapper
export const Wrapper = () => <main className="relative isolate overflow-hidden"><Glow /><div className="mx-auto max-w-5xl p-6"><h1 className="mb-6 text-4xl font-bold">Our work</h1><Grid /></div></main>
export const WrapperX = () => <main className="relative isolate overflow-x-hidden"><Glow /><div className="mx-auto max-w-5xl p-6"><h1 className="mb-6 text-4xl font-bold">Our work</h1><Grid /></div></main>
export const Clip = () => <main className="relative isolate overflow-x-clip"><Glow /><div className="mx-auto max-w-5xl p-6"><h1 className="mb-6 text-4xl font-bold">Our work</h1><Grid /></div></main>
export const Masonry = () => <main className="relative isolate overflow-hidden"><Glow /><div className="mx-auto max-w-5xl p-6"><h1 className="mb-6 text-4xl font-bold">Our work</h1><GlassLightbox><GlassMasonryGrid columns={3}>{I()}</GlassMasonryGrid></GlassLightbox></div></main>
