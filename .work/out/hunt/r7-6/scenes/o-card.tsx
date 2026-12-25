import { GlassCard } from '@/components/liquid-glass/glass-card'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
export default function S() { return <div className="flex gap-6 p-6 text-white"><GlassCard className="w-64 p-6"><Checkbox label="Off" checked={false} /></GlassCard><GlassCard className="w-64 p-6 dark:[--glass-surface:#2c2d30]"><Checkbox label="Off" checked={false} /></GlassCard></div> }
