import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { startTransition, Suspense, use, useDeferredValue, useEffect, useState, type ReactNode } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
const w = () => window as any
let once: Promise<void> | undefined
const Waits = ({ children }: { children: ReactNode }) => { use((once ??= new Promise((r) => setTimeout(r, 600)))); return children }
const names = ['Ann', 'Bob', 'Cid', 'Dan', 'Eve', 'Fay', 'Gus']
const people = (seed: number) => names.map((name, i) => ({ id: name, name, score: ((i * 37 + seed * (i + 3) * 17) % 97) * 10, me: name === 'Dan', onSelect: () => {} }))
const Board = ({ podium, defer }: { podium?: boolean; defer?: boolean }) => {
  const [n, set] = useState(0), d = useDeferredValue(n)
  useEffect(() => void (w().seed = set), [])
  return <div className="max-w-md"><GlassLeaderboard items={people(defer ? d : n)} podium={podium} /></div>
}
export const Rows = () => <Board />
export const Podium = () => <Board podium defer />
export const RowsSusp = () => <Suspense fallback="…"><Waits><Board podium /></Waits></Suspense>
export const Loads = () => {
  const [all, set] = useState<any[]>([])
  useEffect(() => void setTimeout(() => (set(people(1).slice(0, 3)), setTimeout(() => set(people(2)), 250)), 300), [])
  return <div className="max-w-md"><GlassLeaderboard items={all} podium /></div>
}
const Lock = ({ how, code }: { how: string; code?: boolean }) => {
  const [locked, set] = useState(false), d = useDeferredValue(locked)
  const put = (v: boolean) => ((w().told ??= []).push(v), how === 'trans' ? startTransition(() => set(v)) : how === 'late' ? setTimeout(() => set(v), 200) : set(v))
  useEffect(() => void (w().lock = put))
  return <main className="p-8"><p>Bank of things</p><GlassButton onClick={() => put(true)}>Lock</GlassButton><input aria-label="Note" className="block" />
    <GlassLockScreen locked={how === 'defer' ? d : locked} onLockedChange={put} check={code ? (c) => new Promise((r) => setTimeout(() => r(c === '1234'), 400)) : undefined} wallpaper={<div style={{ background: 'linear-gradient(#246,#a53)' }} />} /></main>
}
export const LockNow = () => <Lock how="now" code />
export const LockTrans = () => <Lock how="trans" />
export const LockDefer = () => <Lock how="defer" code />
export const LockLate = () => <Lock how="late" />
export const Top = () => {
  const [n, set] = useState(0), [on, show] = useState(true)
  useEffect(() => { w().show = show; setTimeout(() => set(30), 500); setTimeout(() => set(60), 900) }, [])
  return <><p id="top">Top</p>{Array.from({ length: n }, (_, i) => <div key={i} style={{ background: `hsl(${i * 25} 70% 60%)` }} className="h-24">Row {i}</div>)}{on && <GlassBackToTop showProgress />}</>
}
export const Pay = () => {
  const [kind, set] = useState<any>('pending')
  useEffect(() => { w().kind = set }, [])
  return <GlassResultPage kind={kind} autoFocus title={({ pending: 'Paying…', done: 'Paid', error: 'Not paid', warning: 'Look again' } as any)[kind]} actions={kind === 'pending' ? undefined : <><GlassResultPageAction onClick={() => (set('pending'), setTimeout(() => startTransition(() => set('done')), 80))}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet">Home</GlassResultPageAction></>}>Words for {kind}</GlassResultPage>
}
const tasks: GlassGanttTask[] = [
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
  { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23' },
  { value: 'garden', label: 'Garden', start: '2026-10-14', end: '2026-10-27', tone: 'green' },
]
function useLate<T>(first: T, how: string) {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  return [how === 'defer' ? d : v, (n: T) => (how === 'frame' ? requestAnimationFrame(() => set(n)) : how === 'trans' ? startTransition(() => set(n)) : set(n))] as const
}
const G = ({ how }: { how: string }) => {
  const [all, set] = useLate(tasks, how)
  useEffect(() => void (w().all = all))
  return <GlassGanttChart className="max-w-2xl" aria-label="The house" tasks={all} onTasksChange={(n) => ((w().told ??= []).push(n.map((t) => `${t.value} ${t.start}..${t.end}`)), set(n))} now="2026-10-15" />
}
export const Now = () => <G how="now" />
export const Frame = () => <G how="frame" />
export const Trans = () => <G how="trans" />
export const Defer = () => <G how="defer" />
