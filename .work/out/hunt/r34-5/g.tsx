import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
const w = (typeof window === 'undefined' ? {} : window) as any
export const Refuse = () => <GlassLockScreen locked onLockedChange={(v) => { w.n = (w.n ?? 0) + 1 }} />
