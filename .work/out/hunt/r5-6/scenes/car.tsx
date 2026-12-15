import { useState } from 'react'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
const q = new URLSearchParams(location.search)
const v = q.get('v') === '1'
export default function M() { const [n, set] = useState(+(q.get('n') ?? 9)); return <div className="min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><div className="flex gap-3 text-xs">{[1, 2, 5, 9, 12, 60].map((k) => <button key={k} id={'n' + k} onClick={() => set(k)}>{k}</button>)}</div><GlassCarousel aria-label="c" {...(q.get('play') ? { interval: 3000 } : {})} {...(v ? { orientation: 'vertical', height: (q.get('h') ?? '420') + 'px' } as any : {})}><GlassCarouselSlides>{Array.from({ length: n }, (_, i) => <GlassCarouselItem key={i}><div className="grid h-40 place-items-center rounded-2xl bg-teal-700 text-white">{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel></div> }
