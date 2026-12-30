import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const P = { style: 'percent' } as const
export function Budget() {
  return <GlassPanel className="flex gap-6 p-6">
    <GlassGauge label="Season budget" value={1300} max={1000} format={P} zones={[{ from: 0, label: 'Within', tone: 'green' }, { from: 1000, label: 'Overspent', tone: 'red' }]} showRange />
    <GlassGauge label="Same in pounds" value={1300} max={1000} format={{ style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }} />
    <GlassGauge label="Below" min={10} max={20} value={8} format={P} />
    <GlassGauge label="Full" value={100} format={P} size="sm" tube={false} /><GlassGauge label="Half" value={50} format={P} size="lg" target={80} /><GlassGauge label="Sm" value={1234} format={P} size="sm" /><GlassGauge label="No scale" min={5} max={5} value={5} format={P} /><GlassGauge label="None" value={null} format={P} showRange />
  </GlassPanel>
}
