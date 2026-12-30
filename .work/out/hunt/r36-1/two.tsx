import { useEffect, useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { ICONS } from './hand'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w.log = [...(w.log ?? []), `${n}:${typeof v === 'object' ? JSON.stringify(v) : v}`])
const wait = (ms: number, v?: unknown) => new Promise((r) => setTimeout(() => r(v), ms))
export function Coupons() {
  const [list, set] = useState([{ c: 'A1', o: '10% off' }, { c: 'B2', o: '20% off' }, { c: 'C3', o: '30% off' }]), [on, turn] = useState(true), [taken, take] = useState<string | null>(null), [ans, answer] = useState<unknown>(undefined)
  Object.assign(w, { set, turn, answer, take })
  return <div className="grid w-[420px] gap-3">
    <div id="own" className="grid gap-3">{on && list.map((x) => <GlassCoupon key={x.c} offer={x.o} title={`For ${x.c}`} code={x.c} expires="2099-01-31" onApply={(c) => (log('ask', c), wait(300, ans))} onAppliedChange={(v) => log('applied', v)} />)}</div>
    <div id="mine">{list.map((x) => <GlassCoupon key={x.c} offer={x.o} title={`Mine ${x.c}`} code={x.c} applied={taken === x.c} onApply={async (c) => { log('ask', c); await wait(150); take(c) }} onAppliedChange={(v) => log('mine', v)} />)}</div>
  </div>
}
export function Flips() {
  const [f, set] = useState(false), [k, key] = useState(0), [on, turn] = useState(true); Object.assign(w, { set, key, turn })
  return <div className="flex gap-3">
    <GlassFlipCard aria-label="Own" key={k} id="own" className="h-40 w-60 p-5" front={<><h3>Front</h3><a href="#x">Link</a></>} back={<><p>Back</p><button onClick={() => log('buy', 1)}>Buy</button></>} onFlippedChange={(v) => log('own', v)} />
    {on && <GlassFlipCard aria-label="Mine" id="mine" className="h-40 w-60 p-5" flipped={f} front="Front2" back="Back2" onFlippedChange={(v) => (log('mine', v), set(v))} />}
  </div>
}
export function Fields() {
  const [on, turn] = useState(true), [v, set] = useState<any>({ x: 20, y: 30 }), [ic, setIc] = useState<string | null>('clock'), [sheet, open] = useState(false), [d, setD] = useState<any>(null), [icons, setIcons] = useState(ICONS); Object.assign(w, { turn, set, setIc, open, setD, d, setIcons })
  const body = (n: string) => <div id={n} className="grid gap-3">
    <GlassXYPad aria-label={`${n} pad`} className="w-60" value={v} onValueChange={set} onValueCommit={(x) => log('xy', x)} />
    <GlassDrawingCanvas aria-label={`${n} sheet`} className="h-52 w-[440px]" value={d} onValueChange={(x) => (log('draw', x?.strokes.length ?? 0), setD(x))} />
    <div className="flex gap-3"><GlassIconPicker aria-label={`${n} icon`} icons={icons} value={ic} onValueChange={(x) => (log('icon', x), setIc(x))} /><GlassIconPicker aria-label={`${n} own`} icons={icons} defaultValue="undo" onValueChange={(x) => log('own', x)} /></div>
    <GlassCardInput aria-label={`${n} card`} className="w-80" onValueChange={(c, x) => log('card', `${c.number}|${c.expiry}|${c.cvc}|${x.complete}`)} />
  </div>
  return <>{on && body('page')}<GlassSheet open={sheet} onOpenChange={open}><GlassSheetContent><GlassSheetTitle>Same again</GlassSheetTitle>{body('sheet')}</GlassSheetContent></GlassSheet></>
}
