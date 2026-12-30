import { useEffect, useState } from 'react'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = window as any; const log = (...a: any[]) => (w.log ??= []).push(a.join(' '))
const first = [{ value: 'a', label: 'Roof', start: '2026-10-12', end: '2026-10-16' }, { value: 'b', label: 'Walls', start: '2026-10-19', end: '2026-10-23', after: 'a' }]
export const Click = () => {
  const [tasks, setTasks] = useState<any[]>(first); const [at, setAt] = useState<string | null>(null); const [tile, setTile] = useState<number | null>(null); const [group, setGroup] = useState<string | null>(null)
  const all = [{ label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] }, { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] }]
  const names = all.flatMap((g) => g.children.map(() => g.label))
  return <div className="flex max-w-3xl flex-col gap-8"><GlassGanttChart aria-label="Plan" tasks={tasks} onTasksChange={setTasks} active={at} onActiveChange={setAt} onClick={() => log('open', at)} />
    <GlassTreemap aria-label="Spent" data={group ? all.find((g) => g.label === group)!.children : all} active={tile} onActiveChange={setTile} onClick={() => { log('tile', tile); if (!group && tile !== null) { setGroup(names[tile]); setTile(null) } }} /><button onClick={() => setGroup(null)}>All of it {group}</button></div>
}
export const Later = () => {
  const [steps, setSteps] = useState<any[]>([]); const [value, setValue] = useState<any>(undefined); const [open, setOpen] = useState(true); const [on, setOn] = useState(true); const [apps, setApps] = useState<any[]>([]); const [at, setAt] = useState(0)
  Object.assign(w, { setSteps, setValue, setOpen, setOn, setApps, setAt })
  return <div className="flex flex-wrap items-start gap-6">{on && <GlassOnboardingChecklist title="Start" steps={steps} value={value} onValueChange={(v) => { log('v', JSON.stringify(v)); setValue(v) }} open={open} onOpenChange={setOpen} onDismiss={() => setOn(false)} />}
    <GlassOnboardingChecklist title="Other" defaultValue={['a']} readOnly steps={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B', description: 'why', action: <GlassSoftButton>Go</GlassSoftButton> }]} />
    <GlassAppSwitcher apps={apps} defaultValue="c" columns={3} onValueChange={(v) => log('app', v)}><GlassSoftButton>All</GlassSoftButton></GlassAppSwitcher><GlassAppSwitcher label="Other apps" size="sm" apps={[{ value: 'z', label: 'Zed' }]} />
    <GlassAnalogClock at={Date.UTC(2026, 0, 1, 0, 0) + at * 6e4} timeZone="UTC" label="Trip" /><GlassAnalogClock variant="bare" size="sm" seconds /></div>
}
export const Settings = () => {
  const [lang, setLang] = useState('en-US')
  const [mail, setMail] = useState('system')
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const rows = <div className="flex flex-col gap-3"><div className="flex items-center justify-between gap-4"><span>Look</span><GlassThemeSwitcher variant="plain" size="sm" onValueChange={(v) => log('theme', v)} /></div><div className="flex items-center justify-between gap-4"><span>Mail</span><GlassThemeSwitcher variant="plain" size="sm" label="Mail look" value={mail} onValueChange={setMail} options={['light', 'dark']} /></div><div className="flex items-center justify-between gap-4"><span>Language</span><GlassLanguageSwitcher variant="plain" size="sm" align="end" languages={['en', 'de', 'pt-BR', 'pt-PT', 'ka', 'ar']} value={lang} onValueChange={(l) => { log('lang', l); setLang(l) }} /></div></div>
  return <div className="flex gap-6 p-10"><GlassPopover><GlassPopoverTrigger>Settings</GlassPopoverTrigger><GlassPopoverContent className="w-80">{rows}</GlassPopoverContent></GlassPopover><GlassSheet side="right"><GlassSheetTrigger>In a sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody>{rows}</GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
