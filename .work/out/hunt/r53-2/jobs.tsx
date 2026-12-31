import { useEffect, useState } from 'react'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarHeader, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const dot = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
type Job = { id: string; name: string; firm: string; zone: string; skills: Record<string, number> }
const JOBS: Record<string, Job[]> = { harbour: [{ id: 'j1', name: 'Boat builder', firm: 'Harbour Yard', zone: 'Europe/Lisbon', skills: { wood: 9, sails: 5, patience: 4, epoxy: 3, drawing: 2 } }, { id: 'j2', name: 'Crane driver', firm: 'Pier Four', zone: 'Asia/Tokyo', skills: { heights: 8, radio: 6, patience: 5, licence: 5 } }, ...Array.from({ length: 9 }, (_, i) => ({ id: `x${i}`, name: `Deck hand ${i + 1}`, firm: 'Ferry line', zone: 'Asia/Kolkata', skills: { ropes: 5, rain: 3 } }))], studio: [{ id: 's1', name: 'Potter', firm: 'North Studio', zone: 'America/New_York', skills: { clay: 9, glaze: 4 } }] }
const PLACES = [{ value: 'harbour', name: 'Harbour', detail: '11 jobs' }, { value: 'studio', name: 'North Studio', detail: '1 job' }]
const at = (day: string, time: string, zone: string) => { const g = new Date(`${day}T${time}:00Z`), p = new Intl.DateTimeFormat('en-GB', { timeZone: zone, dateStyle: 'short', timeStyle: 'medium' }).formatToParts(g), v = (t: string) => +p.find((x) => x.type === t)!.value; return new Date(+g - (Date.UTC(v('year'), v('month') - 1, v('day'), v('hour'), v('minute')) - +g)) }

