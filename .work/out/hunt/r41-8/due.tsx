import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const act = (f: () => void) => { (window as any).act = f }
const Parts = () => <div className="grid grid-cols-10 gap-2">{Array.from({ length: 100 }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-2 text-xs">Card {i}</GlassCard>)}</div>
const Pin = () => <div className="fixed bottom-4 left-4 z-10"><GlassCard className="w-64 p-4">Pinned</GlassCard></div>
const every = (ms: number, times: number, f: () => void) => { let i = 0; const t = setInterval(() => { f(); if (++i >= times) clearInterval(t) }, ms) }
// a line that is added every 100 ms, over a hundred parts and a pinned one
export function Lines() { const [n, set] = useState(1); useEffect(() => act(() => every(100, 30, () => set((x) => x + 1))), []); return <div className="p-4"><Parts />{Array.from({ length: n }, (_, i) => <p key={i} className="text-xs">line {i}</p>)}<Pin /></div> }
// a figure at the top whose element is another every 300 ms
export function Tick() { const [n, set] = useState(1); useEffect(() => act(() => every(300, 10, () => set((x) => x + 1))), []); return <div className="p-4"><p><b key={n}>{n}</b></p><Parts /><Pin /></div> }
// a dialog of the page's own over all of it comes and goes with a fade
export function Over() { const [on, set] = useState(false); useEffect(() => act(() => { set(true); setTimeout(() => set(false), 1500) }), []); return <div className="p-4"><style>{'@keyframes o{from{opacity:0}}'}</style><Parts /><Pin />{on && <div className="fixed inset-0 z-50 bg-black/40" style={{ animation: 'o .3s both' }}><div className="m-20 bg-white p-10">Sure?</div></div>}</div> }
