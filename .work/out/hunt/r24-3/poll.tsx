import { useEffect, useRef, useState } from 'react'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = globalThis as any
const say = (x: any) => (w.told ??= []).push(x)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const O = [{ value: 'lake', label: 'At the lake', votes: 20 }, { value: 'park', label: 'In the park', votes: 13 }, { value: 'roof', label: 'On the roof', votes: 1 }]
// server keeps the vote, 200 ms
export function Server() {
  const [v, set] = useState<string | null>(null)
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4"><GlassCard className="p-5"><GlassPoll question="Where shall we meet?" options={O} value={v} onValueChange={async (x) => { say(x); await wait(200); set(x) }} /></GlassCard><GlassPoll question="Live?" options={O} /></div>
}
export function Many() {
  const [v, set] = useState<string[]>([])
  return <GlassPoll multiple question="Which days?" voters={20} options={O} value={v} onValueChange={async (x) => { say(x); await wait(200); set(x) }} />
}
// votes of the others come live, sorted by the server, most first
export function Live() {
  const [o, set] = useState(O)
  useEffect(() => { const t = setInterval(() => set((o) => o.map((x) => x.value === 'roof' ? { ...x, votes: x.votes + 5 } : x).sort((a, b) => b.votes - a.votes)), 300); w.stop = () => clearInterval(t); return () => clearInterval(t) }, [])
  return <GlassPoll question="Live" options={o} onValueChange={say} results="always" />
}
export function Form() {
  const [sent, set] = useState('')
  return <GlassDialog><GlassDialogTrigger>Vote</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your vote</GlassDialogTitle><form method="dialog" onSubmit={(e) => set(JSON.stringify([...new FormData(e.currentTarget)]))}><GlassPoll name="place" required results="ended" question="Where shall we meet?" options={O} onValueChange={say} /><GlassPoll name="day" multiple question="When?" options={O} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Send</GlassDialogClose></GlassDialogFooter></form></GlassDialogContent></GlassDialog>
}
export function Sent() { return <Form /> }
// ends while one looks; a next question in the same place
export function Next() {
  const [n, set] = useState(0); const [ended, end] = useState(false)
  return <div className="w-80"><GlassPoll question={n ? 'And who cooks?' : 'Where?'} ended={ended} options={n ? [{ value: 'a', label: 'Ana', votes: 2 }, { value: 'b', label: 'Bo', votes: 1 }] : O} onValueChange={say} /><GlassButton id="next" onClick={() => set(1)}>Next</GlassButton><GlassButton id="end" onClick={() => end(true)}>End</GlassButton></div>
}
