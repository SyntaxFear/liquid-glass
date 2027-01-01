// A wind farm's crew room: sidebar; the farm (turbines with their batteries, a hold to stop one), the crew (org chart, handing over), the climb (a stopwatch, the manual), the calls (time zones).
import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, InboxIcon, Route01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().heard ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
type T = { id: string; name: string; charge: number | null; charging: boolean; on: boolean }
const PAGES = [['farm', 'Farm', InboxIcon], ['crew', 'Crew', UserGroupIcon], ['climb', 'Climb', Route01Icon], ['calls', 'Calls', Calendar03Icon]] as const
const MARKS = [{ of: 'Blades', n1: 8, last: 9 }, { of: 'Gearbox', n1: 4, last: 7 }, { of: 'Brakes', n1: 9, last: 9 }, { of: 'Yaw', n1: 7, last: 6 }, { of: 'Tower', n1: 9, last: 9 }]
export function App() {
  const [page, setPage] = useState<string>('farm')
  const [list, setList] = useState<T[] | null>(null)
  const [who, setWho] = useState<string | null>(null)
  const [lead, setLead] = useState('ana')
  const [laps, setLaps] = useState<number[]>([]), [ran, setRan] = useState(0)
  const [manual, setManual] = useState(false), [sheet, setSheet] = useState(1)
  const [look, setLook] = useState<T | null>(null)
  const [day, setDay] = useState<string | null>('2026-07-01'), [zone, setZone] = useState<string | null>('Europe/London')
  const [calls, setCalls] = useState<{ with: string; zone: string; day: string }[]>([])
  const [span, setSpan] = useState('year')
  const [tries, setTries] = useState(0)
  useEffect(() => { const t = setTimeout(() => setList([{ id: 'n1', name: 'North 1', charge: 64, charging: false, on: true }, { id: 'n2', name: 'North 2', charge: 12, charging: false, on: true }, { id: 's1', name: 'South 1', charge: null, charging: false, on: true }]), 900); return () => clearTimeout(t) }, [])
  const set = (id: string, x: Partial<T>) => setList((l) => l && l.map((t) => (t.id === id ? { ...t, ...x } : t)))
  const people = { ana: 'Ana Beridze', jonas: 'Jonas Lind', mei: 'Mei Tan', ola: 'Ola Nkemelu', ruth: 'Ruth Adler' } as Record<string, string>
  const items = [{ value: lead, label: people[lead], description: 'Leads the shift', children: [
    { value: 'up', label: 'Up the tower', description: 'Two climb', icon: <HugeiconsIcon icon={Route01Icon} size={18} />, children: ['jonas', 'ana', 'mei'].filter((x) => x !== lead).slice(0, 2).map((v) => ({ value: v, label: people[v], description: 'Climber' })) },
    { value: 'ola', label: people.ola, description: 'Crane', children: [{ value: 'ruth', label: people.ruth, description: 'Learns it' }] },
  ] }]
  const now = PAGES.find((p) => p[0] === page)!
  return (
    <GlassSidebarProvider storageKey={null} className="min-h-dvh">
      <GlassSidebar>
        <GlassSidebarContent aria-label="Crew room"><GlassSidebarMenu>{PAGES.map(([id, name, icon]) => <GlassSidebarMenuItem key={id}><GlassSidebarMenuButton current={page === id} onClick={() => setPage(id)}><HugeiconsIcon icon={icon} />{name}</GlassSidebarMenuButton>{id === 'calls' && calls.length > 0 && <GlassSidebarMenuBadge>{calls.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent>
        <GlassSidebarRail />
      </GlassSidebar>
      <GlassSidebarInset className="flex min-w-0 flex-col gap-5 p-4">
        <GlassToaster />
        <div className="flex items-center gap-3"><GlassSidebarTrigger /><h1 className="flex-1 text-xl font-semibold">{now[1]}</h1><GlassButton onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Light</GlassButton></div>
        {page === 'farm' && <>
          <GlassPanel className="flex flex-col gap-1 p-3" aria-busy={!list}>
            {!list && <p className="p-2">Asking the turbines…</p>}
            {list?.map((t) => <div key={t.id} className="flex flex-wrap items-center gap-3 rounded-2xl p-2"><button type="button" className="min-w-0 flex-1 text-start font-medium" onClick={() => setLook(t)}>{t.name}<span className="block text-sm opacity-70">{t.on ? 'Turning' : 'Stopped'}</span></button>
              <GlassBattery size="md" aria-label={`Battery of ${t.name}`} value={t.charge} charging={t.charging} />
              {t.on ? <GlassHoldButton variant="soft" pendingLabel="Stopping" errorLabel="No answer" onConfirmError={(e) => log('err', String(e))} onConfirm={async () => { log('stop', t.id); await later(700); if (t.id === 'n2') { setTries((n) => n + 1); if (tries === 0) throw new Error('no answer') } set(t.id, { on: false, charging: true, charge: (t.charge ?? 30) + 9 }); toast(`${t.name} stands still`, { action: { label: 'Undo', onAction: () => set(t.id, { on: true, charging: false }) } }) }}>Hold to stop</GlassHoldButton>
                : <GlassSoftButton onClick={() => set(t.id, { on: true, charging: false })}>Start</GlassSoftButton>}</div>)}
          </GlassPanel>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2"><GlassPanel className="p-4"><GlassRadarChart aria-label="Marks of North 1" data={MARKS} x="of" series={[{ key: 'n1', label: 'Now' }, { key: 'last', label: 'Last year' }]} max={10} onActiveChange={(i) => log('spoke', i)} /></GlassPanel>
            <GlassPanel className="flex flex-col gap-3 p-4"><GlassTabs aria-label="Span" value={span} onValueChange={setSpan} options={[{ value: 'year', label: 'Year' }, { value: 'week', label: 'Week' }]} /><GlassFunnelChart aria-label="From an alarm to a repair" data={span === 'year' ? [{ label: 'Alarms', value: 1240 }, { label: 'Looked at', value: 610 }, { label: 'Climbed', value: 188 }, { label: 'Part changed', value: 41, tone: 'orange' }] : [{ label: 'Alarms', value: 22 }, { label: 'Looked at', value: 14 }, { label: 'Climbed', value: null }, { label: 'Part changed', value: 1 }]} onActiveChange={(i) => log('step', i)} /></GlassPanel></div>
        </>}
        {page === 'crew' && <>
          <GlassOrgChart aria-label="On shift" items={items} value={who} onValueChange={(v) => { log('who', v); setWho(v) }} />
          <div className="flex flex-wrap items-center gap-3"><span data-testid="who">{who ? people[who] ?? who : 'Nobody chosen'}</span>{who && people[who] && who !== lead && <GlassHoldButton tone="blue" key={who} pendingLabel="Handing over" successLabel="Handed over" resetAfter={1200} onConfirm={async () => { await later(500); setLead(who); log('lead', who) }}>Hold to hand over</GlassHoldButton>}</div>
        </>}
        {page === 'climb' && <div className="flex flex-wrap items-start gap-5">
          <GlassStopwatch aria-label="Climb" laps={laps} onLapsChange={(l) => { log('laps', l.length); setLaps(l) }} defaultValue={ran} onRunningChange={(r, ms) => { log('run', r, ms > 0); if (!r) setRan(ms) }} onReset={() => { log('reset'); setRan(0) }} lapName={(n) => `Platform ${n}`} />
          <div className="flex flex-col items-start gap-3"><GlassButton onClick={() => setManual(true)}>Manual, page {sheet}</GlassButton><GlassBattery size="lg" label="Headlamp" value={100 - laps.length * 30} /></div>
        </div>}
        {page === 'calls' && <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
          <GlassPanel className="p-4"><GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { log('call', v); await later(600); if (v.zone === 'UTC') return { zone: 'Nobody sits there.' }; setCalls((c) => [...c, v]); toast('The call is set') }}>
            <GlassField name="with"><GlassFieldLabel>With</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Who is it?</GlassFieldError></GlassField>
            <GlassField name="day"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker value={day} onValueChange={setDay} className="w-full" /></GlassField>
            <GlassField name="zone"><GlassFieldLabel>Their time zone</GlassFieldLabel><GlassTimeZonePicker required date={day ?? undefined} value={zone} onValueChange={(z) => { log('zone', z); setZone(z) }} className="w-full" /><GlassFieldError /></GlassField>
            <GlassFormMessage /><GlassFormSubmit>Set the call</GlassFormSubmit></GlassForm></GlassPanel>
          <ul data-testid="calls" className="flex flex-col gap-2">{calls.length === 0 && <li>No calls yet</li>}{calls.map((c, i) => <li key={i} className="flex items-center gap-3">{c.with}, {c.zone}, {new Date(`${c.day}T12:00Z`).toLocaleTimeString('en', { timeZone: c.zone, hour: '2-digit', minute: '2-digit' })}<GlassHoldButton variant="soft" size="sm" onConfirm={() => setCalls((l) => l.filter((x) => x !== c))}>Hold to drop</GlassHoldButton></li>)}</ul>
        </div>}
      </GlassSidebarInset>
      <GlassSheet side="right" open={manual} onOpenChange={setManual}><GlassSheetContent className="w-[min(40rem,calc(100%-1rem))]"><GlassSheetTitle>The manual</GlassSheetTitle><GlassSheetBody><GlassPdfViewer src="/guide.pdf" load={openPdf} page={sheet} onPageChange={(n) => { log('page', n); setSheet(n) }} aria-label="Manual" className="h-[60vh]" /><p className="pt-3">Read before every climb.</p></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={!!look} onOpenChange={(o) => !o && setLook(null)}><GlassDialogContent><GlassDialogTitle>{look?.name}</GlassDialogTitle><GlassDialogDescription>What is known of it</GlassDialogDescription><div className="flex justify-center py-3"><GlassBattery size="lg" aria-label="Charge" value={list?.find((t) => t.id === look?.id)?.charge} charging={list?.find((t) => t.id === look?.id)?.charging} /></div>
        <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </GlassSidebarProvider>
  )
}
