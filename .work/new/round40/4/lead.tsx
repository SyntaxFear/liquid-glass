import { useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
const names = ['Yuki Ono', 'Ana Beridze', 'Kwame Mensah', 'Priya Raman', 'Jonas Weber', 'Amara Osei', 'Tomas Oliveira', 'Lena Fischer', 'Mina Sato']
const make = (n: number) => names.slice(0, n).map((name, i) => ({ id: name, name, score: 1204 - i * 40 as number | null, me: i === 8, onSelect: () => ((window as any).got = name) }))
export const Ends = () => { const [a, set] = useState(() => make(9)); Object.assign(window, { n: (k: number) => set(make(k)), rev: () => set((x) => x.map((p, i) => ({ ...p, score: i * 100 }))), cut: () => set((x) => x.slice(0, -1)), none: () => set((x) => x.map((p) => ({ ...p, score: null }))), tie: () => set((x) => x.map((p) => ({ ...p, score: 5 }))) }); return <div className="flex flex-col gap-4 p-4">
  <GlassLeaderboard id="a" aria-label="A" podium max={6} items={a} className="max-w-md mx-auto" /><GlassLeaderboard id="b" aria-label="B" items={a} size="sm" className="w-full max-w-sm" />
</div> }
