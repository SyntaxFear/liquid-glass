import { useEffect, useRef, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
const W = window as any
const svg = (w: number, h: number, a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 600 400'><rect width='600' height='400' fill='${a}'/>${Array.from({ length: 24 }, (_, i) => `<rect x='${(i % 6) * 100 + 20}' y='${Math.floor(i / 6) * 100 + 20}' width='60' height='60' fill='${b}'/><text x='${(i % 6) * 100 + 30}' y='${Math.floor(i / 6) * 100 + 60}' font-size='24' fill='white'>${i}</text>`).join('')}</svg>`)}`
const P = svg(600, 400, '#fde68a', '#b45309'), F = svg(2400, 1600, '#bbf7d0', '#166534')
export function Bento() {
  const [p, set] = useState<any>({}), [t, setT] = useState<any>({}), [wide, setW] = useState(1000), [hide, setHide] = useState(false)
  const r = useRef<HTMLDivElement>(null), q = useRef<HTMLDivElement>(null)
  W.set = set; W.tile = setT; W.wide = setW; W.hide = setHide; W.R = r; W.Q = q
  return <div style={{ width: wide }} className="max-w-full p-4 text-black dark:text-white"><GlassBentoGrid ref={r} id="g" data-x="1" aria-label="Board" {...p}>
    <GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src={P} alt="" />} ref={q} id="t0" data-y="1" onClick={() => (W.hit = 1)} {...t} />
    <GlassBentoTile title={<h3>Tonight</h3>} id="t1">Two guests</GlassBentoTile>
    {hide ? null : <GlassBentoTile title={<h3>Rating</h3>} description="Out of five, by all of the guests of this summer" id="t2">4.8</GlassBentoTile>}
    <GlassBentoTile across={2} title={<h3>Bookings</h3>} id="t3" className="p-2 rounded-none"><div className="h-60 bg-red-200">tall</div></GlassBentoTile>
    <GlassBentoTile across={3} description="Only a description" id="t4" />
    <GlassBentoTile media={<img src={P} alt="only" />} id="t5" />
    <GlassBentoTile across={4} down={3} id="t6"><b>bare</b></GlassBentoTile>
    <GlassBentoTile title={<h3><a href="#x" className="after:absolute after:inset-0">All a link</a></h3>} id="t7"><button className="relative z-2" onClick={() => (W.btn = 1)}>btn</button></GlassBentoTile>
  </GlassBentoGrid></div>
}
export function BentoTwice() { return <div className="relative p-4"><img src={P} alt="" className="absolute inset-0 size-full object-cover" /><div className="relative grid gap-6">{([2, 3, 4] as const).map((c) => <GlassBentoGrid key={c} columns={c} variant="glass" rowHeight={120} className="gap-5"><GlassBentoTile across={2} title={<h3>Grüße aus Donaudampfschifffahrtsgesellschaft</h3>} description="Lang" /><GlassBentoTile title="One">1</GlassBentoTile><GlassBentoTile down={2} title="Tall" media={<img src={F} alt="" />} /><GlassBentoTile title="Two">2</GlassBentoTile></GlassBentoGrid>)}</div></div> }
export function Mag() {
  const [p, set] = useState<any>({})
  const r = useRef<HTMLDivElement>(null)
  W.set = set; W.R = r; W.P = P; W.F = F
  return <div className="w-[600px] max-w-full p-4"><GlassMagnifier className="aspect-[3/2]" ref={r} id="m" data-x="1" title="pic" {...p}><img src={P} alt="Town" /></GlassMagnifier><button className="mt-20">after</button></div>
}
export function Mags() {
  const c = useRef<HTMLCanvasElement>(null), v = useRef<HTMLVideoElement>(null)
  useEffect(() => { const x = c.current!.getContext('2d')!; let n = 0, id = 0; const f = () => { n++; x.fillStyle = `hsl(${n * 5} 80% 50%)`; x.fillRect(0, 0, 300, 200); id = requestAnimationFrame(f) }; f(); v.current!.srcObject = c.current!.captureStream(); v.current!.play(); return () => cancelAnimationFrame(id) }, [])
  return <div className="grid gap-6 p-4 text-black dark:text-white"><canvas ref={c} width={300} height={200} hidden />
    <GlassMagnifier className="h-60 rounded-none" zoom={8} size="lg" rest={{ x: 30, y: 40 }} detail={F}><img src={P} alt="Town" /></GlassMagnifier>
    <GlassMagnifier size="sm" zoom={1} rest={{ x: 0, y: 100 }}><p className="p-6 text-xs">Small print that has to stay small. Small print that has to stay small. Small print that has to stay small.</p></GlassMagnifier>
    <GlassMagnifier id="live" className="aspect-video" live rest={{ x: 50, y: 50 }}><video ref={v} muted playsInline /></GlassMagnifier></div>
}
