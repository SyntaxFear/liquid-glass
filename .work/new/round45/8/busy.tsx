import { useEffect, useRef, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
const C = ['#2f6f8f', '#e8b020', '#c8402f', '#205030', '#7a4fc0', '#111111']
const act = (f: () => void) => { (window as any).act = f }
const Rows = ({ n = 14, from = 0 }) => <>{Array.from({ length: n }, (_, i) => <article key={i} className="mb-3 h-24 rounded-2xl p-4 text-white" style={{ background: C[(i + from) % 6] }}>Letter {i} from the harbour office</article>)}</>
/** a line of news that a script moves on every frame, as every marquee library does */
const Ticker = () => { const r = useRef<HTMLDivElement>(null); useEffect(() => { let f = 0; const go = (t: number) => { if ((window as any).STOP) return; r.current!.style.transform = `translateX(${-((t / 20) % 400)}px)`; f = requestAnimationFrame(go) }; f = requestAnimationFrame(go); return () => cancelAnimationFrame(f) }, []); return <div className="overflow-hidden whitespace-nowrap"><div ref={r}>Ferry at nine · Ferry at ten · Ferry at eleven · Ferry at noon</div></div> }
/** the bar of a track that plays: ten times a second */
const Player = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => (window as any).STOP || set((n) => (n + 1) % 100), 60); return () => clearInterval(t) }, []); return <div className="h-2 bg-black/20"><div className="h-2 bg-sky-600" style={{ width: n + '%' }} /></div> }
/** a counter that writes a word on every frame */
const Clock = () => { const r = useRef<HTMLSpanElement>(null); useEffect(() => { const node = r.current!.firstChild as Text; let f = 0; const go = (t: number) => { if ((window as any).STOP) return; node.data = (t / 1000).toFixed(3); f = requestAnimationFrame(go) }; f = requestAnimationFrame(go); return () => cancelAnimationFrame(f) }, []); return <p className="h-6 w-24 overflow-hidden tabular-nums"><span ref={r}>0.000</span></p> }
const Pin = () => <div className="fixed inset-x-4 bottom-4 z-10"><GlassCard className="p-6">Pinned</GlassCard></div>
const Tabs = ({ busy }: any) => { const [t, set] = useState(0); useEffect(() => act(() => set(1)), []); return <div className="p-4">{busy}<nav className="my-2 flex gap-4"><button onClick={() => set(0)}>Inbox</button><button onClick={() => set(1)}>Sent</button></nav><div className={t ? 'hidden' : ''}><Rows /></div><div className={t ? '' : 'hidden'}><Rows from={2} /></div><Pin /></div> }
const Filter = ({ busy }: any) => { const [t, set] = useState(false); useEffect(() => act(() => set(true)), []); return <div className="p-4">{busy}{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => <article key={i} className={`mb-3 h-24 rounded-2xl p-4 ${t && i % 3 === 0 ? 'hidden' : ''}`} style={{ background: C[i % 6] }}>{i}</article>)}<Pin /></div> }
const Dark = ({ busy }: any) => { const [t, set] = useState(false); useEffect(() => act(() => set(true)), []); return <div className="p-4">{busy}<section className={`h-[900px] rounded-2xl ${t ? 'bg-amber-400' : 'bg-sky-800'}`}>Plan</section><Pin /></div> }
export const TabsTicker = () => <Tabs busy={<Ticker />} />
export const TabsPlayer = () => <Tabs busy={<Player />} />
export const TabsQuiet = () => <Tabs />
export const FilterTicker = () => <Filter busy={<Ticker />} />
export const ColourTicker = () => <Dark busy={<Ticker />} />
export const ColourQuiet = () => <Dark />
export const FewTicker = () => { const [t, set] = useState(0); useEffect(() => act(() => set(1)), []); return <div className="p-4"><Ticker /><div className="relative h-96"><section className={`absolute inset-0 bg-sky-800 ${t ? 'hidden' : ''}`}>Inbox</section><section className={`absolute inset-0 bg-amber-400 ${t ? '' : 'hidden'}`}>Sent</section></div><div className="h-96" /><div className="fixed inset-x-4 top-60 z-10"><GlassCard className="p-6">Pinned</GlassCard></div></div> }
export const NavTicker = () => { const [t, set] = useState(0); useEffect(() => act(() => { window.scrollTo(0, 0); set(1) }), []); return <><GlassNavbar className="fixed inset-x-4 top-4 z-10"><span>Harbour</span></GlassNavbar><div className={t ? 'hidden' : ''}><Rows /></div><div className={t ? '' : 'hidden'}><Rows from={2} /></div><Ticker /></> }
export const ColourClock = () => <Dark busy={<Clock />} />
export const FilterClock = () => <Filter busy={<Clock />} />
/** a bar that grows by a script on every frame, and one that puts sparks into the page and takes them out */
const Bar = () => { const r = useRef<HTMLDivElement>(null); useEffect(() => { let f = 0; const go = (t: number) => { if ((window as any).STOP) return; r.current!.style.width = (t / 30) % 100 + '%'; f = requestAnimationFrame(go) }; f = requestAnimationFrame(go); return () => cancelAnimationFrame(f) }, []); return <div className="h-2 bg-black/20"><div ref={r} className="h-2 bg-sky-600" /></div> }
const Sparks = () => { const r = useRef<HTMLDivElement>(null); useEffect(() => { let f = 0; const go = () => { const box = r.current!; if ((window as any).STOP) return box.replaceChildren(); const el = document.createElement('i'); el.className = 'absolute size-1 bg-red-500'; el.style.left = Math.random() * 90 + '%'; box.append(el); if (box.childElementCount > 9) box.firstElementChild!.remove(); f = requestAnimationFrame(go) }; f = requestAnimationFrame(go); return () => cancelAnimationFrame(f) }, []); return <div ref={r} className="relative h-6 overflow-hidden" /> }
export const ColourBar = () => <Dark busy={<Bar />} />
export const ColourSparks = () => <Dark busy={<Sparks />} />
export const FilterSparks = () => <Filter busy={<Sparks />} />
