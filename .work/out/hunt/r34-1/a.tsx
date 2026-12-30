import { useState } from 'react'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const w = (typeof window === 'undefined' ? {} : window) as any
w.said = []
const say = (k: string) => (...a: any[]) => void w.said.push([k, ...a])

export const EqUsage = () => <GlassEqualizer aria-label="Equalizer" onValueChange={say('v')} onValueCommit={say('c')} />
export function EqControlled() {
  const [v, set] = useState([1, 2])
  return <GlassEqualizer aria-label="E" className="w-60" bands={['Bass', { label: 'Mid', detail: 'range' }, 'Top']} value={v} defaultValue={[3, 3, 3]} onValueChange={(n) => (say('v')(n), set(n))} onValueCommit={say('c')} />
}
export const EqMin = () => <GlassEqualizer aria-label="Shares" min={10} max={50} step={5} bands={['a', 'b']} unit="percent" color="tomato" onValueCommit={say('c')} defaultValue={[20]} />
export const EqForm = () => (
  <>
    <form id="far" onSubmit={(e) => { e.preventDefault(); w.sent = [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&') }}><button>Send</button><button type="reset">Reset</button></form>
    <GlassEqualizer aria-label="x" form="far" name="gain" bands={['a', 'b', 'c']} defaultValue={[1, 0, -4]} />
    <GlassField name="sound"><GlassFieldLabel>Sound</GlassFieldLabel><GlassEqualizer bands={['a', 'b']} readOnly defaultValue={[2, 3]} onValueChange={say('ro')} /><GlassFieldHint>How it sounds</GlassFieldHint></GlassField>
  </>
)
export const EqDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassEqualizer aria-label="e" onValueCommit={say('c')} /></GlassDialogContent></GlassDialog>
export const EqDe = () => <div lang="de"><GlassEqualizer aria-label="e" locale="de" step={0.5} defaultValue={[2.5, -1.5]} /></div>
export const EqTall = () => <div className="flex h-96 gap-4"><GlassEqualizer aria-label="e" className="h-full w-40" /><GlassEqualizer aria-label="f" className="flex-1" showValue={false} /></div>

export function CpUsage() {
  return <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2027-01-31" onApply={(code) => (say('apply')(code), w.answer?.())} onAppliedChange={say('on')} />
}
export function CpKept() {
  const [on, set] = useState(false)
  w.setOn = set
  return <GlassCoupon offer="Free delivery" title="T" code="X" applied={on} onAppliedChange={(v) => (say('on')(v), set(v))} onApply={() => new Promise((d) => setTimeout(d, 600))} pendingLabel="Prüfen" successLabel="Drin" applyLabel="Nehmen" errorLabel="Nein" copyLabel="Kopieren" copiedLabel="Kopiert" expiresLabel={(d) => `Bis ${d}`} expires="2099-03-05" locale="de" className="w-80 rounded-[10px]" id="c" />
}
export const CpNarrow = () => <div className="flex gap-3"><div className="w-[398px]"><GlassCoupon offer="A" title="narrow" code="AAAA" onApply={() => {}} /></div><div className="w-[402px]"><GlassCoupon offer="A" title="wide" code="AAAA" onApply={() => {}} /></div></div>
export const CpDef = () => <GlassCoupon offer="A" title="B" code="Q" defaultApplied onApply={say('apply')} />
export const CpRead = () => <GlassCoupon offer="A" title="B" />
export const CpCart = () => <GlassCard className="w-80 p-5"><GlassCoupon offer="$5 off" title="Autumn" code="LEAVES5" expires={new Date().toLocaleDateString('sv')} onApply={() => false} /></GlassCard>
export const CpNoCode = () => <GlassCoupon offer="A" title="B" onApply={(c) => say('apply')(c)} />
