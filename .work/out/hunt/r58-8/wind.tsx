'use client'
// A wind farm's desk: the turbines, the work on them, the crew's week.
import { useEffect, useRef, useState } from 'react'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuCheckboxItem } from '@/components/liquid-glass/glass-menu'
import { GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const toast = createToaster()
const I = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d={d} /></svg>
type Mill = { id: string; power: number; state: 'runs' | 'stands' | 'stops'; pitch: number }
const all: Mill[] = Array.from({ length: 23 }, (_, i) => ({ id: `W${String(i + 1).padStart(2, '0')}`, power: 1200 + ((i * 377) % 2400), state: i % 7 === 3 ? 'stands' : 'runs', pitch: 12 + (i % 5) }))
const jobs0 = [{ value: 'j1', label: 'Oil in W04', column: 'todo' }, { value: 'j2', label: 'Lamp on W09', column: 'todo' }, { value: 'j3', label: 'Blade of W11', column: 'doing' }, { value: 'j4', label: 'Ladder of W02', column: 'done' }]
const week0 = [{ value: 'e1', label: 'Crew A at W04', start: '2027-01-05T09:00', end: '2027-01-05T11:00', tone: 'orange' as const }, { value: 'e2', label: 'Crane', start: '2027-01-06', end: '2027-01-07', tone: 'blue' as const }]
export function App() {
  const [mills, setMills] = useState<Mill[] | null>(null); const [view, setView] = useState('mills'); const [page, setPage] = useState(1); const [busy, setBusy] = useState(false)
  const [only, setOnly] = useState(false); const [sort, setSort] = useState('name'); const [open, setOpen] = useState<string | null>(null); const [jobs, setJobs] = useState<any[]>(jobs0); const [week, setWeek] = useState<any[]>(week0); const [stay, setStay] = useState<any>(null); const [dark, setDark] = useState(false)
  const tries = useRef(0); const [failed, setFailed] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMills(all), 1200); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const list = (mills ?? []).filter((m) => !only || m.state !== 'runs').sort((a, b) => (sort === 'power' ? b.power - a.power : a.id.localeCompare(b.id)))
  const pages = Math.max(1, Math.ceil(list.length / 6)); const at = Math.min(page, pages); const one = mills?.find((m) => m.id === open)
  const put = (id: string, part: Partial<Mill>) => setMills((l) => l!.map((m) => (m.id === id ? { ...m, ...part } : m)))
  const stop = async (m: Mill) => { await new Promise((r) => setTimeout(r, 500)); if (!tries.current++) { setFailed(true); throw new Error('no answer') } setFailed(false); put(m.id, { state: 'stops', power: 0 }); toast(`${m.id} stops`, { action: { label: 'Undo', onAction: () => put(m.id, { state: 'runs', power: m.power }) } }) }
  const reload = () => { setBusy(true); setTimeout(() => { setBusy(false); setMills((l) => l!.map((m) => ({ ...m, power: m.state === 'runs' ? m.power + 11 : m.power }))) }, 1200) }
  const job = (m: Mill) => { setJobs((l) => [...l, { value: `n${l.length}`, label: `Look at ${m.id}`, column: 'todo' }]); toast('On the board') }
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassTopLoadingBar loading={busy} />
    {failed && <GlassBanner tone="red" action={<GlassBannerAction onClick={() => setFailed(false)}>Understood</GlassBannerAction>}>The turbine did not answer. It still runs.</GlassBanner>}
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 p-4"><GlassMenubar aria-label="Farm">
      <GlassMenubarMenu><GlassMenubarTrigger>Farm</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem shortcut="mod+j" onSelect={reload}>Ask again<GlassMenuShortcut /></GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => setView('board')}>Board</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu>
      <GlassMenubarMenu><GlassMenubarTrigger>View</GlassMenubarTrigger><GlassMenubarContent><GlassMenuCheckboxItem value="dark" checked={dark} onCheckedChange={setDark}>Dark</GlassMenuCheckboxItem><GlassMenuCheckboxItem value="only" checked={only} onCheckedChange={setOnly}>Only what stands</GlassMenuCheckboxItem></GlassMenubarContent></GlassMenubarMenu></GlassMenubar>
      <GlassTabs aria-label="Views" value={view} onValueChange={setView} options={[{ value: 'mills', label: 'Turbines' }, { value: 'board', label: 'Work' }, { value: 'week', label: 'Crew' }]} /></header>
    <main className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-5 px-4 pb-32">
      {view === 'mills' && <>
        <GlassToolbar aria-label="List"><GlassToolbarGroup label="Ask"><GlassToolbarButton label="Ask again" icon={<I d="M4 12a8 8 0 1 0 3-6M4 4v4h4" />} onSelect={reload} /></GlassToolbarGroup><GlassToolbarSelect label="Order" options={[{ value: 'name', label: 'By name' }, { value: 'power', label: 'By power' }]} value={sort} onValueChange={(v: any) => setSort(v)} /><GlassToolbarToggle label="Only what stands" icon={<I d="M6 5v14M14 5v14" />} pressed={only} onPressedChange={setOnly} /></GlassToolbar>
        {!mills ? <GlassSkeleton shape="block" className="h-80 w-full" /> : <GlassTable aria-label="Turbines"><GlassTableHeader><GlassTableRow><GlassTableHead>Turbine</GlassTableHead><GlassTableHead>State</GlassTableHead><GlassTableHead numeric>kW</GlassTableHead><GlassTableHead><span className="sr-only">Do</span></GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>
          {list.slice((at - 1) * 6, at * 6).map((m) => <GlassContextMenu key={m.id}><GlassContextMenuTrigger asChild><GlassTableRow><GlassTableCell><GlassSoftButton size="sm" onClick={() => setOpen(m.id)}>{m.id}</GlassSoftButton></GlassTableCell><GlassTableCell><GlassStatusDot tone={m.state === 'runs' ? 'green' : m.state === 'stops' ? 'red' : 'orange'} label={m.state} showLabel /></GlassTableCell><GlassTableCell numeric>{m.power}</GlassTableCell><GlassTableCell>{m.state === 'runs' && <GlassPopconfirm size="sm" title={`Stop ${m.id}?`} confirmLabel="Stop it" cancelLabel="Let it run" onConfirm={() => stop(m)}>Stop</GlassPopconfirm>}</GlassTableCell></GlassTableRow></GlassContextMenuTrigger><GlassContextMenuContent><GlassMenuItem onSelect={() => setOpen(m.id)}>Open</GlassMenuItem><GlassMenuItem onSelect={() => job(m)}>Put on the board</GlassMenuItem></GlassContextMenuContent></GlassContextMenu>)}
        </GlassTableBody></GlassTable>}
        {mills && <GlassPagination pages={pages} page={at} onPageChange={setPage} aria-label="Pages" />}</>}
      {view === 'board' && <GlassKanban aria-label="Work" columns={[{ value: 'todo', label: 'To do' }, { value: 'doing', label: 'Doing', limit: 2 }, { value: 'done', label: 'Done' }]} cards={jobs} onCardsChange={setJobs} onAdd={(column) => setJobs((l) => [...l, { value: `a${l.length}`, label: `New work ${l.length}`, column }])} />}
      {view === 'week' && <><div className="flex flex-wrap items-end gap-3"><GlassField className="w-80 max-w-full"><GlassFieldLabel>Crane, from and to</GlassFieldLabel><GlassDateRangePicker value={stay} onValueChange={setStay} min="2027-01-01" className="w-full" /></GlassField><GlassTooltip><GlassTooltipTrigger asChild><GlassButton disabled={!stay} onClick={() => { setWeek((l) => [...l, { value: `c${l.length}`, label: 'Crane hired', start: stay[0], end: stay[1], tone: 'green' }]); setStay(null); toast('Hired') }}>Hire</GlassButton></GlassTooltipTrigger><GlassTooltipContent>One crane at a time</GlassTooltipContent></GlassTooltip></div>
        <GlassEventCalendar aria-label="Crew" className="h-[560px]" defaultDate="2027-01-05" now="2027-01-05T10:20" events={week} onEventsChange={setWeek} onCreate={(slot) => ({ value: `x${Date.now()}`, label: 'New visit', ...slot })} renderEvent={(e: any) => <p>{e.label}, by two people</p>} /></>}
    </main>
    <GlassSheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent><GlassSheetTitle>{one?.id ?? 'Turbine'}</GlassSheetTitle>{one && <div className="grid justify-items-center gap-4"><GlassKnob label="Pitch" min={0} max={30} value={one.pitch} onValueChange={(pitch) => put(one.id, { pitch, power: Math.round(3600 - pitch * 90) })} format={{ style: 'unit', unit: 'degree' }} /><output>{one.power} kW</output><GlassButton onClick={() => { job(one); setOpen(null) }}>Put on the board</GlassButton></div>}</GlassSheetContent></GlassSheet><GlassToaster toaster={toast} title="Notes" /></div>
}
