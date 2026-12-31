'use client'
import { useState } from 'react'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
type C = { id: number; h: number }
const h = (i: number) => 60 + ((i * 73) % 150)
export function Wall() {
  const [all, set] = useState<C[]>(() => Array.from({ length: 12 }, (_, i) => ({ id: i, h: h(i) })))
  const [n, setN] = useState(100)
  ;(window as any).op = (what: string) => set((a) => { const at = (n * 7) % (a.length + 1); setN((x) => x + 3); const c = (k: number) => ({ id: n + k, h: h(n + k) }); return what === 'front' ? [c(0), c(1), c(2), ...a] : what === 'mid' ? [...a.slice(0, at), c(0), ...a.slice(at)] : what === 'end' ? [...a, c(0), c(1)] : what === 'grow' ? a.map((x, i) => (i === at ? { ...x, h: x.h + 60 } : x)) : what === 'gone' ? a.filter((_, i) => i !== at) : what === 'comeback' ? a.slice(4).concat(a.slice(0, 2)) : a })
  return <GlassMasonryGrid columnWidth={200} className="max-w-4xl">{all.map((c) => <button key={c.id} data-c={c.id} className="rounded-xl bg-sky-300" style={{ height: c.h }}>{c.id}</button>)}</GlassMasonryGrid>
}
