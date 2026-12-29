import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { songs, spent, steps } from './f'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log ??= []
const say = (...a: unknown[]) => void w.log.push(a.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join(' '))
const V: Record<string, any> = { xy: GlassXYPad, eq: GlassEqualizer, grad: GlassGradientPicker, panel: GlassGradientPanel }
const of = () => new URLSearchParams(location.search)
const start: any = { xy: { x: 50, y: 50 }, eq: [0, 0, 0], grad: 'linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)', panel: 'linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)' }
const propsOf = (k: string) => k === 'xy' ? { x: { name: 'x' }, y: { name: 'y' } } : k === 'eq' ? { name: 'eq', bands: ['a', 'b', 'c'] } : { name: 'g', presets: ['linear-gradient(180deg, #ffcc00 0%, #ff383c 100%)'] }
/** mode: own, given, flush */
export const Form = () => {
  const k = of().get('k')!, mode = of().get('m')!, C = V[k]
  const form = useRef<HTMLFormElement>(null)
  const [v, set] = useState(start[k])
  const read = () => JSON.stringify([...new FormData(form.current!)].map(([, x]) => x))
  return (
    <main className="p-6"><form ref={form} onSubmit={(e) => { e.preventDefault(); say('sent', read()) }}>
      <C {...propsOf(k)} aria-label="Part" className="w-72" {...(mode === 'own' ? { defaultValue: start[k] } : { value: v })}
        onValueChange={(x: any) => { if (mode === 'flush') flushSync(() => set(x)); else if (mode === 'late') setTimeout(() => set(x), 80); else set(x); w.last = x; w.changes = (w.changes ?? 0) + 1 }}
        onValueCommit={(x: any) => { say('commit', x); form.current!.requestSubmit() }} />
    </form><p data-v="">{JSON.stringify(v)}</p></main>
  )
}
/** The part is taken away, or its popover shut, from its own commit. */
export const Leaves = () => {
  const k = of().get('k')!, C = V[k], [on, set] = useState(true), [open, setOpen] = useState(false)
  return <main className="p-6">{of().get('m') === 'pop' ? <GlassPopover open={open} onOpenChange={setOpen}><GlassPopoverTrigger>Open</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Edit</GlassPopoverTitle><C {...propsOf(k)} aria-label="Part" className="w-72" onValueCommit={(x: any) => { say('commit', x); setOpen(false) }} /></GlassPopoverContent></GlassPopover> : on && <C {...propsOf(k)} aria-label="Part" className="w-72" onValueCommit={(x: any) => { say('commit', x); set(false) }} />}<GlassButton>Else</GlassButton></main>
}
export const Coupon = () => {
  const m = of().get('m'), form = useRef<HTMLFormElement>(null), [on, set] = useState(true), [open, setOpen] = useState(false), [applied, setApplied] = useState(false)
  const c = <GlassCoupon offer="$5 off" title="Autumn" code="LEAVES5" applied={m === 'given' ? applied : undefined} onApply={async (code) => { say('apply', code); await new Promise((r) => setTimeout(r, 300)); if (m === 'sign') { setOpen(true); return false } }} onAppliedChange={(v) => { say('applied', v); setApplied(v); if (m === 'submit') form.current!.requestSubmit(); if (m === 'gone') set(false); if (m === 'shut') setOpen(false) }} />
  return <main className="p-6"><form ref={form} onSubmit={(e) => { e.preventDefault(); say('sent') }}>{m !== 'shut' && on && c}<input name="n" /></form>
    {m === 'shut' && <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Coupons</GlassDialogTitle>{c}</GlassDialogContent></GlassDialog>}
    {m === 'sign' && <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Sign in first</GlassDialogTitle><GlassDialogClose>Later</GlassDialogClose></GlassDialogContent></GlassDialog>}<GlassButton>Else</GlassButton></main>
}
export const Songs = () => {
  const m = of().get('m'), [v, set] = useState<string | null>(null), [on, setOn] = useState(true), a = useRef<HTMLAudioElement>(null)
  return <main className="p-6">{on && <GlassPlaylist ref={a} tracks={songs} {...(m === 'own' ? {} : { value: v })} onValueChange={(x) => { say('song', x, a.current?.paused ? 'paused' : 'plays'); if (m === 'flush') flushSync(() => set(x)); else set(x); if (m === 'gone') setOn(false) }} />}<GlassButton>Else</GlassButton></main>
}
/** An activity that ends from its own pane and opens a dialog in the same press. */
export const Island = () => {
  const [on, set] = useState(true), [ask, setAsk] = useState(false), [ex, setEx] = useState<string | null>(null)
  return <main className="p-6"><GlassDynamicIsland expanded={ex} onExpandedChange={(id) => { say('open', id); flushSync(() => setEx(id)) }} activities={on ? [{ id: 'call', label: 'Call', leading: '☎', trailing: '0:12', content: <><p>Mina</p><GlassSoftButton onClick={() => { set(false); setEx(null); setAsk(true) }}>Hang up</GlassSoftButton><GlassSoftButton onClick={() => { setEx(null); setAsk(true) }}>Rate</GlassSoftButton></> }] : []} />
    <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>How was it?</GlassDialogTitle><GlassDialogClose>Fine</GlassDialogClose></GlassDialogContent></GlassDialog><GlassButton onClick={() => set(true)}>Call again</GlassButton></main>
}
/** Two charts read together, a drill down from what is read, flushSync. */
export const Charts = () => {
  const C: any = of().get('k') === 'funnel' ? GlassFunnelChart : GlassTreemap, data: any = of().get('k') === 'funnel' ? steps : spent, [i, set] = useState<number | null>(null), [on, setOn] = useState(true)
  const m = of().get('m')
  return <main className="flex flex-col gap-8 p-6"><p data-i="">{String(i)}</p>{on && <C aria-label="One" data={data} height={220} active={i} onActiveChange={(x: any) => { say('active', x); if (m === 'gone') setOn(false); else flushSync(() => set(x)) }} />}<C aria-label="Two" data={data} height={220} active={i} onActiveChange={set} /></main>
}
export const Top = () => {
  const m = of().get('m'), [open, setOpen] = useState(false)
  const lines = Array.from({ length: 60 }, (_, i) => <p key={i} className="py-2">Line {i + 1}</p>)
  if (m === 'page') return <main className="p-6">{lines}<GlassBackToTop onClick={(e) => { say('press', Math.round(scrollY)); if (of().get('no')) e.preventDefault() }} /></main>
  return <main className="p-6"><GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Terms</GlassSheetTitle><GlassSheetBody>{lines}</GlassSheetBody><GlassBackToTop className="absolute" onClick={() => { say('press'); setOpen(false) }} /></GlassSheetContent></GlassSheet>{lines}</main>
}
