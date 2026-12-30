import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
const svg = (a: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="60"><path fill="${a}" d="M0 0h90v60H0z"/></svg>`)}`
const Parts = ({ n = 16, c = '' }) => <div className="grid grid-cols-8 gap-3">{Array.from({ length: n }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className={`p-3 ${c}`}>Card {i}</GlassCard>)}</div>
const act = (f: () => void) => { (window as any).act = f }
const every = (ms: number, times: number, f: (i: number) => void) => { let i = 0; const t = setInterval(() => { f(i++); if (i >= times) clearInterval(t) }, ms) }
export function Log() { const [n, set] = useState(1); useEffect(() => act(() => every(100, 30, () => set((x) => x + 1))), []); return <div className="p-4"><Parts /><div className="mt-4 text-xs">{Array.from({ length: n }, (_, i) => <p key={i}>line {i}</p>)}</div></div> }
export function LogGradient() { return <div style={{ background: 'linear-gradient(#cde,#fda)' }}><Log /></div> }
export function Shimmer() { useEffect(() => act(() => {}), []); return <div className="p-4"><GlassSpinner /><GlassSkeleton className="h-8 w-60" /><Parts /></div> }
export function Hover() { useEffect(() => act(() => {}), []); return <div className="p-4"><div id="hov" className="transition-transform duration-200 hover:scale-[1.02]"><Parts n={4} /></div><Parts n={12} /></div> }
export function Images() { const [n, set] = useState(0); useEffect(() => act(() => set(100)), []); return <div className="p-4"><Parts /><div className="mt-4 grid grid-cols-10 gap-1">{Array.from({ length: n }, (_, i) => <img key={i} loading="lazy" src={svg('#' + (100 + i) )} alt="" className="h-10 w-16" />)}</div></div> }
export function Thumbs() { const [n, set] = useState(0); useEffect(() => act(() => set(30)), []); return <div className="relative p-4"><div className="absolute inset-0 grid grid-cols-6">{Array.from({ length: n }, (_, i) => <img key={i} src={svg('#' + (100 + i) )} alt="" className="size-full" />)}</div><div className="relative"><Parts /></div></div> }
export function Styles() { useEffect(() => act(() => every(30, 60, (i) => document.getElementById('st')!.style.setProperty('--p', String(i)))), []); return <div id="st" className="p-4"><Parts /></div> }
export function Ticking() { const [t, set] = useState(0); useEffect(() => act(() => every(500, 6, (i) => set(i))), []); return <div className="p-4"><p className="tabular-nums">10:00:0{t}</p><Parts /></div> }
export function Reel() { useEffect(() => act(() => { let x = 0; const el = document.getElementById('reel')!; const f = () => { el.style.transform = `translateX(${-(x++ % 200)}px)`; if (x < 180) requestAnimationFrame(f) }; f() }), []); return <div className="p-4"><div className="mb-4 w-80 overflow-hidden"><div id="reel" className="whitespace-nowrap">A row of names that goes by and by and by and by and by</div></div><Parts /></div> }
