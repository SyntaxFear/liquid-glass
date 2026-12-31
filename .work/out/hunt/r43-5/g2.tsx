import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const steps = [{ value: 'home', label: 'Say where you start', description: 'So that we know your station.' }]
const C = () => <GlassOnboardingChecklist variant="bare" title="In a card of yours" steps={steps} />
export const Block = () => <GlassCard className="p-4"><C /></GlassCard>
export const Col = () => <div className="flex flex-col gap-4"><GlassCard className="p-4"><C /></GlassCard></div>
export const ColMid = () => <div className="flex flex-col items-center gap-4"><GlassCard className="p-4"><C /></GlassCard></div>
export const Mid = () => <div className="flex justify-center"><GlassCard className="p-4"><C /></GlassCard></div>
export const GridMid = () => <div className="grid place-items-center"><GlassCard className="p-4"><C /></GlassCard></div>
export const PanelMid = () => <div className="flex justify-center"><GlassPanel className="p-4"><C /></GlassPanel></div>
export const DivMid = () => <div className="flex justify-center"><div className="p-4"><C /></div></div>
export const NewsMid = () => <div className="flex justify-center"><GlassCard className="p-4"><GlassNotificationCenter variant="bare" defaultItems={[{ id: '1', title: 'A' }]} /></GlassCard></div>
export const PlainMid = () => <div className="flex justify-center"><div className="p-4"><GlassOnboardingChecklist title="x" steps={steps} /></div></div>
