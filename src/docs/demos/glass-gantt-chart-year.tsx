import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'

// A year at a glance: the same chart writes months over it. Without a way to change the tasks it is only read.
export default function Demo() {
  return (
    <GlassGanttChart
      aria-label="The vineyard"
      now="2026-06-18"
      tone="green"
      tasks={[
        { value: 'prune', label: 'Pruning', start: '2026-01-12', end: '2026-03-06' },
        { value: 'tie', label: 'Tying', start: '2026-03-09', end: '2026-04-10', after: 'prune' },
        { value: 'leaves', label: 'Thinning the leaves', start: '2026-05-18', end: '2026-07-24' },
        { value: 'harvest', label: 'Harvest', start: '2026-09-07', end: '2026-10-09', tone: 'purple', description: 'Forty people, and the long table' },
        { value: 'press', label: 'Pressing', start: '2026-09-14', end: '2026-10-30', tone: 'purple' },
        { value: 'wine', label: 'First tasting', start: '2026-12-11', milestone: true, after: 'press', tone: 'pink' },
      ]}
    />
  )
}
