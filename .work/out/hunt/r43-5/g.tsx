import { useState } from 'react'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import Basic from '@/docs/demos/glass-onboarding-checklist-basic'
import Corner from '@/docs/demos/glass-onboarding-checklist-corner'
const W = window as any
const log = (k: string) => (...a: any[]) => { (W[k] ??= []).push(a) }
const steps = [
  { value: 'home', label: 'Say where you start', description: 'So that we know your station.' },
  { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.', action: <GlassSoftButton onClick={() => log('invite')(1)}>Invite</GlassSoftButton> },
  { value: 'plain', label: <b>No more to say</b> }, { value: 'later', label: 'Later', disabled: true, description: 'Not yet' },
]
export function Ends() {
  const [{ k, dismiss, ...o }, set] = useState<any>({}); W.set = set
  return <GlassOnboardingChecklist key={k} id="v" data-x="1" title="Get ready to travel" steps={steps} onValueChange={log('value')} onOpenChange={log('opened')} onDismiss={dismiss ? log('bye') : undefined} {...o} />
}
export function App() {
  const [v, setV] = useState<string[]>(['home']); const [open, setOpen] = useState(true); W.setV = setV
  return <div><GlassOnboardingChecklist readOnly title="T" doneTitle="All done" value={v} open={open} onOpenChange={setOpen} steps={steps.map((s) => (s.value === 'friends' ? { ...s, action: <GlassSoftButton onClick={() => setV((x) => [...x, 'friends'])}>Do it</GlassSoftButton> } : s))} /></div>
}
export const Pics = () => <div className="flex flex-wrap items-start gap-8"><Basic /><Corner /><GlassCard className="p-3"><GlassOnboardingChecklist variant="bare" title="In a card of yours" steps={steps} defaultValue={['home', 'plain']} onDismiss={() => {}} /></GlassCard><GlassOnboardingChecklist title="Folded" steps={steps} defaultOpen={false} level={3} /><GlassOnboardingChecklist title="T" doneTitle="You are ready" steps={steps.slice(0, 2)} defaultValue={['home', 'friends']} readOnly className="w-full max-w-md" /></div>
