import { useEffect, useState } from 'react'
import { GlassLeaderboard, type GlassLeaderboardEntry } from '@/components/liquid-glass/glass-leaderboard'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = window as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const P: GlassLeaderboardEntry[] = [['ana', 980], ['ben', 912], ['yuki', 1204], ['priya', 870], ['jonas', 811], ['kim', 700], ['lea', 700], ['mina', 402]].map(([id, score]) => ({ id: id as string, name: (id as string) + ' Example', score: score as number, change: 1, me: id === 'mina', onSelect: () => log('sel')(id) }))
export const Board = () => { const [items, set] = useState(P); w.score = (id: string, score: number) => set((a) => a.map((x) => x.id === id ? { ...x, score } : x)); return <div className="max-w-md"><GlassLeaderboard aria-label="Week" podium max={5} items={items} /></div> }
export const Watch = () => { const [laps, set] = useState<number[]>([]); return <div className="flex gap-4"><GlassStopwatch aria-label="Run" laps={laps} onLapsChange={(l) => { log('laps')(l); set(l) }} onRunningChange={(r, ms) => log('run')([r, ms])} /><GlassStopwatch aria-label="Task" variant="plain" precision={0} lappable={false} defaultValue={61000} onRunningChange={(r, ms) => log('task')([r, ms])} onReset={() => log('task')('reset')} /></div> }
export const Isle = () => {
  const [on, set] = useState(['timer', 'song']); const [n, tick] = useState(12); const [open, setOpen] = useState<string | null>(null)
  useEffect(() => { const t = setInterval(() => tick((x) => x - 1), 1000); return () => clearInterval(t) }, [])
  w.on = set; w.open = setOpen
  const all: any = { timer: { id: 'timer', label: 'Pasta timer', leading: <i>T</i>, trailing: `0:${n}`, content: <div><p>Pasta 0:{n}</p><GlassSoftButton onClick={() => set((a) => a.filter((x) => x !== 'timer'))}>Stop</GlassSoftButton></div> }, song: { id: 'song', label: 'Now playing', leading: <i>S</i>, content: <div><p>Song</p><GlassInput aria-label="Note" /></div> }, call: { id: 'call', label: 'Mina is calling', leading: <i>C</i>, trailing: 'Mina', content: <GlassSoftButton onClick={() => { setOpen(null) }}>Answer</GlassSoftButton> } }
  return <div style={{ height: 1400 }}><GlassDynamicIsland className="fixed inset-x-0 top-4" expanded={open} onExpandedChange={(i) => { log('exp')(i); setOpen(i) }} activities={on.map((i) => all[i])} /><p style={{ marginTop: 90 }}><button id="left" onClick={() => log('left')(1)}>Left</button> <input id="typing" /></p></div>
}
export const Follow = () => { const [f, set] = useState(false); return <div className="flex gap-3 items-center"><GlassFollowButton aria-label="Follow Ana" onPressedChange={(v) => { log('f')(v) }} /><GlassFollowButton aria-label="Follow Bob" onPressedChange={() => new Promise((_, no) => setTimeout(() => no(new Error('x')), 200))} onPressError={() => log('err')(1)} /><GlassFollowButton variant="soft" aria-label="Follow Cy" pressed={f} onPressedChange={set} /><GlassToggle aria-label="Star">Star</GlassToggle><GlassFollowButton iconOnly aria-label="Follow Di" /></div> }
