import { useEffect } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
const C = ['#c8402f', '#e8b020', '#205030', '#111', '#7a4fc0', '#2f6f8f']
const look = () => window.dispatchEvent(new Event('resize'))
/** The glass looks, and the box under it scrolls (once, or on every frame for `ms`) before that picture is 120 ms old. */
const useAct = () => useEffect(() => { Object.assign(window, { act: (at: number) => { look(); setTimeout(() => { document.getElementById('b')!.scrollTop = 158 }, at) },
  drag: (ms: number) => { const b = document.getElementById('b')!, t0 = performance.now(), go = () => { const t = Math.min(ms, performance.now() - t0); b.scrollTop = t; if (t < ms) requestAnimationFrame(go) }; go() } }) }, [])
const Box = ({ children }: any) => { useAct(); return <div className="relative h-screen"><div id="b" className="h-full overflow-auto p-4">{Array.from({ length: 14 }, (_, i) => <article key={i} className="mb-3 h-24 rounded-2xl p-4 text-white" style={{ background: C[i % 6] }}>Letter {i}</article>)}</div><div className="absolute bottom-4 left-4 z-10">{children}</div></div> }
export const Card = () => <Box><GlassCard className="flex w-72 items-center gap-3 p-3"><span>3 chosen</span><GlassButton>Archive</GlassButton></GlassCard></Box>
export const List = () => <Box><GlassSelect aria-label="Sort" defaultValue="a" options={[{ value: 'a', label: 'Newest first' }, { value: 'b', label: 'Oldest first' }]} /></Box>
