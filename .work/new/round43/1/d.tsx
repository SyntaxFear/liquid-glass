import { useRef, useState } from 'react'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassFollowButton, createToggleController } from '@/components/liquid-glass/glass-follow-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import A1 from '@/docs/demos/glass-coupon-basic'
import A2 from '@/docs/demos/glass-coupon-glass'
import B1 from '@/docs/demos/glass-follow-button-basic'
import B2 from '@/docs/demos/glass-follow-button-people'
import B3 from '@/docs/demos/glass-follow-button-words'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const useP = () => { const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); return p }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
W.wait = wait
export const Demos = () => <main className="flex flex-col items-center gap-10 p-4"><A1 /><A2 /><B1 /><B2 /><B3 /></main>
export const Cou = () => { const p = useP(); return <main className="p-4"><GlassCoupon key={p.k} id="k" offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2027-01-31" onApply={(c) => { log('apply', c); return W.answer?.() }} onAppliedChange={(a) => log('applied', a)} {...p} /></main> }
export const CouKept = () => { const [a, set] = useState(false); return <main className="p-4"><GlassCoupon id="k" offer="5" title="Kept" applied={a} onAppliedChange={(x) => { log(x); set(x) }} onApply={async () => { await wait(200) }} /><button onClick={() => set(false)}>undo</button></main> }
const c = createToggleController(); W.c = c
export const Fol = () => { const p = useP(); const ref = useRef<HTMLButtonElement>(null); W.ref = ref; return <main className="p-4"><button>x</button><GlassFollowButton key={p.k} id="k" ref={ref} controller={c} aria-label="Follow Ana" onPressedChange={(v, d) => { log(v); if (W.cancel) d.cancel(); return W.answer?.() }} onPressError={(e: any) => log('err', String(e))} {...p} /></main> }
export const Pics = () => <main className="flex flex-col items-center gap-5 p-4">
  <GlassCoupon offer="Versandkostenfrei" title="Ab 50 €" description="Nicht für Gutscheine" code="SOMMERSCHLUSSVERKAUF-2026-HIRSCH" expires="2026-12-31" expiresLabel={(d) => `Bis ${d}`} locale="de" applyLabel="Einlösen" onApply={() => {}} className="max-w-md" />
  <GlassCoupon offer={<>-15<small>%</small></>} title="Gone" expires="2020-02-29" code="OLD" onApply={() => {}} className="max-w-md" />
  <GlassCoupon variant="glass" offer="€5" title="Taken already" defaultApplied code="FIVE" onApply={() => {}} className="w-60 rounded-2xl" />
  <GlassPanel className="flex flex-wrap gap-3 p-4">{(['blue', 'neutral', 'green', 'orange', 'red'] as const).map((t, i) => <GlassFollowButton key={t} variant="soft" tone={t} iconOnly={i > 2} size={(['sm', 'md', 'lg'] as const)[i % 3]} />)}<GlassFollowButton variant="soft" defaultPressed /></GlassPanel>
  <div className="flex flex-wrap gap-3">{(['blue', 'neutral', 'green', 'orange', 'red'] as const).map((t, i) => <GlassFollowButton key={t} tone={t} iconOnly={i > 2} size={(['sm', 'md', 'lg'] as const)[i % 3]} />)}<GlassFollowButton defaultPressed surface="frosted" /><GlassFollowButton disabled /><GlassFollowButton disabled defaultPressed iconOnly /></div>
</main>
