import { useState } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const w = (typeof window === 'undefined' ? {} : window) as any; w.loads = []; w.sent = 0; w.went = 0
const many = Array.from({ length: 200 }, (_, i) => ({ family: `Face ${i}`, category: i % 2 ? 'Serif' : 'Sans' }))
const Body = () => {
  const [f, setF] = useState<string | null>('Face 3'); const [n, setN] = useState(0); const [list, setList] = useState(many)
  const [recent, setRecent] = useState<string[]>([])
  return <><p id="s">{f} {n} {recent.join('+')}</p><GlassFontPicker aria-label="Font" fonts={list.map((x) => ({ ...x }))} suggested={recent} value={f} onValueChange={(v) => { setF(v); if (v) setRecent([v, ...recent.filter((r) => r !== v)].slice(0, 3)) }} loadFont={async (x) => { w.loads.push(x); await new Promise((r) => setTimeout(r, 60)); setN((k) => k + 1); if (x === 'Face 4' && w.loads.filter((l: string) => l === x).length < 2) throw new Error('no') }} /><button id="less" onClick={() => setList(many.slice(0, 20))}>less</button></>
}
export const Page = () => <main className="p-4"><Body /></main>
export const InDialog = () => <main className="p-4"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><Body /></GlassDialogContent></GlassDialog></main>
export const Likes = () => { const [c, setC] = useState(10); const [on, setOn] = useState(false); return <main className="p-4"><GlassForm onSubmit={() => void w.sent++}>
  <GlassLikeButton label="A" count={c} pressed={on} onPressedChange={async (v) => { setOn(v); await new Promise((r) => setTimeout(r, 200)); setC((k) => k + (v ? 1 : -1)) }} />
  <GlassLikeButton label="B" count={5} variant="soft" onPressedChange={() => new Promise((_, no) => setTimeout(() => no(new Error('x')), 200))} />
  <GlassFormSubmit>Send</GlassFormSubmit></GlassForm></main> }
