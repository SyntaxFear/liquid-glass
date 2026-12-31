import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
const act = (f: () => void) => { (window as any).act = f }
const Parts = () => <div className="grid grid-cols-10 gap-2">{Array.from({ length: 60 }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-2 text-xs">Card {i}</GlassCard>)}</div>
const Pins = () => <>{['left-4', 'left-[280px]', 'left-[540px]'].map((c) => <div key={c} className={`fixed bottom-4 z-10 ${c}`}><GlassCard className="w-56 p-4">Pinned</GlassCard></div>)}</>
const C = ['#2f6f8f', '#e8b020', '#c8402f']
const Page = ({ children }: any) => <div className="p-4">{children}<Parts /><div>{Array.from({ length: 6 }, (_, i) => <p key={i} className="mt-2 h-20" style={{ background: C[i % 3] }}>Row {i}</p>)}</div><Pins /></div>
// a bar a script writes on every frame, for ever
export function Frame() { const r = useRef<HTMLDivElement>(null); useEffect(() => act(() => { const go = (t: number) => { if (r.current) { r.current.style.width = `${50 + 40 * Math.sin(t / 500)}%`; requestAnimationFrame(go) } }; requestAnimationFrame(go) }), []); return <Page><div className="h-3"><div ref={r} className="h-3 bg-sky-500" /></div></Page> }
// a share that is written twice a second (a player's time)
export function Tick() { const [n, set] = useState(0); useEffect(() => act(() => { let i = 0; const t = setInterval(() => { set(++i); if (i > 7) clearInterval(t) }, 500) }), []); return <Page><div className="h-3"><div className="h-3 bg-sky-500" style={{ width: `${n * 5}%` }} /></div></Page> }
export function Clocks() { useEffect(() => act(() => {}), []); return <Page><div className="flex gap-4"><GlassFlipClock /><GlassAnalogClock /></div></Page> }
export function Watch() { useEffect(() => act(() => (document.querySelector('#w button:last-of-type') as HTMLElement).click()), []); return <Page><div id="w"><GlassStopwatch /></div></Page> }
// a row of a list lit by style as the pointer goes over it
export function Hover() { const [n, set] = useState(-1); useEffect(() => act(() => { let i = 0; const t = setInterval(() => { set(++i); if (i > 30) clearInterval(t) }, 60) }), []); return <Page><ul>{Array.from({ length: 40 }, (_, i) => <li key={i} style={{ background: i === n ? '#cde' : undefined }}>Row {i}</li>)}</ul></Page> }
