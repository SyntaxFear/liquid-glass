import { useEffect, useRef, useState } from 'react'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const w = window as any
const log = (...a: any[]) => (w.log ??= []).push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const plan: GlassGanttTask[] = [
  { value: 'brief', label: 'Brief', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Ana' },
  { value: 'design', label: 'Design', start: '2026-10-12', end: '2026-10-23', progress: 40, after: 'brief' },
  { value: 'build', label: 'Build the site', start: '2026-10-26', end: '2026-11-13', after: 'design', tone: 'orange' },
  { value: 'launch', label: 'Launch', start: '2026-11-16', milestone: true, after: 'build' }]
const people = ['Ana Beridze', 'Kwame Mensah', 'Yuki Ono', 'Priya Raman', 'Jonas Weber']
const T0 = Date.now()
const entry = (i: number): GlassActivityEntry => ({ id: `e${i}`, people: [{ name: people[Math.abs(i) % 5] }], action: ['moved Design', 'commented on Build', 'uploaded a file'][Math.abs(i) % 3], time: T0 + i * 36e5, unread: i > 2 })
const tree: any = { Clients: ['Alder', 'Harbour'], Harbour: ['Contracts', 'Photos'], Internal: ['Brand'] }
const folder = (n: string) => ({ value: n, label: n, children: tree[n] && [] })
export const Team = () => {
  const [tasks, setTasks] = useState<GlassGanttTask[]>([]); const [active, setActive] = useState<string | null>(null)
  const [items, setItems] = useState<GlassActivityEntry[]>([]); const [done, setDone] = useState<string[]>([]); const [gone, setGone] = useState(false)
  const [year, setYear] = useState('q1'); const [spent, setSpent] = useState<any[]>([])
  const [edit, setEdit] = useState(false); const [cover, setCover] = useState('linear-gradient(90deg, #ff2d55, #6155f5)'); const [focal, setFocal] = useState({ x: 50, y: 50 }); const [where, setWhere] = useState<string[] | null>(['Clients', 'Harbour', 'Photos'])
  const db = useRef(plan); const refuse = useRef(true); const loads = useRef(0)
  useEffect(() => { void wait(1000).then(() => { setTasks(db.current); setItems([2, 1, 0, -20, -30, -31].map(entry)); setDone(['photo']) }) }, [])
  useEffect(() => { let on = true; setSpent([]); void wait(700).then(() => on && setSpent(year === 'q1' ? [{ label: 'People', children: [{ label: 'Design', value: 4200 }, { label: 'Code', value: 7800 }] }, { label: 'Tools', children: [{ label: 'Hosting', value: 640 }, { label: 'Fonts', value: 220 }] }] : [{ label: 'People', children: [{ label: 'Design', value: 1200 }, { label: 'Code', value: 9800 }, { label: 'Words', value: 900 }] }, { label: 'Tools', children: [{ label: 'Hosting', value: 1640 }] }])); return () => void (on = false) }, [year])
  w.arrive = () => setItems((all) => [{ ...entry(9), id: `n${all.length}`, time: Date.now() }, ...all]); w.finish = (s: string) => setDone((d) => [...d, s]); w.setTasks = setTasks
  const save = async (next: GlassGanttTask[]) => { log('save', next.map((t) => `${t.value}:${t.start}/${t.end ?? ''}`).join(',')); const was = tasks; setTasks(next); await wait(1000); if (refuse.current) { refuse.current = false; setTasks(was); toast('Could not save the plan') } }
  return (
    <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassNavbar className="sticky top-3 z-40 mx-3 mt-3"><GlassNavbarBrand href="#">Studio</GlassNavbarBrand><GlassNavbarActions><GlassAppSwitcher variant="plain" align="end" defaultValue="plan" apps={[{ value: 'plan', label: 'Plan', color: '#1e6ef4' }, { value: 'mail', label: 'Mail', color: '#168529', href: '#mail' }, { value: 'docs', label: 'Documents and files', color: '#b45309', href: '#docs' }, { value: 'off', label: 'Billing', disabled: true }]} onValueChange={(v) => log('app', v)}><GlassSoftButton asChild><a href="#all">All apps</a></GlassSoftButton></GlassAppSwitcher></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto max-w-6xl px-4 pt-4 pb-24">
        <GlassPageHeader className="top-20" title="Harbour Museum" description="A new site by the end of the year." actions={<GlassSoftButton size="lg" variant="solid" onClick={() => setEdit(true)}>Edit project</GlassSoftButton>} />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="flex min-w-0 flex-col gap-6">
            <GlassPanel className="p-5"><h2 className="mb-3 text-[17px] font-semibold">Plan</h2><GlassGanttChart aria-label="Plan" tasks={tasks} onTasksChange={save} onTaskChange={(t, was) => log('one', t.value, was.start, t.start)} active={active} onActiveChange={setActive} now="2026-10-20" empty="Loading the plan" /></GlassPanel>
            <GlassPanel className="p-5"><div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[17px] font-semibold">Spent</h2><GlassTabs size="sm" aria-label="Quarter" value={year} onValueChange={setYear} options={[{ value: 'q1', label: 'Q1' }, { value: 'q2', label: 'Q2' }]} /></div><GlassTreemap aria-label="Spent" data={spent} height={260} valueLabel="Spent" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} empty="Loading" /></GlassPanel>
          </div>
          <aside className="flex min-w-0 flex-col gap-6">
            {!gone && <GlassOnboardingChecklist className="w-full" title="Get started" doneTitle="All set" value={done} onValueChange={(v) => { log('steps', v); setDone(v) }} onDismiss={() => setGone(true)} steps={[{ value: 'photo', label: 'Add your photo', description: 'So that people know you.' }, { value: 'team', label: 'Bring your team', description: 'They see the plan.', action: <GlassSoftButton onClick={async () => { await wait(600); w.finish('team') }}>Invite</GlassSoftButton> }, { value: 'cover', label: 'Choose a cover', description: 'One look for the project.', action: <GlassSoftButton onClick={() => setEdit(true)}>Choose</GlassSoftButton> }]} />}
            <GlassPanel className="p-5"><h2 className="mb-3 text-[17px] font-semibold">Activity</h2><GlassActivityFeed aria-label="Activity" size="sm" hold items={items} onLoadMore={async () => { await wait(700); if (loads.current++ === 0) throw new Error('offline'); setItems((all) => [...all, ...[-50, -51, -60].map(entry)]) }} /></GlassPanel>
          </aside>
        </div>
      </main>
      <GlassDialog open={edit} onOpenChange={setEdit}><GlassDialogContent className="max-h-[85dvh] overflow-y-auto"><GlassDialogTitle>Edit project</GlassDialogTitle>
        <GlassForm onSubmit={async (v: any) => { log('form', v); await wait(800); if (v.name === 'Taken') return { name: 'That name is taken.' }; if (!done.includes('cover')) setDone((d) => [...d, 'cover']); setEdit(false); toast('Saved') }}>
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue="Harbour Museum" className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField>
          <GlassField name="folder"><GlassFieldLabel>Folder</GlassFieldLabel><GlassCascader className="w-full" required options={['Clients', 'Internal', 'Templates'].map(folder)} loadChildren={async ({ value }) => { log('load', value); await wait(600); return tree[value].map(folder) }} value={where} onValueChange={setWhere} /><GlassFieldError match="valueMissing">Choose a folder.</GlassFieldError></GlassField>
          <GlassField name="cover"><GlassFieldLabel>Cover</GlassFieldLabel><GlassGradientPicker className="w-full" value={cover} onValueChange={setCover} onValueCommit={(v) => log('cover', v)} presets={['linear-gradient(45deg, #34c759, #00c3d0)']} /></GlassField>
          <GlassField><GlassFieldLabel>Focal point</GlassFieldLabel><GlassXYPad className="w-full" value={focal} onValueChange={setFocal} onValueCommit={(v) => log('focal', v)} x={{ label: 'Across', name: 'fx' }} y={{ label: 'Up', name: 'fy' }} /></GlassField>
          <GlassFormMessage /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Save</GlassFormSubmit></GlassDialogFooter>
        </GlassForm></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
