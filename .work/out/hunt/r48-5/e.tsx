import { useState } from 'react'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
const Q = ['Ana', 'Mateo', 'Hana', 'Kwame']
export function Own() { return <div className="w-[700px]"><GlassMarquee aria-label="Said" speed={120} contentClassName="gap-4">{Q.map((n) => <GlassTestimonial key={n} variant="plate" className="w-64" name={n} trailing={<GlassLikeButton variant="soft" size="sm" label="Like" count={3} />}>Good.</GlassTestimonial>)}</GlassMarquee></div> }
export function Kept() { const [l, setL] = useState<string[]>([]); return <div className="w-[700px]"><GlassMarquee aria-label="Said" speed={120} contentClassName="gap-4">{Q.map((n) => <GlassTestimonial key={n} variant="plate" className="w-64" name={n} trailing={<GlassLikeButton variant="soft" size="sm" label="Like" count={3 + +l.includes(n)} pressed={l.includes(n)} onPressedChange={(on) => setL((a) => on ? [...a, n] : a.filter((x) => x !== n))} />}>Good.</GlassTestimonial>)}</GlassMarquee></div> }
export function Pad() { return <GlassFloatingWindow title="Notes" corner="bottom-end" width={260}><GlassDrawingCanvas aria-label="Notes" size="sm" className="h-44" onValueChange={(v) => ((window as any).n = v?.strokes.length ?? 0)} /></GlassFloatingWindow> }
