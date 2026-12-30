import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const act = (f: () => void) => { (window as any).act = f }
const every = (ms: number, times: number, f: (i: number) => void) => { let i = 0; const t = setInterval(() => { f(i++); if (i >= times) clearInterval(t) }, ms) }
const Parts = ({ n = 100 }) => <div className="grid grid-cols-10 gap-2">{Array.from({ length: n }, (_, i) => i % 2 ? <GlassButton key={i}>Go {i}</GlassButton> : <GlassCard key={i} className="p-2 text-xs">Card {i}</GlassCard>)}</div>
// a hero card that floats for ever, and nothing else on the page changes
export function Float() { useEffect(() => act(() => {}), []); return <div className="p-10"><style>{'@keyframes fl{0%,100%{transform:none}50%{transform:translateY(-14px)}}'}</style><div style={{ animation: 'fl 4s ease-in-out infinite' }}><GlassCard className="w-64 p-4">Floats</GlassCard><GlassButton>Go</GlassButton></div></div> }
// the same beside a clock that ticks
export function FloatClock() { const [t, set] = useState(0); useEffect(() => act(() => every(300, 10, set)), []); return <div className="p-10"><p>{t}{t % 2 ? <b>!</b> : null}</p><Float /></div> }
// a row of quotes in glass that goes by for ever
export function Quotes() { useEffect(() => act(() => {}), []); return <div className="w-[600px] overflow-hidden p-4"><style>{'@keyframes mq{to{transform:translateX(-50%)}}'}</style><div className="flex w-max gap-4" style={{ animation: 'mq 20s linear infinite' }}>{Array.from({ length: 16 }, (_, i) => <GlassCard key={i} className="w-60 shrink-0 p-4">Quote {i}</GlassCard>)}</div></div> }
export function Log() { const [n, set] = useState(1); useEffect(() => act(() => every(100, 30, () => set((x) => x + 1))), []); return <div className="p-4"><Parts /><div className="mt-4 text-xs">{Array.from({ length: n }, (_, i) => <p key={i}>line {i}</p>)}</div></div> }
// words that stream in under a glass bar that stays at the bottom
export function Chat() { const [n, set] = useState(1); useEffect(() => act(() => every(100, 30, () => set((x) => x + 1))), []); useEffect(() => { const b = document.getElementById('box')!; b.scrollTop = b.scrollHeight }, [n]); return <div className="relative h-[500px] w-[500px]"><div id="box" className="h-full overflow-auto pb-20">{Array.from({ length: n }, (_, i) => <p key={i} className="py-2">line {i}</p>)}</div><div className="absolute inset-x-4 bottom-4"><GlassInput aria-label="Say" /></div></div> }
export function Type() { const [t, set] = useState(''); useEffect(() => act(() => every(60, 40, (i) => set('a'.repeat(i)))), []); return <div className="p-4"><GlassInput aria-label="Name" value={t} onChange={() => {}} /><p>{t}</p><Parts /></div> }
export function Feed() { useEffect(() => act(() => { let y = 0; const f = () => { document.getElementById('box')!.scrollTop = y += 20; if (y < 3000) requestAnimationFrame(f) }; f() }), []); return <div id="box" className="h-[600px] overflow-auto">{Array.from({ length: 200 }, (_, i) => <div key={i} className="flex items-center gap-4 border-b p-3"><span>Row {i}</span><GlassButton>Open</GlassButton></div>)}</div> }
export function More() { const [n, set] = useState(20); useEffect(() => act(() => every(600, 5, () => set((x) => x + 20))), []); return <div><div className="sticky top-0 z-10 p-2"><GlassInput aria-label="Find" /></div>{Array.from({ length: n }, (_, i) => <div key={i} className="flex gap-4 p-3"><span>Row {i}</span><GlassButton>Open</GlassButton></div>)}</div> }
