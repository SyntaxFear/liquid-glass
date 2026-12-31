import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import Year from '@/docs/demos/glass-gantt-chart-year'
const Q = ({ end, w }: { end: string; w: number }) => <div style={{ width: w }} data-q={`${end} ${w}`}><GlassGanttChart now="2026-02-01" tasks={[{ value: 'a', label: 'Design', start: '2026-01-12', end: '2026-02-06' }, { value: 'b', label: 'Build', start: '2026-02-09', end, after: 'a' }]} /></div>
export const All = () => <div className="flex flex-col gap-6"><div data-q="year" className="w-[1240px]"><Year /></div>{[600, 700, 900].map((w) => <Q key={w} w={w} end="2026-04-10" />)}<Q w={600} end="2026-03-20" /><Q w={358} end="2026-02-27" /><Q w={900} end="2026-07-31" /></div>
