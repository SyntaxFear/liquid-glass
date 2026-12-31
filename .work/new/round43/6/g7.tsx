import { useRef, useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(a)
export function Flip() {
  const [p, set] = useState<any>({}); const ref = useRef<HTMLDivElement>(null); W.set = set; W.R = ref
  return <form id="fo" className="p-10" onSubmit={(e) => { e.preventDefault(); log('sent', Object.fromEntries(new FormData(e.currentTarget))) }}><GlassFlipCard ref={ref} id="f" data-x="1" aria-label="Porto" className="h-56 w-72 p-5" onFlippedChange={(f) => log('flip', f)} front={<><h3 className="pe-8" id="t">Porto</h3><button type="button" id="in" onClick={() => log('in')}>In</button><input name="a" id="a" defaultValue="A" /></>} back={<><p id="u" className="pe-8">Three nights</p><input name="b" id="b" required /></>} {...p} /><button id="send">send</button></form>
}
export function Kept() { const [f, setF] = useState(false); W.setF = setF; return <div className="p-10"><GlassFlipCard id="f" className="h-40 w-60 p-5" flipped={f} onFlippedChange={(v) => { log('flip', v); if (!W.refuse) setF(v) }} front="Front" back="Back" /></div> }
const P = ({ c }: { c: string }) => <div className={`h-40 rounded-[28px] ${c} p-5`}>side</div>
export const Flips = () => <div className="grid grid-cols-1 gap-6 bg-[linear-gradient(120deg,#0f766e,#f59e0b)] p-4 sm:grid-cols-3">
  <GlassFlipCard className="h-40 p-5" front={<h3 className="pe-8">Front</h3>} back="b" /><GlassFlipCard defaultFlipped className="p-5" front="short" back={<p className="pe-8">{'A back that is longer than the front, '.repeat(6)}</p>} /><GlassFlipCard variant="bare" front={<P c="bg-sky-500" />} back={<P c="bg-rose-500" />} /><GlassFlipCard variant="bare" controls={false} defaultFlipped front={<P c="bg-sky-500" />} back={<P c="bg-rose-500" />} /><GlassFlipCard pressable={false} className="rounded-none p-8" front="square" back="x" /><GlassFlipCard controls={false} className="h-40 p-5 rounded-3xl" front="no button" back="x" /></div>
export function Test() {
  const [p, set] = useState<any>({}); const ref = useRef<HTMLElement>(null); W.set = set; W.R = ref
  return <div className="w-96 p-6"><GlassTestimonial key={p.key} ref={ref} id="t" data-x="1" name="Ana Beridze" {...p}>{p.text ?? 'The oven went at six in the morning. We were open again by noon. Everybody had bread, and nobody noticed that it had been a close thing at all.'}</GlassTestimonial></div>
}
const long = 'The oven went at six in the morning. We were open again by noon. '
export const Tests = () => <div className="grid gap-5 bg-[linear-gradient(120deg,#0f766e,#f59e0b)] p-4 sm:grid-cols-3">{(['plain', 'plate', 'glass'] as const).flatMap((v) => [
  <GlassTestimonial key={v} variant={v} name="Ana Beridze" description="Bakery owner, Tbilisi" rating={4.5} trailing="12 May 2026">{long}</GlassTestimonial>,
  <GlassTestimonial key={v + 1} variant={v} size="lg" lines={2} name="Konstantin Alexandrowitsch Wolkenstein-Trostburg" href="#x" rating={0} trailing={<b>Northwind Traders</b>}>{long.repeat(3)}</GlassTestimonial>,
  <GlassTestimonial key={v + 2} variant={v} avatar={null} marks={false} name="Li" className="rounded-none p-2">Short.</GlassTestimonial>])}</div>
