import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
if (typeof window !== 'undefined' && window.name) document.documentElement.style.fontSize = window.name
export const Charts = () => <div className="flex flex-col gap-6"><GlassFunnelChart aria-label="Shop" data={[{ label: 'Visited', value: 12480 }, { label: 'Added to cart', value: 3120 }, { label: 'Bought', value: 960 }]} /><GlassGanttChart aria-label="House" now="2026-10-14" defaultTasks={[{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Walls and windows', start: '2026-10-19', end: '2026-10-23', after: 'a' }]} /></div>
export const Boxes = () => <div className="flex flex-wrap items-start gap-4">{[240, 288, 320, 640].map((w) => <div key={w} data-w={w} style={{ width: w }}><GlassBookingSlots today="2026-10-10" slots={['2026-10-17T09:00', '2026-10-17T09:30', '2026-10-24T09:30']} /></div>)}<div data-w="cal" style={{ width: 240 }}><GlassCalendar defaultValue="2026-10-17" /></div></div>
