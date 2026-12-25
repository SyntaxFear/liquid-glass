import { useEffect, useRef, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const yes = () => say('yes')

export const Basic = () => <div className="flex items-center gap-2"><GlassHoldButton duration={500} onConfirm={yes}>Hold to delete</GlassHoldButton><i data-next>next</i></div>
export const Soft = () => <GlassPanel className="flex items-center gap-2 p-3"><GlassHoldButton variant="soft" duration={500} onConfirm={yes}>Hold to delete</GlassHoldButton><i data-next>next</i></GlassPanel>
export const Many = () => <GlassPanel className="flex flex-wrap gap-2 p-3">{Array.from({ length: 40 }, (_, i) => <GlassHoldButton key={i} variant="soft" size="sm" onConfirm={yes}>{`Hold ${i}`}</GlassHoldButton>)}</GlassPanel>
export const Empty = () => <div className="flex gap-2"><GlassHoldButton iconOnly icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /></svg>} onConfirm={yes}>Hold to stop</GlassHoldButton><GlassHoldButton variant="soft" iconOnly icon={<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /></svg>} onConfirm={yes}>Hold to stop</GlassHoldButton></div>
export const Long = () => <div className="flex flex-wrap gap-2"><GlassHoldButton pendingLabel="იშლება" successLabel="წაშლილია" againLabel="დააჭირეთ ისევ" onConfirm={yes}>დააჭირეთ წასაშლელად</GlassHoldButton><GlassHoldButton size="lg" againLabel="Nochmal" onConfirm={yes}>Zum Löschen halten</GlassHoldButton></div>
/** Each confirm waits for its answer: window.answers[i](true | false). */
export const Sends = () => {
  const all = useRef<((ok: boolean) => void)[]>([]); w().answers = all.current
  const [there, set] = useState(true); w().leave = () => set(false)
  return there ? <><GlassHoldButton duration={200} pendingLabel="Deleting" successLabel="Deleted" errorLabel="Not deleted" resetAfter={600} onConfirm={() => { yes(); return new Promise<void>((ok, no) => all.current.push((good) => (good ? ok() : no(new Error('no'))))) }} onConfirmError={(e) => say(String(e))}>Hold to delete</GlassHoldButton><i data-next>next</i></> : null
}
export const Throws = () => <GlassHoldButton duration={200} errorLabel="Oh" onConfirm={() => { throw new Error('at once') }} onConfirmError={(e) => say(String(e))}>Hold</GlassHoldButton>
export const Off = () => { const [off, set] = useState(false); w().off = set; return <><GlassHoldButton data-at="off" disabled duration={200} onConfirm={yes}>Hold</GlassHoldButton><fieldset disabled><GlassHoldButton data-at="set" duration={200} onConfirm={yes}>Hold</GlassHoldButton></fieldset><GlassHoldButton data-at="turns" disabled={off} duration={600} onConfirm={yes}>Hold</GlassHoldButton></> }
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget).keys()].join() || 'none') }}><input name="q" aria-label="q" /><GlassHoldButton duration={200} onConfirm={() => {}}>Hold</GlassHoldButton><button>Send</button></form>
export const Own = () => { const r = useRef<HTMLButtonElement>(null); w().ref = r; return <GlassHoldButton ref={r} id="own" data-x="1" className="w-60" style={{ marginTop: 3 }} onPointerDown={() => say('down')} duration={300} onConfirm={yes}>Hold</GlassHoldButton> }
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassHoldButton variant="soft" duration={900} onConfirm={yes}>Hold</GlassHoldButton></GlassDialogContent></GlassDialog>
/** A parent that draws itself again all the time, with an icon and handlers made in its render. */
export const Again = () => {
  const [n, set] = useState(0)
  useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, [])
  return <div data-draws={n}>{(['glass', 'soft'] as const).map((v) => <GlassHoldButton key={v} variant={v} data-at={v} duration={500} icon={<svg viewBox="0 0 24 24" data-n={{ n } as never} fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>} onConfirm={() => say('yes')}>Hold</GlassHoldButton>)}</div>
}
export const Looks = () => <div className="grid justify-items-start gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex flex-wrap gap-3"><GlassHoldButton size={s} onConfirm={yes}>Hold to delete</GlassHoldButton><GlassPanel className="p-2"><GlassHoldButton variant="soft" size={s} onConfirm={yes}>Hold to delete</GlassHoldButton></GlassPanel></div>)}<div className="flex gap-3">{(['neutral', 'blue', 'green', 'orange'] as const).map((t) => <GlassHoldButton key={t} tone={t} duration={200} onConfirm={yes}>Hold</GlassHoldButton>)}</div></div>
/** For looking at: a hold so long that it can be stopped anywhere. */
export const Half = () => <div className="flex flex-wrap items-center gap-6 p-6">{(['red', 'green', 'neutral'] as const).map((t) => <GlassHoldButton key={t} size="lg" tone={t} duration={60_000} onConfirm={yes}>Hold to delete</GlassHoldButton>)}<GlassPanel className="p-4"><GlassHoldButton variant="soft" duration={60_000} onConfirm={yes}>Hold to delete</GlassHoldButton></GlassPanel></div>
