import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
const C = ['#c8402f', '#e8b020', '#205030', '#111', '#7a4fc0', '#2f6f8f']
/** The glass looks, the page changes in a way nothing hears of, and the glass is told to look again: all within the age a picture may have. */
const look = () => window.dispatchEvent(new Event('resize'))
const useAct = () => { const [on, set] = useState(false); useEffect(() => { (window as any).act = () => { look(); setTimeout(() => set(true), 30); setTimeout(look, (window as any).AT ?? 60) } }, []); return on }
const Rows = ({ on }: { on: boolean }) => <main className="p-8">{Array.from({ length: 9 }, (_, i) => <article key={i} className="mb-3 h-24 rounded-2xl p-4 text-white" style={{ background: C[(i + (on ? 2 : 0)) % 6] }}>Letter {i}</article>)}</main>
export function Card() { const s = useAct(); return <div><Rows on={s} /><div className="fixed bottom-4 left-4 z-10"><GlassCard className="flex items-center gap-3 p-3"><span>3 chosen</span><GlassButton>Archive</GlassButton></GlassCard></div></div> }
export function Alone() { const s = useAct(); return <div><Rows on={s} /><div className="fixed bottom-4 left-4 z-10"><GlassButton>Archive</GlassButton></div></div> }
export function List() { const s = useAct(); return <div><Rows on={s} /><div className="fixed bottom-4 left-4 z-10"><GlassSelect aria-label="Sort" defaultValue="a" options={[{ value: 'a', label: 'Newest first' }, { value: 'b', label: 'Oldest first' }]} /></div></div> }
