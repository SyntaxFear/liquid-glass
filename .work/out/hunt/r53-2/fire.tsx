import { useEffect, useState } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogContent } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const dot = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
const MAP = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#dfe8d8"/><path d="M0 500 C300 420 500 620 1200 480 V560 C500 700 300 500 0 580z" fill="#7fb2d9"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 140} 0 L${i * 130 + 60} 800" stroke="#fff" stroke-width="14"/><text x="${i * 140 + 24}" y="${90 + i * 40}" font-size="22" font-family="Arial" fill="#333">Hydrant ${i + 1}</text><circle cx="${i * 140 + 10}" cy="${84 + i * 40}" r="8" fill="#c0262d"/>`).join('')}</svg>`)
const STATIONS = [{ value: 'harbour', name: 'Harbour', detail: '24 on duty' }, { value: 'north', name: 'North Hill', detail: '9 on duty' }, { value: 'air', name: 'Airfield', detail: 'No connection' }]
const APPS = [{ value: 'board', label: 'Board', icon: dot, color: '#df2530' }, { value: 'rota', label: 'Rota', icon: dot, color: '#1e6ef4' }, { value: 'stock', label: 'Stock', icon: dot, color: '#168529' }, { value: 'archive', label: 'Archive', href: '#archive' }]
type Alarm = { id: string; what: string; where: string; at: number; out: boolean }
const page = 'min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white'

