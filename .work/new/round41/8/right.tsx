import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
const svg = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><path fill="${a}" d="M0 0h900v600H0z"/><path fill="${b}" d="M450 0h450v600H450zM0 0h200v300H0z"/></svg>`)}`
const A = svg('#2f6f8f', '#c8402f'), B = svg('#e8b020', '#205030')
const act = (f: () => void) => { (window as any).act = f }
const useAct = () => { const [on, set] = useState(false); useEffect(() => act(() => set(true)), []); return on }
const bands = 'linear-gradient(#2f6f8f 0 15%,#e8b020 15% 30%,#c8402f 30% 45%,#205030 45% 60%,#e8e8f0 60% 75%,#111 75%)'
const Pane = () => <GlassCard className="w-64 p-4"><p>By the water</p><GlassButton>Book a room</GlassButton></GlassCard>
const More = ({ on }: { on: boolean }) => on ? <p className="mt-4 h-64 text-white">More about the room</p> : null
// a photo behind a section that grows under the card ("Read more")
export function GrowPhoto() { const on = useAct(); return <section className="relative w-[460px] overflow-hidden p-6"><img src={A} alt="" className="absolute inset-0 size-full object-cover" /><div className="relative"><Pane /><p className="mt-4 h-32 text-white">Text</p><More on={on} /></div></section> }
// a gradient of its own behind the same
export function GrowBeside() { const on = useAct(); return <section className="relative w-[460px] overflow-hidden p-6"><div className="absolute inset-0" style={{ background: bands }} /><div className="relative"><Pane /><p className="mt-4 h-32 text-white">Text</p><More on={on} /></div></section> }
export function GrowOwn() { const on = useAct(); return <section className="relative w-[460px] overflow-hidden p-6" style={{ background: bands }}><Pane /><p className="mt-4 h-32 text-white">Text</p><More on={on} /></section> }
// the router: the header stays, the page under it is another
const Page = ({ c, h }: { c: string; h: string }) => <main style={{ background: c }} className="h-[900px] w-[500px] pt-28 text-white"><h1 className="px-6 text-4xl">{h}</h1></main>
const Bar = () => <div className="fixed left-4 top-4 z-10 w-[460px]"><GlassNavbar brand="Bay" items={[{ label: 'Rooms', href: '#' }] as any} /></div>
export function Router() { const on = useAct(); return <div><Bar />{on ? <Page key="b" c="#c8402f" h="Rooms" /> : <Page key="a" c="#205030" h="Home" />}</div> }
export function RouterCard() { const on = useAct(); return <div><div className="fixed left-4 top-4 z-10"><Pane /></div>{on ? <Page key="b" c="#c8402f" h="Rooms" /> : <Page key="a" c="#205030" h="Home" />}</div> }
export function RouterPhoto() { const on = useAct(); return <div><div className="fixed left-4 top-4 z-10"><Pane /></div>{on ? <main key="b"><img src={B} alt="" className="h-[400px] w-[500px]" /></main> : <main key="a"><img src={A} alt="" className="h-[400px] w-[500px]" /></main>}</div> }
export function RouterDeep() { const on = useAct(); return <div><header className="sticky top-0 z-10 p-4"><div><Pane /></div></header><div className="-mt-40"><div>{on ? <Page key="b" c="#c8402f" h="Rooms" /> : <Page key="a" c="#205030" h="Home" />}</div></div></div> }
// a sidebar folds beside glass
export function Side() { const on = useAct(); return <div className="flex h-[400px] w-[500px]" style={{ background: 'linear-gradient(90deg,#2f6f8f 0 90px,#e8b020 90px 180px,#c8402f 180px 270px,#205030 270px 400px,#111 400px)' }}><aside className="shrink-0 overflow-hidden transition-[width] duration-300" style={{ width: on ? 40 : 200 }}><p className="w-40 text-white">Rooms</p></aside><div className="p-4"><Pane /></div></div> }
// words behind clear glass that become others
export function Words() { const on = useAct(); return <div className="relative h-[200px] w-[460px]"><p className="text-6xl font-bold">{on ? 'Good night all' : 'Hello to you'}</p><div className="absolute left-4 top-3"><GlassButton surface="liquid">Go</GlassButton></div></div> }
// filter: rows leave, a list in its own scroller
export function Filter() { const on = useAct(); const l = Array.from({ length: 9 }, (_, i) => i).filter((i) => !on || i % 3 === 2); return <div className="h-[560px] w-[460px] overflow-auto"><div className="space-y-3 p-4" style={{ background: bands }}>{l.map((i) => <GlassCard key={i} className="w-60 p-4">Room {i}</GlassCard>)}</div></div> }
export function LoadMore() { const on = useAct(); return <div className="h-[560px] w-[460px] overflow-auto"><div className="space-y-3 p-4" style={{ background: bands }}>{Array.from({ length: on ? 16 : 6 }, (_, i) => <GlassCard key={i} className="w-60 p-4">Room {i}</GlassCard>)}</div></div> }
// the box that holds the glass changes how its picture lies
export function BgPos() { const on = useAct(); return <div className={`grid h-[300px] w-[450px] place-items-center bg-cover ${on ? 'bg-right' : 'bg-left'}`} style={{ backgroundImage: `url("${A}")`, backgroundSize: '200% 100%' }}><Pane /></div> }
export function BgFade() { const on = useAct(); return <div className={`grid h-[300px] w-[450px] place-items-center transition-[background-position] duration-500 ${on ? 'bg-right' : 'bg-left'}`} style={{ backgroundImage: `url("${A}")`, backgroundSize: '200% 100%' }}><Pane /></div> }
export function Gray() { const on = useAct(); return <div className={`relative grid h-[300px] w-[450px] place-items-center`}><img src={A} alt="" className={`absolute inset-0 size-full object-cover transition duration-500 ${on ? 'grayscale' : ''}`} /><div className="relative"><Pane /></div></div> }
// slides of plain colour that go by under a card kept above
export function Colours() { const on = useAct(); return <div className="relative h-[300px] w-[450px] overflow-hidden"><div className="absolute inset-0 flex transition-transform duration-500" style={{ transform: on ? 'translateX(-100%)' : 'none' }}>{['#2f6f8f', '#c8402f'].map((c) => <div key={c} className="size-full shrink-0" style={{ background: c }}><h2 className="p-6 text-4xl text-white">Slide {c}</h2></div>)}</div><div className="absolute inset-0 grid place-items-center"><Pane /></div></div> }
// own scroller, slides scrolled by a script (scroll-snap) beneath
export function Snap() { const r = useRef<HTMLDivElement>(null); useEffect(() => act(() => r.current!.scrollTo({ left: 450, behavior: 'smooth' })), []); return <div className="relative h-[300px] w-[450px]"><div ref={r} className="absolute inset-0 flex overflow-x-auto">{['#2f6f8f', '#c8402f'].map((c) => <div key={c} className="size-full shrink-0" style={{ background: c }} />)}</div><div className="pointer-events-none absolute inset-0 grid place-items-center"><Pane /></div></div> }