export function Portal() {
  const [place, setPlace] = useState('harbour'), [jobs, setJobs] = useState<Job[] | null>(null), [job, setJob] = useState<string | null>(null), [view, setView] = useState('Jobs'), [ask, setAsk] = useState(false), [state, setState] = useState<'pending' | 'error' | 'done' | null>(null), [told, setTold] = useState<any>(null), [tries, setTries] = useState(0), [by, setBy] = useState<'here' | 'all'>('here'), [dark, setDark] = useState(false)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setJobs(null); setJob(null); setState(null); const t = setTimeout(() => setJobs(JOBS[place]), 700); return () => clearTimeout(t) }, [place])
  const now = jobs?.find((j) => j.id === job), here = PLACES.find((p) => p.value === place)!
  const send = async () => { setState('pending'); await wait(1200); setTries((n) => n + 1); setState(tries ? 'done' : 'error') }
  const sum: Record<string, number> = {}; if (jobs) for (const j of by === 'all' ? Object.values(JOBS).flat() : now ? [now] : jobs) for (const [k, n] of Object.entries(j.skills)) sum[k] = (sum[k] ?? 0) + n
  return <GlassSidebarProvider className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassToaster />
    <GlassSidebar className="w-60"><GlassSidebarHeader><GlassWorkspaceSwitcher workspaces={PLACES} value={place} onValueChange={setPlace} trigger={<GlassSidebarMenuButton size="lg" aria-label={`Workspace: ${here.name}`}><GlassAvatar aria-hidden name={here.name} shape="rounded" className="size-8" /><span className="min-w-0 flex-1 truncate font-semibold">{here.name}</span></GlassSidebarMenuButton>}><GlassMenuItem onSelect={() => setDark(!dark)}>Turn the light</GlassMenuItem></GlassWorkspaceSwitcher></GlassSidebarHeader>
      <GlassSidebarContent aria-label="Pages"><GlassSidebarMenu>{['Jobs', 'Skills'].map((n) => <GlassSidebarMenuItem key={n}><GlassSidebarMenuButton current={view === n} onClick={() => setView(n)}>{dot}{n}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
    <main className="min-w-0 flex-1 px-4 pb-24"><div className="flex items-center justify-between py-3"><GlassSidebarTrigger /><GlassAppSwitcher align="end" apps={[{ value: 'jobs', label: 'Jobs' }, { value: 'mail', label: 'Mail', href: '#mail' }, { value: 'pay', label: 'Pay', disabled: true }]} defaultValue="jobs" /></div>
      {view === 'Skills' ? <><GlassPageHeader title="Skills" description="What the jobs ask for." /><GlassTabs aria-label="Which jobs" options={[{ value: 'here', label: now ? now.name : here.name }, { value: 'all', label: 'Everywhere' }]} value={by} onValueChange={setBy} /><GlassWordCloud aria-label="Skills" data={Object.entries(sum).map(([label, value]) => ({ label, value }))} empty="No jobs yet" format={(n) => `${n} times`} /></>
        : state ? <GlassResultPage autoFocus kind={state} title={state === 'pending' ? 'Sending your papers' : state === 'error' ? 'They did not arrive' : 'They have your papers'} details={<GlassDescriptionList><GlassDescriptionItem label="Job">{now?.name}</GlassDescriptionItem><GlassDescriptionItem label="Tax number" copy>{told?.tax}</GlassDescriptionItem><GlassDescriptionItem label="Talk">{told?.day} {told?.time}, {told?.zone}</GlassDescriptionItem><GlassDescriptionItem label="Length">{Number(told?.long) / 60000} min</GlassDescriptionItem></GlassDescriptionList>} actions={state === 'pending' ? undefined : state === 'error' ? <><GlassResultPageAction onClick={send}>Send again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => { setState(null); setAsk(true) }}>Change it</GlassResultPageAction></> : <GlassResultPageAction onClick={() => { setState(null); setJob(null) }}>All jobs</GlassResultPageAction>}>{state === 'error' ? 'Nothing was sent. The line was cut.' : state === 'done' ? 'You will hear from them within a week.' : 'A moment.'}</GlassResultPage>
        : now ? <><GlassPageHeader title={now.name} description={now.firm} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setJob(null)}>Jobs</button></GlassPageHeaderBack>} actions={<GlassSoftButton size="lg" variant="solid" onClick={() => setAsk(true)}>Apply</GlassSoftButton>} />
          <div className="flex flex-wrap gap-8"><GlassAnalogClock timeZone={now.zone} label={now.zone.split('/')[1]} size="md" /><GlassAnalogClock label="Here" size="md" /></div><GlassWordCloud className="mt-6" height={200} aria-label={`What ${now.name} asks for`} data={Object.entries(now.skills).map(([label, value]) => ({ label, value }))} />{Array.from({ length: 5 }, (_, i) => <p key={i} className="mt-6 max-w-prose">You work with a small crew, rise early and are paid each Friday. The yard has its own kitchen and a stove that is always warm. Bring boots.</p>)}<div className="mt-6"><GlassButton onClick={() => setAsk(true)}>Apply for it</GlassButton></div></>
        : <><GlassPageHeader title="Jobs" description={jobs ? `${jobs.length} at ${here.name}` : 'Loading'} />{jobs && <GlassItemGroup aria-label="Jobs">{jobs.map((j) => <GlassItem key={j.id} title={j.name} description={j.firm} onClick={() => { setJob(j.id); scrollTo(0, 0) }} />)}</GlassItemGroup>}</>}
    </main>
    <GlassSheet open={ask} onOpenChange={setAsk}><GlassSheetContent><GlassSheetTitle>Apply: {now?.name}</GlassSheetTitle><GlassSheetBody>{now && <Ask job={now} was={told} send={(v) => { say('send', v); setTold(v); setAsk(false); send() }} />}</GlassSheetBody></GlassSheetContent></GlassSheet>
  </GlassSidebarProvider>
}
function Ask({ job, was, send }: { job: Job; was: any; send: (v: any) => void }) {
  const [day, setDay] = useState<string | null>(was?.day ?? '2027-01-12'), [time, setTime] = useState<string | null>(was?.time ?? '10:00'), [zone, setZone] = useState<string | null>(was?.zone ?? null)
  return <GlassForm className="mx-auto max-w-xl" onSubmit={async (v: any) => { await wait(300); if (v.tax.startsWith('00')) return { tax: 'No tax number begins so.' }; send(v) }}>
    <GlassField name="tax"><GlassFieldLabel>Tax number</GlassFieldLabel><GlassMaskedInput mask={['##-#######', '###-##-####']} literals required defaultValue={was?.tax} className="w-full" /><GlassFieldError match="valueMissing">Enter your tax number.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <div className="grid gap-4 sm:grid-cols-2"><GlassField name="day"><GlassFieldLabel>Day of the talk</GlassFieldLabel><GlassDatePicker value={day} onValueChange={setDay} className="w-full" /></GlassField><GlassField name="time"><GlassFieldLabel>Time</GlassFieldLabel><GlassTimePicker value={time} onValueChange={setTime} className="w-full" /></GlassField></div>
    <GlassField name="zone"><GlassFieldLabel>Your time zone</GlassFieldLabel><GlassTimeZonePicker required date={day ?? undefined} suggested={['local', job.zone]} value={zone} onValueChange={(z) => { say('zone', z); setZone(z) }} className="w-full" /><GlassFieldError match="valueMissing">Where will you be?</GlassFieldError></GlassField>
    <div className="flex justify-center gap-8"><GlassAnalogClock size="md" label="You" timeZone={zone ?? undefined} at={day && time && zone ? at(day, time, zone) : NaN} /><GlassAnalogClock size="md" label={job.firm} timeZone={job.zone} at={day && time && zone ? at(day, time, zone) : NaN} /></div>
    <GlassField name="long"><GlassFieldLabel>How long</GlassFieldLabel><GlassDurationPicker defaultValue={Number(was?.long) || 45 * 60000} step={15} min={15 * 60000} max={120 * 60000} className="w-full" /></GlassField>
    <div className="flex items-center gap-4"><GlassFormMessage className="ps-4" /><GlassFormSubmit className="ms-auto" pendingLabel="Sending">Send</GlassFormSubmit></div></GlassForm>
}
