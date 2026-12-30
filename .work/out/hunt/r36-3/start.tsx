import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const Both = ({ c = '' }) => <div className={`w-[620px] ${c}`} data-w={c}><GlassTransferList aria-label="t" options={[]} empty={<p>Nothing at all</p>} className="h-40" /><GlassTransferList aria-label="t2" options={[{ value: 'a', label: 'A' }]} className="h-40" />
  <GlassRadarChart aria-label="r" data={[]} x="m" series={[{ key: 'a' as never }]} height={90} /><GlassRadarChart aria-label="r2" data={[]} x="m" series={[{ key: 'a' as never }]} height={90} empty={<div>Nobody has voted <GlassButton>Vote</GlassButton></div>} /></div>
export const Scene = () => <div className="flex gap-6"><Both /><Both c="text-center" /></div>
