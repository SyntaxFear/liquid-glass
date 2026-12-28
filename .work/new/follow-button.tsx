import { useEffect, useRef, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassFollowButton, createToggleController } from '@/components/liquid-glass/glass-follow-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }

export const Basic = () => <div className="flex items-center gap-2"><GlassFollowButton onPressedChange={(on) => say(on)} /><i data-next>next</i></div>
export const Soft = () => <GlassPanel className="flex items-center gap-2 p-3"><GlassFollowButton variant="soft" onPressedChange={(on) => say(on)} /><i data-next>next</i></GlassPanel>
export const Many = () => <GlassPanel className="flex flex-wrap gap-2 p-3">{Array.from({ length: 60 }, (_, i) => <GlassFollowButton key={i} variant="soft" size="sm" aria-label={`Follow ${i}`} defaultPressed={i % 3 === 0} />)}</GlassPanel>
export const Empty = () => <div className="flex flex-wrap gap-2"><GlassFollowButton iconOnly /><GlassFollowButton iconOnly defaultPressed variant="soft" /><GlassFollowButton icon={null} /><GlassFollowButton icon={null} defaultPressed /></div>
export const Long = () => <div className="flex flex-wrap gap-2"><GlassFollowButton label="გამოწერა" pressedLabel="გამოწერილია" undoLabel="გამოწერის გაუქმება" /><GlassFollowButton size="lg" label="Abonnieren" pressedLabel="Abonniert" undoLabel="Nicht mehr folgen" defaultPressed /></div>
/** Each press waits for its answer: window.answers[i](true | false). */
export const Sends = () => {
  const all = useRef<((yes: boolean) => void)[]>([]); w().answers = all.current
  return <GlassFollowButton onPressedChange={() => new Promise<void>((yes, no) => all.current.push((ok) => (ok ? yes() : no(new Error('no')))))} onPressError={(e) => say(String(e))} />
}
/** The parent keeps it: late by 80 ms, and not at all. */
export const Yours = () => { const [on, set] = useState(false); return <><GlassFollowButton data-at="late" pressed={on} onPressedChange={(next) => { say(next); setTimeout(() => set(next), 80) }} /><GlassFollowButton data-at="refuses" pressed={false} onPressedChange={() => {}} /></> }
export const Cancels = () => <GlassFollowButton defaultPressed onPressedChange={(_, d) => d.cancel()} />
export const Off = () => <><GlassFollowButton data-at="off" disabled defaultPressed /><fieldset disabled><GlassFollowButton data-at="set" /></fieldset></>
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget).keys()].join() || 'none') }}><input name="q" aria-label="q" /><GlassFollowButton /><button>Send</button></form>
export const From = () => { const [c] = useState(createToggleController); w().toggle = () => c.toggle(); const r = useRef<HTMLButtonElement>(null); w().ref = r; return <GlassFollowButton ref={r} controller={c} id="own" data-x="1" className="w-60" style={{ marginTop: 3 }} onClick={() => say('click')} onPointerEnter={() => say('enter')} /> }
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassFollowButton variant="soft" /></GlassDialogContent></GlassDialog>
/** From one kind to the other while the page is open. */
export const Turns = () => { const [soft, set] = useState(false); w().turn = () => set(!soft); return <GlassFollowButton variant={soft ? 'soft' : 'glass'} defaultPressed /> }
/** A parent that draws itself again all the time, with icons made in its render. */
export const Again = () => {
  const [n, set] = useState(0)
  useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, [])
  return <div data-draws={n}>{(['glass', 'soft'] as const).map((v) => <GlassFollowButton key={v} variant={v} data-at={v} icon={<svg viewBox="0 0 24 24" data-n={{ n } as never} fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>} />)}</div>
}
export const Looks = () => <div className="grid justify-items-start gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex flex-wrap gap-3"><GlassFollowButton size={s} /><GlassFollowButton size={s} defaultPressed /><GlassFollowButton size={s} iconOnly /><GlassFollowButton size={s} iconOnly defaultPressed /><GlassPanel className="flex gap-2 p-2"><GlassFollowButton variant="soft" size={s} /><GlassFollowButton variant="soft" size={s} defaultPressed /><GlassFollowButton variant="soft" size={s} iconOnly /></GlassPanel></div>)}<div className="flex gap-3">{(['neutral', 'green', 'orange', 'red'] as const).map((t) => <GlassFollowButton key={t} tone={t} />)}</div></div>
