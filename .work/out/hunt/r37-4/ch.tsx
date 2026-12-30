import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
export const Cloud = () => <GlassWordCloud aria-label="Words" defaultActive={0} data={[{ label: 'Charcoal', value: 40 }, { label: 'Tango', value: 25 }, { label: 'Ink', value: 15 }]} />
export const Tree = () => <GlassTreemap aria-label="Parts" defaultActive={0} data={[{ name: 'Drawing', value: 40 }, { name: 'Dance', value: 25 }, { name: 'Clay', value: 15 }] as never} />
export const Funnel = () => <GlassFunnelChart aria-label="Steps" defaultActive={0} data={[{ label: 'Seen', value: 40 }, { label: 'Tried', value: 25 }, { label: 'Joined', value: 15 }] as never} />
export const Day = () => <GlassHeatmapDays aria-label="Runs" missing={0} defaultActive="2026-10-14" data={Array.from({ length: 30 }, (_, i) => ({ date: `2026-10-${String(i + 1).padStart(2, '0')}`, value: 5 + (i % 7) }))} />