export function Station() {
  const [view, setView] = useState('Board'), [dark, setDark] = useState(false), [station, setStation] = useState('harbour'), [app, setApp] = useState('board')
  const [alarms, setAlarms] = useState<Alarm[]>([]), [open, setOpen] = useState<string | null>(null), [keys, setKeys] = useState<Record<string, string>>({ 'Turn out': 'alt+o', Drill: 'mod+shift+d', Theme: '' })
  const [drill, setDrill] = useState(false), [laps, setLaps] = useState<number[]>([]), [runs, setRuns] = useState<{ ms: number; laps: number[] }[]>([]), [spent, setSpent] = useState(0), [running, setRunning] = useState(false)
  const [water, setWater] = useState<number | null>(1800), [tape, setTape] = useState<string[]>([]), [sum, setSum] = useState(false), [sent, setSent] = useState<null | 'pending' | 'error' | 'done'>(null)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  w.alarm = (id: string, what: string, where: string, loud = true) => { setAlarms((a) => [{ id, what, where, at: Date.now(), out: false }, ...a]); if (loud) setOpen(id) }
  w.over = (id: string) => setAlarms((a) => a.filter((x) => x.id !== id))
  const out = (id?: string) => { if (!id) return void toast('No alarm to turn out to'); say('out', id); setAlarms((a) => a.map((x) => (x.id === id ? { ...x, out: true } : x))); setOpen(null) }
  useShortcut(keys['Turn out'], () => out(alarms.find((a) => !a.out)?.id)); useShortcut(keys.Drill, () => setDrill(true)); useShortcut(keys.Theme, () => setDark((d) => !d))
  const report = async () => { setSent('pending'); await wait(900); setSent(runs.length > 1 ? 'done' : 'error') }
  const activities: GlassActivity[] = alarms.map((a) => ({ id: a.id, label: `${a.what}, ${a.where}`, leading: dot, trailing: a.out ? 'On the way' : a.where, content: <>
    <GlassPopoverTitle>{a.what}</GlassPopoverTitle><GlassPopoverDescription>{a.where}. Two engines.</GlassPopoverDescription>
    <GlassStopwatch variant="plain" size="sm" precision={0} lappable={false} defaultRunning defaultValue={Date.now() - a.at} aria-label="Since the alarm" className="w-full" onRunningChange={(r, ms) => say('since', r, Math.round(ms / 1000))} />
    <div className="mt-3 grid grid-cols-2 gap-2"><GlassSoftButton size="lg" variant="solid" disabled={a.out} onClick={() => out(a.id)}>Turn out</GlassSoftButton><GlassSoftButton size="lg" onClick={() => w.over(a.id)}>Over</GlassSoftButton></div></> }))
  const name = STATIONS.find((s) => s.value === station)!.name
  return <div className={page}><GlassToaster />
    <GlassNavbar><GlassNavbarBrand href="#main">Watch</GlassNavbarBrand>
      <GlassNavbarLinks aria-label="Watch">{['Board', 'Drills', 'Settings'].map((n) => <GlassNavbarLink key={n} href="#main" current={view === n} onClick={(e) => (e.preventDefault(), setView(n))}>{n}</GlassNavbarLink>)}</GlassNavbarLinks>
      <GlassNavbarActions><GlassWorkspaceSwitcher variant="plain" compact workspaces={STATIONS} value={station} onAdd={() => toast('Ask the office')} addLabel="New station" label="Station" onValueChange={async (v) => { await wait(500); if (v === 'air') { toast('The airfield does not answer'); throw new Error('no line') } setStation(v) }} />
        <GlassAppSwitcher variant="plain" align="end" apps={APPS} value={app} onValueChange={(v) => { say('app', v); setApp(v) }}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher><GlassNavbarAction onClick={() => setDrill(true)}>Drill</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <GlassDynamicIsland className="fixed inset-x-0 top-20 z-40" size="lg" activities={activities} expanded={open} onExpandedChange={(id) => { say('open', id); setOpen(id) }} />
    <main id="main" className="mx-auto max-w-5xl px-4 pb-24">
      <GlassPageHeader className="top-20" title={view === 'Board' ? name : view} description={view === 'Board' ? STATIONS.find((s) => s.value === station)!.detail : undefined} actions={<GlassSoftButton size="lg" onClick={() => setDark(!dark)}>{dark ? 'Day' : 'Night'}</GlassSoftButton>} />
      {view === 'Board' && <div className="grid gap-6 md:grid-cols-[1fr_auto]"><GlassMagnifier key={station} className="aspect-[3/2] w-full" zoom={3} label="Magnify the map"><img src={MAP} alt="Streets and hydrants" className="size-full object-cover" /></GlassMagnifier>
        <div className="flex flex-wrap justify-center gap-6 md:flex-col"><GlassAnalogClock seconds label="Here" /><GlassAnalogClock label="Last alarm" size="md" at={alarms[0]?.at} /></div>
        <GlassPanel className="p-5 md:col-span-2"><GlassField className="max-w-72"><GlassFieldLabel>Water at the pump, litres</GlassFieldLabel><GlassNumberInput value={water} onValueChange={setWater} min={0} className="w-full" /></GlassField><div className="mt-3"><GlassSoftButton size="lg" onClick={() => setSum(true)}>Work it out</GlassSoftButton></div>
          <ul data-tape className="mt-3 text-sm tabular-nums">{tape.map((t, i) => <li key={i}>{t}</li>)}</ul></GlassPanel>
        <div className="h-[60vh] rounded-3xl bg-orange-200 p-6 text-neutral-900 md:col-span-2">Rota of the week</div></div>}
      {view === 'Drills' && <div className="grid gap-4"><ol data-runs className="grid gap-2">{runs.map((r, i) => <li key={i} className="rounded-2xl bg-neutral-100 px-4 py-3 dark:bg-white/10">Drill {i + 1}: {(r.ms / 1000).toFixed(1)} s, {r.laps.length} laps</li>)}</ol>{!runs.length && <p>No drill yet.</p>}
        <div className="flex gap-3"><GlassButton onClick={() => setDrill(true)}>New drill</GlassButton><GlassButton onClick={report} disabled={!runs.length}>Send to the office</GlassButton></div></div>}
      {view === 'Settings' && <GlassPanel className="max-w-md p-5"><ul className="grid gap-3">{Object.keys(keys).map((k) => <li key={k} className="flex items-center justify-between gap-4"><span className="text-[15px] font-medium">{k}</span><GlassShortcutRecorder aria-label={k} className="w-44 shrink-0 sm:w-56" placeholder="None" value={keys[k]} onValueChange={(v) => { say('bound', k, v); setKeys((was) => ({ ...was, [k]: v })) }} refuse={(v) => { const o = Object.keys(keys).find((x) => x !== k && keys[x] === v); return o && `Used by ${o}` }} /></li>)}</ul></GlassPanel>}
    </main>
    <GlassSheet open={drill} onOpenChange={setDrill}><GlassSheetContent className="min-h-[27rem]"><GlassSheetTitle>Turn-out drill</GlassSheetTitle><GlassSheetBody><GlassStopwatch variant="plain" aria-label="Drill" className="mx-auto w-full max-w-80" running={running} laps={laps} onLapsChange={(l) => { say('laps', l.length); setLaps(l) }} defaultValue={spent} onRunningChange={(r, ms) => { say('run', r); setRunning(r); if (!r) setSpent(ms) }} onReset={() => setSpent(0)} /></GlassSheetBody>
      <GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose><GlassSoftButton size="lg" variant="solid" disabled={running || !spent} onClick={() => { setRuns((r) => [...r, { ms: spent, laps }]); setLaps([]); setSpent(0); setDrill(false); toast('Drill kept'); setView('Drills') }}>Keep</GlassSoftButton></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassSheet open={sum} onOpenChange={setSum}><GlassSheetContent><GlassSheetTitle>Water</GlassSheetTitle><GlassSheetBody><GlassCalculator className="mx-auto" defaultValue={water ?? 0} onResult={(r, s) => { setWater(Math.max(0, r)); setTape((t) => [...t, `${s} = ${r}`]) }} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!sent} onOpenChange={(o) => !o && setSent(null)}><GlassDialogContent aria-label="Report"><GlassResultPage size="md" autoFocus kind={sent ?? 'pending'} title={sent === 'done' ? 'The office has it' : sent === 'error' ? 'The office refused it' : 'Sending'} details={<GlassDescriptionList variant="bare"><GlassDescriptionItem label="Drills">{runs.length}</GlassDescriptionItem><GlassDescriptionItem label="Station" copy>{name}</GlassDescriptionItem></GlassDescriptionList>}
      actions={sent === 'pending' ? undefined : <><GlassResultPageAction onClick={() => (sent === 'done' ? setSent(null) : report())}>{sent === 'done' ? 'Close' : 'Try again'}</GlassResultPageAction>{sent === 'error' && <GlassResultPageAction variant="quiet" onClick={() => { setSent(null); setDrill(true) }}>New drill</GlassResultPageAction>}</>}>{sent === 'error' ? 'It takes two drills. Nothing was sent.' : sent === 'done' ? 'You can close this.' : 'A moment.'}</GlassResultPage></GlassDialogContent></GlassDialog>
  </div>
}
