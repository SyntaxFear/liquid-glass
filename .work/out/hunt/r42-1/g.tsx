'use client'
import { useEffect, useRef, useState } from 'react'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const log = (...a: unknown[]) => ((window as any).log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
export function Shell() {
  const [page, setPage] = useState(0)
  return <div className="fixed inset-0 flex"><aside className="h-full w-40 overflow-y-auto"><div className="h-[2000px]">side<button onClick={() => setPage((n) => n + 1)} className="sticky top-2">next page</button></div></aside><main id="m" className="min-w-0 flex-1 overflow-y-auto"><div key={page} style={{ height: page % 2 ? 300 : 3000 }}>page {page}</div></main><GlassBackToTop showProgress extended /></div>
}
export function Shell2() { return <div className="-m-4 flex h-screen flex-col"><header className="h-14 shrink-0">bar</header><div className="flex min-h-0 flex-1"><main id="m" className="min-w-0 flex-1 overflow-y-auto"><div style={{ height: 3000 }}>page</div><GlassBackToTop /></main></div></div> }
export function Card() {
  const [v, setV] = useState<GlassCardValue | null>(null); const [saved, setSaved] = useState<string[]>([])
  return <form onSubmit={(e) => { e.preventDefault(); setSaved((s) => [...s, v!.number.slice(-4)]); setV(null) }} className="flex w-96 flex-col gap-3"><GlassCardInput aria-label="Card" value={v} onValueChange={(c) => setV(c)} required /><GlassInput aria-label="After" /><button>Add</button><p id="v">{saved.join()}</p></form>
}
export function DockApp() {
  const [apps, setApps] = useState(['Mail', 'Notes', 'Music', 'Maps', 'Photos']); const [n, setN] = useState(3); const [busy, setBusy] = useState(false)
  Object.assign(window as any, { setApps, setN })
  return <div className="h-[600px]"><GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
    {apps.map((a) => <GlassDockItem key={a} label={a} icon={<b>{a[0]}</b>} badge={a === 'Mail' ? n : a === 'Notes' ? 'New' : null} badgeLabel={a === 'Mail' ? (c) => `${c} unread` : undefined} running={a === 'Maps'} onSelect={() => { log('sel', a); return a === 'Music' ? wait(700).then(() => log('open')) : undefined }} disabled={a === 'Photos' && busy} />)}
    {apps.length > 1 && <GlassDockSeparator />}<GlassDockItem label="Help" icon={<b>?</b>} asChild><a href="#help" onClick={() => log('link')} /></GlassDockItem></GlassDock><button onClick={() => setBusy(true)}>lock</button></div>
}
export function Island() {
  const [acts, setActs] = useState<string[]>(['a', 'b', 'c']); const [open, setOpen] = useState<string | null>(null)
  Object.assign(window as any, { setActs, setOpen })
  const all: GlassActivity[] = acts.map((id) => ({ id, label: `Act ${id}`, leading: <b>{id}</b>, trailing: `t-${id}`, content: <div><p>Story {id}</p><GlassInput aria-label={`note ${id}`} /><GlassSoftButton onClick={() => setActs((x) => x.filter((y) => y !== id))}>End {id}</GlassSoftButton></div> }))
  return <div><GlassDynamicIsland activities={all} expanded={open} onExpandedChange={(id) => (log('exp', id), setOpen(id))} /><p id="o">{String(open)}</p><GlassInput aria-label="Typing" className="mt-40" /></div>
}
export function Sign() {
  const [pending, setPending] = useState<string | null>('b'); const [error, setError] = useState<string | null>(null); const [glass, setGlass] = useState(false)
  Object.assign(window as any, { setPending, setError, setGlass })
  const B = ['a', 'b', 'c']
  return <div className="flex w-80 flex-col gap-6"><GlassPanel className="p-4"><GlassSignInButtons pending={pending} error={error} onSignIn={(w) => { log('one', w); setPending(w); void wait(400).then(() => { setPending(null); setError('No such account') }) }}>{B.map((x) => <GlassSignInButton key={x} value={x}>Way {x}</GlassSignInButton>)}</GlassSignInButtons></GlassPanel>
    <GlassSignInButtons layout="row" variant={glass ? 'glass' : 'plain'} label="Two" last="c" errorLabel={(e) => (/Abort|NotAllowed/.test((e as Error).name) ? null : `No: ${(e as Error).message}`)} onSignIn={async (w) => { log('two', w); await wait(300); if (w === 'a') throw new DOMException('x', 'NotAllowedError'); if (w === 'b') throw new Error('late') }}>{B.map((x) => <GlassSignInButton key={x} value={x}>Way {x}</GlassSignInButton>)}</GlassSignInButtons></div>
}
export function Paper() {
  const [on, setOn] = useState(false); const [d, setD] = useState(false); const [list, setList] = useState([1, 2]); const r = useRef<HTMLDivElement>(null)
  useEffect(() => { log('mounted') }, [])
  return <div className="flex flex-col items-start gap-4"><GlassConfetti active={on} count={20} onEnd={() => (log('end'), setOn(false))}><GlassButton onClick={() => setOn(true)}>Win</GlassButton></GlassConfetti>
    <GlassConfetti active={d && on} /><GlassButton onClick={() => setD(true)}>Dialog</GlassButton><GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Done</GlassDialogTitle><GlassConfetti active={d} count={10} onEnd={() => log('end in dialog')}><p>Great</p></GlassConfetti></GlassDialogContent></GlassDialog>
    <div ref={r}>{list.map((x) => <GlassConfetti key={x} active={list.length === 1}><p>row {x}</p></GlassConfetti>)}</div><button onClick={() => setList([2])}>less</button><button onClick={() => throwConfetti(r.current, { count: 5, colors: [] }).then(() => log('own end'))}>own</button></div>
}
