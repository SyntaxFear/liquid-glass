import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const S = ({ children }: any) => <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6"><h1>Morning run</h1>{children}</div>
export const One = () => <S><GlassStopwatch aria-label="Run" /></S>
export const Two = () => <S><GlassPanel className="w-80 p-5"><GlassStopwatch id="task" variant="plain" precision={0} lappable={false} defaultValue={3599000} className="w-full" /></GlassPanel></S>
export const Both = () => <S><GlassStopwatch aria-label="Run" /><GlassPanel className="w-80 p-5"><GlassStopwatch id="task" variant="plain" precision={0} lappable={false} defaultValue={3599000} className="w-full" /></GlassPanel></S>
import { GlassCard } from '@/components/liquid-glass/glass-card'
export const Plain = () => <S><GlassCard className="w-72 p-5"><p className="h-40">Card</p></GlassCard></S>
