import { useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export const S = () => { const [n, set] = useState(0); (window as any).add = () => set((x) => x + 1)
  return <div className="relative min-h-[900px] p-6"><div className="absolute top-10 left-10 h-40 w-56 rounded-full bg-orange-400" /><div className="absolute top-52 left-48 h-56 w-40 bg-sky-500" />
    {n > 0 && <p className="relative mb-6 h-24 rounded-xl bg-white/60">Saved</p>}
    <GlassPanel className="relative w-72 p-4 h-40">Panel</GlassPanel><GlassCard className="mt-4 w-72 p-4 h-40">Card</GlassCard><GlassButton>Go</GlassButton></div> }
