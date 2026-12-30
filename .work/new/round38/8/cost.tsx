import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
// A dashboard: twelve cards of glass with a button in each; at the top a number that goes on.
function Board({ n, format, locale }: any) {
  return <div className="p-6"><div id="num" className="mb-8 text-3xl"><GlassNumberTicker value={n} locale={locale} format={format} /></div>
    <div className="grid grid-cols-4 gap-6">{Array.from({ length: 12 }, (_, i) => <GlassCard key={i} className="p-4"><p>Card {i}</p><GlassButton>Go</GlassButton></GlassCard>)}</div></div>
}
export function Ticks() { const [n, set] = useState(1234); useEffect(() => { (window as any).tick = () => set((x) => x + 7) }, []); return <Board n={n} /> }
export function Arabic() { const [n, set] = useState(1234); useEffect(() => { (window as any).tick = () => set((x) => x + 7) }, []); return <Board n={n} locale="ar-AE" /> }
export function Slide() { return <div className="p-6"><div className="mb-8 w-80"><Vol /></div><div className="grid grid-cols-4 gap-6">{Array.from({ length: 12 }, (_, i) => <GlassCard key={i} className="p-4"><p>Card {i}</p><GlassButton>Go</GlassButton></GlassCard>)}</div></div> }
function Vol() { const [v, set] = useState(20); return <RangeSlider label="Volume" value={v} onChange={set} /> }
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
export function Watch() { return <div className="p-6"><div className="mb-8"><GlassStopwatch /></div><div className="grid grid-cols-4 gap-6">{Array.from({ length: 12 }, (_, i) => <GlassCard key={i} className="p-4"><p>Card {i}</p><GlassButton>Go</GlassButton></GlassCard>)}</div></div> }
export function Count() { const [n, set] = useState(-1234); useEffect(() => { (window as any).tick = () => set((x) => x - 7) }, []); return <div dir="rtl"><Board n={n} format={{ style: 'currency', currency: 'AED' }} locale="ar-MA" /></div> }
