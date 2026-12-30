import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
const G = 'relative isolate p-6 bg-[linear-gradient(160deg,#8ec5ff,#ffd6a5_45%,#ff8fab)]'
export const Alone = () => <div className={G}><GlassFlipClock size="sm" seconds /></div>
export const InCard = () => <div className={G}><GlassCard className="p-4"><GlassFlipClock size="sm" seconds /></GlassCard></div>
export const Beside = () => <div className={G + ' flex gap-6'}><GlassFlipClock size="sm" seconds /><GlassButton>Beside</GlassButton><GlassCard className="p-6">Card</GlassCard></div>
export const Under = () => <div className={G}><GlassFlipClock size="sm" seconds /><GlassButton className="absolute! top-6 left-6">Over it</GlassButton></div>
