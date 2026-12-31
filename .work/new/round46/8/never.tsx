import { useEffect, useRef, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
const C = ['#2f6f8f', '#e8b020', '#c8402f', '#205030', '#7a4fc0', '#111111']
const act = (f: () => void) => { (window as any).act = f }
const stopped = () => (window as any).STOP
const Rows = ({ from = 0 }) => <>{Array.from({ length: 14 }, (_, i) => <article key={i} className="mb-3 h-24 rounded-2xl p-4 text-white" style={{ background: C[(i + from) % 6] }}>Order {i}</article>)}</>
const every = (ms: number, f: (n: number) => void) => { let n = 0; if (!ms) { let r = 0; const go = () => { if (stopped()) return; f(n++); r = requestAnimationFrame(go) }; r = requestAnimationFrame(go); return () => cancelAnimationFrame(r) } const t = setInterval(() => stopped() || f(n++), ms); return () => clearInterval(t) }
/** a chaser of lights: the lit one has the class */
const Lights = ({ ms = 50 }) => { const [n, set] = useState(0); useEffect(() => every(ms, set), []); return <div className="flex h-4 gap-1">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className={`size-3 rounded-full ${n % 6 === i ? 'bg-red-500' : 'bg-black/20'}`} />)}</div> }
/** a level meter whose bars say their state */
const Meter = ({ ms = 50 }) => { const [n, set] = useState(0); useEffect(() => every(ms, set), []); return <div className="flex h-4 gap-1">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} data-state={n % 7 > i ? 'on' : 'off'} className="size-3 bg-black/20 data-[state=on]:bg-red-500" />)}</div> }
/** an answer that streams: a span for each word */
const Stream = ({ ms = 40 }) => { const [n, set] = useState(0); useEffect(() => every(ms, set), []); return <div className="h-24 overflow-hidden rounded-xl bg-white p-2 text-black"><p>{Array.from({ length: n % 400 }, (_, i) => <span key={i}>word{i} </span>)}</p></div> }
/** the same as text */
const Words = ({ ms = 40 }) => { const [n, set] = useState(0); useEffect(() => every(ms, set), []); return <div className="h-24 overflow-hidden rounded-xl bg-white p-2 text-black"><p>{'harbour '.repeat(n % 300)}</p></div> }
/** a log that scrolls by itself, its rows drawn only where they are seen */
const Auto = () => { const r = useRef<HTMLDivElement>(null); const [top, set] = useState(0); useEffect(() => every(0, () => { r.current!.scrollTop += 2 }), []); const a = Math.floor(top / 20); return <div ref={r} onScroll={(e) => set(e.currentTarget.scrollTop)} className="h-24 overflow-y-auto bg-white text-black"><div className="relative" style={{ height: 40000 }}>{Array.from({ length: 6 }, (_, i) => <p key={a + i} className="absolute h-5" style={{ top: (a + i) * 20 }}>Line {a + i}</p>)}</div></div> }
/** a box beside that breathes */
const Breath = () => { const r = useRef<HTMLDivElement>(null); useEffect(() => every(0, (n) => { r.current!.style.height = 20 + 10 * Math.sin(n / 9) + 'px' }), []); return <div className="h-9"><div ref={r} className="bg-sky-600" /></div> }
const Wave = () => { const r = useRef<HTMLCanvasElement>(null); useEffect(() => every(0, (n) => { const x = r.current!.getContext('2d')!; x.clearRect(0, 0, 300, 40); x.fillStyle = 'teal'; x.fillRect(n % 280, 0, 20, 40) }), []); return <canvas ref={r} width={300} height={40} /> }
const Two = () => <><Lights /><Stream /></>
const Busy: any = { Quiet: () => null, Lights, LightsRaf: () => <Lights ms={0} />, Meter, Stream, Words, Auto, Breath, Wave, Two }
const Pin = () => <div className="fixed inset-x-4 bottom-4 z-10"><GlassCard className="p-6">Pinned</GlassCard></div>
const Bar = () => <GlassNavbar className="fixed inset-x-4 top-4 z-10"><span>Harbour</span></GlassNavbar>
const Page = ({ b, children }: any) => { const B = Busy[b]; return <div className="p-4 pt-24"><Bar /><B />{children}<Pin /></div> }
const useOn = () => { const [t, set] = useState(false); useEffect(() => act(() => set(true)), []); return t }
const Colour = ({ b }: any) => { const t = useOn(); return <Page b={b}><section className={`mt-2 h-[900px] rounded-2xl ${t ? 'bg-amber-400' : 'bg-sky-800'}`}>Plan</section></Page> }
const Route = ({ b }: any) => { const t = useOn(); return <Page b={b}>{t ? <main key="b"><Rows from={2} /></main> : <main key="a"><Rows /></main>}</Page> }
const Gone = ({ b }: any) => { const t = useOn(); return <Page b={b}><ul>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((i) => !t || i % 3).map((i) => <li key={i} className="mb-3 h-24 rounded-2xl" style={{ background: C[i % 6] }}>{i}</li>)}</ul></Page> }
const svg = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="900"><rect width="400" height="900" fill="${c}"/></svg>`)}`
const Photo = ({ b }: any) => { const t = useOn(); return <Page b={b}><img className="mt-2 h-[900px] w-full object-cover" src={svg(t ? 'orange' : 'navy')} /></Page> }
const Late = ({ b }: any) => { const t = useOn(); return <Page b={b}><div><img className="w-full" src={t ? svg('orange') : undefined} alt="" /><Rows /></div></Page> }
const Swap = ({ b }: any) => { const t = useOn(); return <Page b={b}><div className={t ? 'hidden' : ''}><Rows /></div><div className={t ? '' : 'hidden'}><Rows from={2} /></div></Page> }
const Open = ({ b }: any) => { const t = useOn(); return <Page b={b}><section>{t && <div className="h-40 bg-red-600">Answer</div>}</section><Rows /></Page> }
export const Colour_Quiet = () => <Colour b="Quiet" />
export const Colour_Lights = () => <Colour b="Lights" />
export const Colour_LightsRaf = () => <Colour b="LightsRaf" />
export const Colour_Meter = () => <Colour b="Meter" />
export const Colour_Stream = () => <Colour b="Stream" />
export const Colour_Words = () => <Colour b="Words" />
export const Colour_Auto = () => <Colour b="Auto" />
export const Colour_Breath = () => <Colour b="Breath" />
export const Colour_Wave = () => <Colour b="Wave" />
export const Colour_Two = () => <Colour b="Two" />
export const Route_Quiet = () => <Route b="Quiet" />
export const Route_Lights = () => <Route b="Lights" />
export const Route_LightsRaf = () => <Route b="LightsRaf" />
export const Route_Meter = () => <Route b="Meter" />
export const Route_Stream = () => <Route b="Stream" />
export const Route_Words = () => <Route b="Words" />
export const Route_Auto = () => <Route b="Auto" />
export const Route_Breath = () => <Route b="Breath" />
export const Route_Wave = () => <Route b="Wave" />
export const Route_Two = () => <Route b="Two" />
export const Gone_Quiet = () => <Gone b="Quiet" />
export const Gone_Lights = () => <Gone b="Lights" />
export const Gone_LightsRaf = () => <Gone b="LightsRaf" />
export const Gone_Meter = () => <Gone b="Meter" />
export const Gone_Stream = () => <Gone b="Stream" />
export const Gone_Words = () => <Gone b="Words" />
export const Gone_Auto = () => <Gone b="Auto" />
export const Gone_Breath = () => <Gone b="Breath" />
export const Gone_Wave = () => <Gone b="Wave" />
export const Gone_Two = () => <Gone b="Two" />
export const Photo_Quiet = () => <Photo b="Quiet" />
export const Photo_Lights = () => <Photo b="Lights" />
export const Photo_LightsRaf = () => <Photo b="LightsRaf" />
export const Photo_Meter = () => <Photo b="Meter" />
export const Photo_Stream = () => <Photo b="Stream" />
export const Photo_Words = () => <Photo b="Words" />
export const Photo_Auto = () => <Photo b="Auto" />
export const Photo_Breath = () => <Photo b="Breath" />
export const Photo_Wave = () => <Photo b="Wave" />
export const Photo_Two = () => <Photo b="Two" />
export const Late_Quiet = () => <Late b="Quiet" />
export const Late_Lights = () => <Late b="Lights" />
export const Late_LightsRaf = () => <Late b="LightsRaf" />
export const Late_Meter = () => <Late b="Meter" />
export const Late_Stream = () => <Late b="Stream" />
export const Late_Words = () => <Late b="Words" />
export const Late_Auto = () => <Late b="Auto" />
export const Late_Breath = () => <Late b="Breath" />
export const Late_Wave = () => <Late b="Wave" />
export const Late_Two = () => <Late b="Two" />
export const Swap_Quiet = () => <Swap b="Quiet" />
export const Swap_Lights = () => <Swap b="Lights" />
export const Swap_LightsRaf = () => <Swap b="LightsRaf" />
export const Swap_Meter = () => <Swap b="Meter" />
export const Swap_Stream = () => <Swap b="Stream" />
export const Swap_Words = () => <Swap b="Words" />
export const Swap_Auto = () => <Swap b="Auto" />
export const Swap_Breath = () => <Swap b="Breath" />
export const Swap_Wave = () => <Swap b="Wave" />
export const Swap_Two = () => <Swap b="Two" />
export const Open_Quiet = () => <Open b="Quiet" />
export const Open_Lights = () => <Open b="Lights" />
export const Open_LightsRaf = () => <Open b="LightsRaf" />
export const Open_Meter = () => <Open b="Meter" />
export const Open_Stream = () => <Open b="Stream" />
export const Open_Words = () => <Open b="Words" />
export const Open_Auto = () => <Open b="Auto" />
export const Open_Breath = () => <Open b="Breath" />
export const Open_Wave = () => <Open b="Wave" />
export const Open_Two = () => <Open b="Two" />
