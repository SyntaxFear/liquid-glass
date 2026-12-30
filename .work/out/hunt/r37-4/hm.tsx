import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassChart } from '@/components/liquid-glass/glass-chart'
const M = ['Mon', 'Tue', 'Wed'], C = ['9:00', '10:00', '11:00', '12:00'], D = [[4, 12, 30, 8], [9, 28, 22, 30], [2, 6, 18, 5]]
export const Now = () => <GlassHeatmap aria-label="Guests" rows={M} columns={C} data={D} defaultActive={{ row: 1, column: 1 }} />
export const Low = () => <div><div className="h-[1200px]" /><Now /><div className="h-40" /></div>
export const Day = () => <GlassHeatmapDays aria-label="Runs" missing={0} defaultActive="2026-10-14" data={Array.from({ length: 30 }, (_, i) => ({ date: `2026-10-${String(i + 1).padStart(2, '0')}`, value: 5 + (i % 7) }))} />
export const None = () => <GlassHeatmap aria-label="Guests" rows={M} columns={C} data={D} />
