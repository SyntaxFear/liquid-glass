import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
const steps = [{ value: 'a', label: 'Make an account' }, { value: 'b', label: 'Say where you start', description: 'So that we know your station.' }]
const L = (p: any) => <GlassOnboardingChecklist title="Get ready" steps={steps} defaultValue={['a']} {...p} />
export const Page = () => <div><L className="max-w-md" data-c="" /></div>
export const Small = () => <div><L className="max-w-xs" data-c="" /></div>
export const Mid = () => <div><L className="mx-auto max-w-md" data-c="" /></div>
export const Row = () => <div className="flex"><L className="max-w-md" data-c="" /></div>
export const Cell = () => <div className="grid"><L className="max-w-md" data-c="" /></div>
export const Col = () => <div className="flex flex-col items-start"><L className="max-w-md" data-c="" /></div>
export const Plain = () => <div><L data-c="" /></div>
export const Full = () => <div><L className="w-full max-w-md" data-c="" /></div>
export const In = () => <GlassPanel className="p-5"><L variant="bare" className="max-w-md" data-c="" /></GlassPanel>
