import { useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
export const S = () => { const [t, set] = useState<any[]>([{ value: 'a', label: 'Print', from: '2026-12-05', to: '2026-12-10' }, { value: 'b', label: 'Bind', from: '2026-12-01', to: '2026-12-30' }].map((x: any) => ({ ...x, start: x.from, end: x.to }))); const [f] = useState(() => ({ n: 0 })); (window as any).tasks = t
  return <main className="p-4"><div id="box" className="w-[700px] origin-top-left"><GlassGanttChart aria-label="Plan" tasks={t as any} {...({ onTasksChange: set, onTaskChange: (x: any) => { f.n++; (window as any).got = x } } as any)} /></div></main> }
