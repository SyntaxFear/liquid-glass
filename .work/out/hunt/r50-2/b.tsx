import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
const W = () => window as any
const log = (k: string, v: any) => void ((W().log ??= {})[k] ??= []).push(v)
export { GlassSelect as _s, GlassAddressInput as _a }

export const Kb = () => (
  <div className="flex w-80 flex-col gap-3">
    <form onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].join('&')) }}>
      <GlassInput name="mail" type="email" aria-label="Mail" /><GlassInput name="who" aria-label="Who" onKeyDown={(e) => { if (e.key === '1') e.preventDefault() }} /><GlassButton type="submit">Send it</GlassButton>
    </form>
    <GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassInput aria-label="In pop" /></GlassPopoverContent></GlassPopover>
    <GlassDialog><GlassDialogTrigger>Dia</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><GlassInput aria-label="In dia" /><GlassVirtualKeyboard id="kd" /></GlassDialogContent></GlassDialog>
    <GlassVirtualKeyboard id="k" extra={['@', '.com']} labels={{ enter: 'Send' }} className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" />
  </div>
)
export function Plan() {
  const [tasks, setTasks] = useState([
    { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-16', progress: 60 },
    { value: 'walls', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'roof' },
  ])
  return <><GlassGanttChart aria-label="The house" tasks={tasks} onTasksChange={setTasks} /><output id="t">{JSON.stringify(tasks)}</output></>
}
export function PlanSet() {
  const [active, set] = useState<string | null>(null)
  const plan: GlassGanttTask[] = [
    { value: 'a', label: 'Design', start: '2026-10-12', end: '2026-10-16', progress: 100, description: 'With Tom' },
    { value: 'b', label: 'Build', start: '2026-10-19', end: '2026-10-30', after: ['a'], tone: 'green' },
    { value: 'c', label: 'Test', start: '2026-10-31T09:00', end: '2026-10-31T13:00', after: 'b', locked: true },
    { value: 'd', label: 'Launch', start: '2026-11-06', milestone: true, after: 'c' },
  ]
  return (
    <div className="flex flex-col gap-6">
      <div onClick={() => log('open', active)} id="read"><GlassGanttChart aria-label="Read" tasks={plan} active={active} onActiveChange={(v) => { log('act', v); set(v) }} now="2026-10-20" color="#a030c0" locale="de" /></div>
      <div id="mv"><GlassGanttChart aria-label="Move" defaultTasks={plan} onTaskChange={(t, was) => log('task', `${t.value} ${was.start}>${t.start} ${t.end}`)} /></div>
      <GlassGanttChart aria-label="RO" readOnly defaultTasks={plan} onTaskChange={() => log('ro', 1)} tone="orange" />
      <GlassGanttChart aria-label="None" tasks={[]} empty="No plan yet" />
    </div>
  )
}
const STEPS = [
  { value: 'home', label: 'Say where you start', description: 'So that we know your station.' },
  { value: 'friends', label: 'Bring your friends', description: 'They see the plan and can add to it.' },
  { value: 'photo', label: 'Only a line' },
  { value: 'pay', label: 'Add a card', description: 'Later', disabled: true },
]
export function Board() {
  const [value, set] = useState<string[]>([])
  const [gone, go] = useState(false)
  const steps = STEPS.map((s) => s.value === 'friends' ? { ...s, action: <GlassSoftButton onClick={() => { log('invite', 1); set((v) => [...v, 'friends']) }}>Invite</GlassSoftButton> } : s)
  return (
    <div className="flex max-w-md flex-col gap-5">
      <GlassOnboardingChecklist title="Get ready to travel" doneTitle="All set" value={value} onValueChange={(v) => { log('v', v); set(v) }} steps={steps} level={3} id="one" />
      <GlassButton onClick={() => set(['home', 'friends', 'photo', 'pay'])}>All</GlassButton>
      {!gone && <GlassOnboardingChecklist variant="glass" title="Glass" readOnly defaultValue={['home']} defaultOpen={false} onOpenChange={(o) => log('o', o)} onDismiss={() => go(true)} dismissLabel="Enough" progressLabel={(d, t) => `${d} von ${t}`} doneLabel="Fertig" steps={steps} id="two" className="w-80" />}
      <GlassOnboardingChecklist title="Own" steps={STEPS} id="three" />
    </div>
  )
}
const TEAM = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
  { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'kim', label: 'Kim Lee' }, { value: 'bo', label: 'Bo Ek', disabled: true }] },
  { value: 'lena', label: 'Lena Vogt', description: 'Garden' },
] }]
export function Org() {
  const [who, set] = useState<string | null>(null)
  return <div className="flex flex-col gap-8"><GlassOrgChart aria-label="The house" items={TEAM} value={who} onValueChange={(v) => { log('v', v); set(v) }} onExpandedChange={(e) => log('e', e.join())} defaultExpanded={['ana']} />
    <GlassOrgChart aria-label="Off" items={TEAM} disabled /><GlassOrgChart aria-label="None" items={[]} empty="No one yet" /></div>
}
const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }, { label: 'Zero', value: 0 }, { label: 'Out', children: [{ label: 'x', value: 10 }, { label: 'y', value: 20 }] }] },
]
export function Tree() {
  const [active, set] = useState<number | null>(null)
  const [n, more] = useState(100)
  return <div className="flex flex-col gap-5"><div id="g"><GlassTreemap aria-label="Spent in October" data={spent} valueLabel="Spent" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></div>
    <div id="f" onClick={() => log('open', active)}><GlassTreemap aria-label="Flat" height={200} data={[{ label: 'A', value: n }, { label: 'B', value: 50, color: '#cc0000' }, { label: 'C', value: 25 }]} tone="green" active={active} onActiveChange={(i) => { log('act', i); set(i) }} ofAllLabel="Vom Ganzen" locale="de" format={(v) => `${v} GB`} /></div>
    <GlassButton onClick={() => more(10)}>New</GlassButton><GlassTreemap aria-label="None" data={[{ label: 'x', value: -3 }]} empty="Nothing spent" /></div>
}
