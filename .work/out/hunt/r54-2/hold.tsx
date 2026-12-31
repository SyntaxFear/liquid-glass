import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
export function Two() { return <GlassPanel className="m-6 flex w-80 flex-col gap-4 p-5"><GlassHoldButton variant="soft" size="lg" pendingLabel="Withdrawing" onConfirm={() => wait(900)}>Hold to withdraw</GlassHoldButton><GlassHoldButton pendingLabel="Withdrawing" resetAfter={1500} onConfirm={() => wait(900)}>Hold to withdraw</GlassHoldButton></GlassPanel> }
