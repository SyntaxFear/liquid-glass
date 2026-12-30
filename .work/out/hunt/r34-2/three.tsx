import { useState } from 'react'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v?: any) => void (w['L_' + name] = [...(w['L_' + name] ?? []), v])
const I = [{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', description: 'Black', price: 89.5 }]
export const Slips = () => (
  <div className="flex flex-wrap items-start gap-4">
    <GlassReceipt id="r1" data-x="1" title="North & Pine" details={[{ label: 'Order', value: 'NP-20417', copy: true }, { label: 'Card', value: <b>4242</b>, copy: 'full 4242' }]} items={I} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa ending 4242', amount: 142 }]} code="https://northandpine.example/r/20417">Thank you.</GlassReceipt>
    <GlassReceipt id="r2" title="Zwei" locale="de" currency="EUR" total={99.9} format={{ minimumFractionDigits: 0 }} items={[{ id: 'a', title: 'Was', price: null }, { id: 'b', title: 'Halb', price: 3.33, quantity: 1.5 }]} adjustments={[{ label: 'Rabatt', amount: -5 }, { label: 'Lieferung', amount: 'Free' }, { label: 'Steuer', amount: null }]} labels={{ subtotal: 'Zwischensumme', total: 'Summe', item: 'Ding', amount: 'Betrag', noAmount: 'Kein Betrag', copy: 'Kopieren', code: 'Code' }} code="x" className="w-60" prints={false} />
    <GlassReceipt id="r3" variant="bare" title="Bare" currency="JPY" items={[{ id: 'a', title: 'A', price: 0.1, quantity: 3 }, { id: 'b', title: 'B', price: 1200 }]} />
  </div>
)
export const Hidden = () => { const [on, set] = useState(true); w.show = set; return <div hidden={!on}><GlassReceipt id="r1" title="T" items={I} /></div> }
const S = (n: any) => [{ value: 'home', label: 'Say where you start', description: 'So that we know your station.' }, { value: 'plain', label: 'Nothing more' }, { value: 'friends', label: 'Bring your friends', description: 'They see the plan.', action: <GlassSoftButton onClick={n}>Invite</GlassSoftButton> }, { value: 'late', label: 'Later', description: 'Not yet', disabled: true }]
export const Steps = () => {
  const [v, set] = useState<string[]>(['plain']); w.set = set
  return <div><h1>Page</h1><GlassOnboardingChecklist id="o" data-x="1" title="Get ready" doneTitle="All set" value={v} onValueChange={(x) => { log('v')(x); set(x) }} onOpenChange={log('open')} onDismiss={() => log('dis')('x')} dismissLabel="Weg" progressLabel={(d, t) => `${d} von ${t}`} level={3} className="w-96" steps={S(() => set((x) => [...x, 'friends']))} /></div>
}
export const StepsMore = () => <div className="flex flex-wrap items-start gap-6"><GlassOnboardingChecklist title="Own" defaultValue={['home']} defaultOpen={false} steps={S(() => {})} /><GlassOnboardingChecklist title="App" readOnly value={['home']} doneLabel="Fertig" variant="bare" steps={S(() => {})} />
  <GlassDialog><GlassDialogTrigger>Slip</GlassDialogTrigger><GlassDialogContent aria-label="Receipt"><GlassReceipt variant="bare" title="Café" items={I} className="w-full" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></div>
export const Asked = () => { const [v, set] = useState<string[]>([]); return <GlassOnboardingChecklist title="Go" value={v} onValueChange={set} steps={[{ value: 'a', label: 'First', description: 'd', action: <GlassDialog><GlassDialogTrigger>Ask</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sure</GlassDialogTitle><button onClick={() => set(['a'])}>yes</button><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog> }, { value: 'b', label: 'Second', description: 'd2', action: <GlassSoftButton>Two</GlassSoftButton> }]} /> }
void GlassTabs
