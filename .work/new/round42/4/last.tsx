import { useState } from 'react'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
const w = window as any; const log = (s: string) => (w.log ??= []).push(s)
export const Last = () => {
  const [on, setOn] = useState(true); const [active, setActive] = useState<string | null>(null); const [tasks, setTasks] = useState<any[]>([{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Walls', start: '2026-10-19', end: '2026-10-23' }])
  w.on = setOn; w.setTasks = setTasks
  return <div className="flex w-full max-w-xl flex-col gap-5 p-4"><button onClick={() => log('page button')}>Page</button>{on && <>
    <div onClick={() => active && log('open ' + active)}><GlassGanttChart aria-label="Plan" tasks={tasks} active={active} onActiveChange={setActive} onTasksChange={(t) => { log('plan ' + t.map((x: any) => x.start)); setTasks(t) }} /></div>
    <div className="flex gap-4"><GlassXYPad aria-label="Pan" className="h-40 w-40" showValue={false} defaultValue={{ x: 0, y: 0 }} x={{ label: 'Left and right', min: -1, max: 1, step: 0.1 }} y={{ label: 'Low and high', min: -1, max: 1, step: 0.1 }} onValueCommit={(v) => log('pan ' + JSON.stringify(v))} /><GlassXYPad aria-label="Other" className="h-40 w-40" onValueCommit={(v) => log('other ' + JSON.stringify(v))} /></div>
    <GlassTreemap aria-label="Space" height={160} data={[{ label: 'Photos', value: 60 }, { label: 'Mail', value: 30 }, { label: 'Nothing', value: 0 }]} />
    <GlassGradientPicker aria-label="First" /><GlassGradientPicker aria-label="Second" /><GlassCascader aria-label="Where" options={[{ value: 'x', label: 'Ex', children: [{ value: 'y', label: 'Why' }] }]} />
    <GlassActivityFeed aria-label="Feed" items={[{ id: '1', people: [{ name: 'Ana' }], action: 'came', time: Date.now() }]} /></>}</div>
}
