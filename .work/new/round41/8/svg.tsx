import { useEffect, useState } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const act = (f: () => void) => { (window as any).act = f }
export function Chart() { const [on, set] = useState(false); useEffect(() => act(() => set(true)), []); return <div className="relative h-72 w-[460px]"><svg className="absolute inset-0 size-full"><path fill="#c8402f" d={on ? 'M0 0h460v300H0z' : 'M0 280h460v20H0z'} /></svg><GlassCard id="card" className="absolute! left-6 top-10 w-56 p-4">Sales</GlassCard></div> }
