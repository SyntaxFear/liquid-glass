import { useState } from 'react'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
const q = new URLSearchParams(location.search)
export default function S() {
  const [open, set] = useState<Record<string, boolean>>(q.get('shut') ? {} : { a: true, b: true })
  ;(window as any).fold = (o: Record<string, boolean>) => set((w) => ({ ...w, ...o }))
  return (
    <div className={q.get('lay') === 'gap' ? 'flex min-h-screen flex-col gap-4' : ''}>
      <header id="head" className="h-14 bg-amber-300 p-4">A header of the page</header>
      <GlassBanner id="a" open={!!open.a} onOpenChange={(a) => set((w) => ({ ...w, a }))} dismissible>Night trains are back</GlassBanner>
      <GlassBanner id="b" tone="blue" open={!!open.b} onOpenChange={(b) => set((w) => ({ ...w, b }))} dismissible>The second of the two</GlassBanner>
      <main id="after" className="h-[1200px] bg-emerald-200 p-6">The page</main>
      <GlassBanner id="c" side="bottom" open={!!open.c} onOpenChange={(c) => set((w) => ({ ...w, c }))} dismissible>At the foot</GlassBanner>
    </div>
  )
}
