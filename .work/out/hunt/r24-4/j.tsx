import { useEffect, useRef, useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: any) => ((window as any).lg ??= []).push(x)
export function Flow() { const [s, set] = useState<string | null>(null); return <div><output id="o">{s ?? 'none'}</output><GlassFlowDiagram aria-label="Way" active={s} onActiveChange={set} data={[{ from: 'One', to: 'Two' }, { from: 'Two', to: 'Three' }]} /></div> }
// an API answer that is asked for again every second
export function Poll() {
  const [data, setData] = useState<any>({ status: 'starting', n: 0, items: [{ sku: 'A', price: 1 }] })
  useEffect(() => { let n = 0; const t = setInterval(() => { n++; setData({ status: n > 3 ? 'done' : 'running', n, items: [{ sku: 'A', price: 1 }, { sku: 'B', price: n, tags: ['x'] }], link: 'https://example.com/a', none: null }) }, 700); return () => clearInterval(t) }, [])
  return <GlassJsonViewer title="job.json" data={data} search="Find" onExpandedChange={(e) => log(e.join())} />
}
export function JsonDialog() {
  const [i, setI] = useState(0); const all = [{ a: { b: [1, 2, 3] }, long: 'word '.repeat(60) }, [], 'only text']
  return <GlassDialog><GlassDialogTrigger asChild><GlassButton>Show</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Payload {i}</GlassDialogTitle><GlassJsonViewer variant="bare" aria-label="Payload" data={all[i]} defaultExpanded={Infinity} className="h-60" /><GlassButton onClick={() => setI((n) => (n + 1) % 3)}>Next</GlassButton></GlassDialogContent></GlassDialog>
}
const G: GlassGanttTask[] = [{ value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 }, { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' }, { value: 'paint', label: 'Paint', start: '2026-10-26', end: '2026-10-28', after: 'walls' }, { value: 'done', label: 'Move in', start: '2026-10-30', milestone: true, after: 'paint' }]
export function Plan() {
  const [tasks, setTasks] = useState(G), saved = useRef(G), was = useRef<GlassGanttTask[][]>([]), [n, setN] = useState(0)
  return <div><GlassGanttChart aria-label="House" now="2026-10-14" tasks={tasks} onTasksChange={async (next) => { was.current.push(tasks); log('all'); setTasks(next); await wait(200); if ((window as any).fail) setTasks(saved.current); else saved.current = next }} onTaskChange={(t, w) => log(`${t.value} ${w.start}>${t.start} ${t.end ?? ''}`)} />
    <GlassButton onClick={() => { const w = was.current.pop(); if (w) setTasks(w) }}>Undo</GlassButton><GlassButton onClick={() => { setN(n + 1); setTasks((t) => [...t, { value: 'n' + n, label: 'New ' + n, start: '2026-11-02', end: '2026-11-04' }]) }}>Add</GlassButton><GlassButton onClick={() => setTasks((t) => t.map((x) => x.value === 'roof' ? { ...x, progress: 100 } : x))}>Finish roof</GlassButton><pre id="o">{tasks.map((t) => `${t.value}:${t.start.slice(5)}/${t.end?.slice(5) ?? ''}`).join(' ')}</pre></div>
}
type C = { id: string; parentId?: string; author: string; time: number; body: string; mine?: boolean; likes?: number; liked?: boolean; edited?: boolean }
const now = Date.now()
const S: C[] = [{ id: '1', author: 'Ana', time: now - 9e6, body: 'First', likes: 2 }, { id: '2', parentId: '1', author: 'Me', time: now - 8e6, body: 'Mine', mine: true }, { id: '3', parentId: '2', author: 'Tom', time: now - 7e6, body: 'Deep', likes: 0 }, { id: '4', author: 'Lena', time: now - 6e6, body: 'Second' }]
export function Talk() {
  const [all, setAll] = useState(S), id = useRef(10)
  return <div className="max-w-xl"><GlassCommentThread aria-label="Comments" comments={toCommentTree(all)} onSend={async (body, to) => { log(['send', body, to?.id]); await wait(200); if (body.includes('fail')) throw new Error('no'); setAll((a) => [...a, { id: String(id.current++), parentId: to?.id, author: 'Me', time: Date.now(), body, mine: true }]) }}
    onLike={(c, liked) => { log(['like', c.id, liked]); setAll((a) => a.map((x) => x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x)) }} onEdit={async (c, body) => { log(['edit', c.id, body]); await wait(200); setAll((a) => a.map((x) => x.id === c.id ? { ...x, body, edited: true } : x)) }} onRemove={(c) => { log(['remove', c.id]); setAll((a) => a.filter((x) => x.id !== c.id && x.parentId !== c.id)) }} menu={(c) => <GlassMenuItem onSelect={() => log(['report', c.id])}>Report</GlassMenuItem>} /></div>
}
