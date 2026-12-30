import { GlassHotspot } from '@/components/liquid-glass/glass-hotspot'
import { GlassCarousel, GlassCarouselItem } from '@/components/liquid-glass/glass-carousel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import type { ReactNode } from 'react'

const Pic = ({ children }: { children: ReactNode }) => <div className="relative h-80 w-full bg-gradient-to-br from-teal-500 to-orange-400">{children}</div>
const P = [[50, 50], [2, 50], [98, 50], [50, 2], [50, 98], [98, 98]]
const All = () => <Pic>{P.map(([x, y], i) => <GlassHotspot key={i} x={x} y={y} label={`P${i}`} side={(window as any).side} align={(window as any).align}><h3 className="font-semibold">Lamp {i}</h3><p>Hand made of brass, and it may be dimmed.</p></GlassHotspot>)}</Pic>
export const Page = () => <div className="p-10 pt-60 pb-96"><All /></div>
export const Scaled = () => <div className="p-10 pt-60 pb-96"><div className="origin-top-left scale-75"><All /></div></div>
export const InCard = () => <div className="p-10 pt-60 pb-96"><GlassCard className="overflow-hidden p-4"><All /></GlassCard></div>
export const Slides = () => <div className="p-10 pt-60 pb-96"><GlassCarousel aria-label="Rooms">{[1, 2, 3].map((i) => <GlassCarouselItem key={i}><All /></GlassCarouselItem>)}</GlassCarousel></div>

