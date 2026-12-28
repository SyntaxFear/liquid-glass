import { useEffect, useRef, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassLikeButton, createToggleController } from '@/components/liquid-glass/glass-like-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }

export const Basic = () => <GlassLikeButton count={9} onPressedChange={(on) => say(on)} />
export const Many = () => <div className="flex flex-wrap gap-2">{Array.from({ length: 60 }, (_, i) => <GlassLikeButton key={i} variant="soft" size="sm" count={i * 37} defaultPressed={i % 3 === 0} />)}</div>
export const Empty = () => <div className="flex flex-wrap gap-2"><GlassLikeButton /><GlassLikeButton count={0} /><GlassLikeButton count={null} variant="soft" /></div>
export const Long = () => <div className="flex flex-wrap gap-2"><GlassLikeButton count={9_007_199_254} label="Mag ich" showLabel /><GlassLikeButton count={999} size="lg" variant="soft" /></div>
export const Odd = () => <div className="flex flex-col items-start gap-2">{[NaN, -4, 2.9, Infinity, 1, 999, 999_999].map((n) => <GlassLikeButton key={String(n)} data-n={String(n)} count={n} />)}<GlassLikeButton data-n="mine0" count={0} defaultPressed /></div>
/** The parent keeps it: takes it at once, late, or not at all. */
export const Yours = () => {
  const how = new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('dir') === 'rtl' ? 'late' : 'now'
  const [on, set] = useState(false), [n, count] = useState(12)
  w().put = set; w().count = count
  return <><GlassLikeButton data-at="keeps" pressed={on} count={n} onPressedChange={(next) => { if (how === 'late') setTimeout(() => set(next), 600); else set(next) }} /><GlassLikeButton data-at="refuses" pressed={false} count={12} onPressedChange={() => {}} /><Counts /></>
}
/** The one who counts again themselves. */
const Counts = () => { const [s, set] = useState({ on: false, n: 7 }); return <GlassLikeButton data-at="counts" pressed={s.on} count={s.n} onPressedChange={(on) => set({ on, n: s.n + (on ? 1 : -1) })} /> }
export const Own = () => { const [n, set] = useState(12); w().count = set; return <GlassLikeButton count={n} /> }
export const Cancels = () => <GlassLikeButton count={5} onPressedChange={(_, d) => d.cancel()} />
/** Each press waits for its answer: window.answers[i](true | false). */
export const Sends = () => {
  const all = useRef<((yes: boolean) => void)[]>([]); w().answers = all.current
  const [there, set] = useState(true); w().leave = () => set(false)
  return there ? <GlassLikeButton count={9} onPressedChange={() => new Promise<void>((yes, no) => all.current.push((ok) => (ok ? yes() : no(new Error('no')))))} onPressError={(e) => say(String(e))} /> : null
}
export const Off = () => <><GlassLikeButton data-at="off" disabled count={3} defaultPressed /><fieldset disabled><GlassLikeButton data-at="set" count={3} /></fieldset></>
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget).keys()].join() || 'none') }}><input name="q" aria-label="q" /><GlassLikeButton count={3} /><button>Send</button></form>
export const From = () => { const [c] = useState(createToggleController); w().toggle = () => c.toggle(); const r = useRef<HTMLButtonElement>(null); w().ref = r; return <GlassLikeButton ref={r} controller={c} count={3} id="own" data-x="1" className="w-60" style={{ marginTop: 3 }} onClick={() => say('click')} /> }
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassLikeButton variant="soft" count={3} /></GlassDialogContent></GlassDialog>
export const Looks = () => <div className="grid justify-items-start gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex gap-3"><GlassLikeButton size={s} count={128} /><GlassLikeButton size={s} count={128} defaultPressed /><GlassLikeButton size={s} defaultPressed /><GlassPanel className="flex gap-2 p-2"><GlassLikeButton variant="soft" size={s} count={128} /><GlassLikeButton variant="soft" size={s} count={128} defaultPressed /><GlassLikeButton variant="soft" size={s} defaultPressed /></GlassPanel></div>)}</div>
/** A parent that answers each press 80 ms later, in turn. */
export const Slow = () => { const [on, set] = useState(false); return <GlassLikeButton pressed={on} count={4} onPressedChange={(next) => { say(next); setTimeout(() => set(next), 80) }} /> }
/** A parent that draws itself again all the time, with an icon made in its render. */
export const Again = () => {
  const [n, set] = useState(0)
  useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, [])
  return <div data-draws={n}>{(['glass', 'soft'] as const).map((v) => <GlassLikeButton key={v} variant={v} data-at={v} count={7} icon={<svg viewBox="0 0 24 24" data-mine="" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>} />)}</div>
}
