import { useEffect, useState } from 'react'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const act = (f: () => void) => { (window as any).act = f }
const every = (ms: number, times: number, f: (i: number) => void) => { let i = 0; const t = setInterval(() => { f(i); if (++i >= times) clearInterval(t) }, ms) }
const Parts = () => <div className="grid grid-cols-10 gap-2">{Array.from({ length: 100 }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-2 text-xs">Card {i}</GlassCard>)}</div>
const Pins = () => <>{['left-4', 'left-[280px]', 'left-[540px]'].map((c) => <div key={c} className={`fixed bottom-4 z-10 ${c}`}><GlassCard className="w-56 p-4">Pinned</GlassCard></div>)}</>
const items = Array.from({ length: 1000 }, (_, i) => ({ id: String(i), name: `Letter ${i}` }))
// a clock that ticks once a second at the top
export function Clock() { const [n, set] = useState(0); useEffect(() => act(() => every(1000, 4, set)), []); return <div className="p-4"><p>10:00:0{n}</p><Parts /><Pins /></div> }
export function Flip() { useEffect(() => act(() => {}), []); return <div className="p-4"><GlassFlipClock /><Parts /><Pins /></div> }
export function Watch() { useEffect(() => act(() => (document.querySelector('#w button:last-of-type') as HTMLElement).click()), []); return <div className="p-4"><div id="w"><GlassStopwatch /></div><Parts /><Pins /></div> }
// a list that is typed into
export function Filter() { const [q, set] = useState(''); useEffect(() => act(() => every(150, 8, (i) => set('letter 1'.slice(0, i + 1)))), []); return <div className="p-4"><Parts /><ul className="mt-2">{items.slice(0, 60).filter((x) => x.name.toLowerCase().includes(q)).map((x) => <li key={x.id}>{x.name}</li>)}</ul><Pins /></div> }
export function Acc() { useEffect(() => act(() => (document.querySelector('#a button') as HTMLElement).click()), []); return <div className="p-4"><div id="a"><GlassAccordion><GlassAccordionList>{['One', 'Two'].map((q) => <GlassAccordionItem key={q} value={q}><GlassAccordionTrigger>{q}</GlassAccordionTrigger><GlassAccordionContent><p>At nine, by the water.</p></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion></div><Parts /><Pins /></div> }
export function List() { useEffect(() => act(() => { const b = [...document.querySelectorAll('#v *')].find((e) => e.scrollHeight > e.clientHeight + 200)!; every(50, 40, (i) => { b.scrollTop = i * 60 }) }), []); return <div className="p-4"><div id="v"><GlassVirtualList aria-label="Letters" className="h-56" items={items} itemKey={(x: any) => x.id} getKey={(x: any) => x.id} renderItem={(x: any) => <p className="p-2">{x.name}</p>}>{((x: any) => <p className="p-2">{x.name}</p>) as any}</GlassVirtualList></div><Parts /><Pins /></div> }
// rows that light up by a class as one goes over them, ten a second
export function Rows() { const [n, set] = useState(0); useEffect(() => act(() => every(100, 30, set)), []); return <div className="p-4"><Parts /><ul>{items.slice(0, 40).map((x, i) => <li key={x.id} className={i === n ? 'bg-sky-200' : ''}>{x.name}</li>)}</ul><Pins /></div> }
// a class that is on and off twice a second for ever
export function Blink() { const [n, set] = useState(0); useEffect(() => act(() => every(500, 8, set)), []); return <div className="p-4"><p>10<span className={n % 2 ? 'opacity-0' : ''}>:</span>00</p><Parts /><Pins /></div> }
// a dashboard: a log in a box of its own that gets a line every 200 ms, sixteen parts of glass below it, nothing pinned
export function LogBox() { const [n, set] = useState(20); useEffect(() => act(() => every(200, 20, () => set((x) => x + 1))), []); return <div className="p-4"><div className="h-40 overflow-auto border">{Array.from({ length: n }, (_, i) => <p key={i} className="text-xs">line {n - i}</p>)}</div><div className="mt-4 grid grid-cols-8 gap-3">{Array.from({ length: 16 }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-3">Card {i}</GlassCard>)}</div></div> }
export function LogList() { const [n, set] = useState(20); useEffect(() => act(() => every(200, 20, () => set((x) => x + 1))), []); return <div className="p-4"><div className="h-40 overflow-auto border"><ul>{Array.from({ length: n }, (_, i) => <li key={i} className="text-xs">line {n - i}</li>)}</ul></div><div className="mt-4 grid grid-cols-8 gap-3">{Array.from({ length: 16 }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-3">Card {i}</GlassCard>)}</div></div> }
