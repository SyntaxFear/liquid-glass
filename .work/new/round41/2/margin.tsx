import { GlassTreeTable } from '@/components/liquid-glass/glass-tree-table'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassResultPage } from '@/components/liquid-glass/glass-result-page'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const Parts = ({ c }: { c: string }) => <div className="space-y-3">
  <div data-ref="" className={c}>plain</div>
  <GlassTreeTable aria-label="T" columns={[{ accessor: 'name', header: 'Name' }]} data={[{ id: 'a', name: 'A' }]} className={c} />
  <GlassLeaderboard items={[{ id: 'a', name: 'Ana', score: 3 }]} className={c} />
  <GlassWordCloud aria-label="W" height={90} data={[{ label: 'quiet', value: 4 }]} className={c} />
  <GlassResultPage size="md" title="Paid" className={c} />
</div>
export const Out = () => <Parts c="-mx-4 md:mx-0" />
export const Later = () => <Parts c="md:mx-8" />
export const Both = () => <Parts c="mx-4 md:mx-0" />
export const Middle = () => <div><div data-ref="" className="mx-4 max-w-md md:mx-auto">plain</div><GlassTimeZonePicker aria-label="Z" className="mx-4 max-w-md md:mx-auto" /><GlassInput aria-label="I" className="mx-4 max-w-md md:mx-auto" /></div>
void GlassChart
