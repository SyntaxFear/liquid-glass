import { useEffect, useState, type ComponentType } from 'react'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const demos = import.meta.glob<{ default: ComponentType }>('../../src/docs/demos/*-basic.tsx')
// the docs' first demo of each component with a pane pinned over the page
export function Kit() { const [D, set] = useState<{ C: ComponentType; k: number } | null>(null); useEffect(() => { let k = 0; Object.assign(window, { all: Object.keys(demos), show: async (f: string) => { set(null); const m = await demos[f](); set({ C: m.default, k: ++k }) } }) }, [])
  return <div className="p-4"><div className="flex min-h-[500px] flex-col items-center justify-center">{D && <D.C key={D.k} />}</div><div className="fixed bottom-4 left-4 z-10"><GlassCard className="w-56 p-4">Pinned</GlassCard></div></div> }
