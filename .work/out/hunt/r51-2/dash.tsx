import { useEffect, useMemo, useState } from 'react'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const w = globalThis as any; w.L = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const HOUSES = ['Batumi', 'Kazbegi', 'Kutaisi', 'Mestia', 'Sighnaghi', 'Tbilisi'].map((n, i) => ({ value: n.toLowerCase(), label: n, group: i < 3 ? 'West' : 'East', k: i + 1 }))
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], HOURS = ['8:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00']
const load = async (week: string, houses: string[]) => { await wait(500); if (week === 'bad') throw new Error('down'); const k = HOUSES.filter((h) => houses.includes(h.value)).reduce((n, h) => n + h.k, 0) * (week === 'this' ? 10 : 7); return { funnel: k ? [k * 40, k * 22, k * 9, k * 4] : [null, null, null, null], heat: DAYS.map((_, r) => HOURS.map((_, c) => (k ? ((r * 7 + c * 5) % 11) * k : null))) } }
const STEPS = ['Opened the page', 'Picked dates', 'Began to pay', 'Booked']

export function Dash() {
  const [page, setPage] = useState('week'); const [week, setWeek] = useState<string | null>('this'); const [houses, setHouses] = useState(['batumi', 'tbilisi', 'mestia'])
  const [data, setData] = useState<Awaited<ReturnType<typeof load>> | null>(null); const [error, setError] = useState(false); const [n, again] = useState(0)
  const [step, setStep] = useState<number | null>(null); const [last, setLast] = useState<number | null>(null)
  const [edit, setEdit] = useState(false); const [day, setDay] = useState<{ row: number; column: number } | null>(null); const [notes, setNotes] = useState<Record<string, string>>({}); const [note, setNote] = useState<{ row: number; column: number } | null>(null); const [side, setSide] = useState(false)
  const [dark, setDark] = useState(false); const [walks, setWalks] = useState([{ date: '2026-12-01', value: 3 }, { date: '2026-12-14', value: 9 }]); const [active, setActive] = useState<string | null>(null)
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { let on = true; setError(false); load(week!, houses).then((d) => on && setData(d), () => { if (on) { setError(true); setData(null) } }); return () => { on = false } }, [week, houses, n])
  const funnel = useMemo(() => STEPS.map((label, i) => ({ label, value: data?.funnel[i] ?? null, tone: i === 2 ? ('orange' as const) : undefined })), [data])
  return (
    <GlassSidebarProvider storageKey="dash" className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassToaster />
      <GlassSidebar><GlassSidebarContent aria-label="Main"><GlassSidebarMenu>{[['week', 'This week'], ['year', 'The year'], ['places', 'Places']].map(([v, l]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton href={'#' + v} current={page === v} onClick={(e) => { e.preventDefault(); setPage(v) }}><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>{l}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarContent></GlassSidebar>
      <GlassSidebarInset className="min-w-0 p-4">
        <div className="mb-4 flex flex-wrap items-center gap-3"><GlassSidebarTrigger />
          <GlassSelect label="Week" value={week} onValueChange={(v) => { setWeek(v); setData(null) }} options={[{ value: 'this', label: 'This week' }, { value: 'last', label: 'Last week' }, { value: 'bad', label: 'Lost week' }]} />
          <GlassButton onClick={() => setEdit(true)}>{`Houses ${houses.length}`}</GlassButton>
          <GlassDownloadButton filename="week.csv" disabled={!data} onDownload={async ({ signal, progress }) => { for (let i = 1; i < 6; i++) { await wait(150); if (signal.aborted) throw signal.reason; progress(i / 5) } return new Blob([JSON.stringify(data)]) }} onDownloaded={() => w.L.push('csv')} resetAfter={1500} />
          <GlassButton onClick={() => setDark((d) => !d)}>Theme</GlassButton></div>
        {page === 'week' && <>
          {error && <GlassAlert title="Could not load it" tone="red" ><GlassAlertAction onClick={() => setWeek('this')}>This week</GlassAlertAction></GlassAlert>}
          <div className="grid gap-4 lg:grid-cols-2">
            <GlassPanel className="min-w-0 p-5"><h2 className="mb-3 font-semibold">From a visit to a booking</h2>{!data && !error ? <GlassSkeleton className="h-56 w-full" /> : <GlassFunnelChart aria-label="From a visit to a booking" data={funnel} active={step} onActiveChange={(i) => { w.L.push('step ' + i); setStep(i); if (i !== null) setLast(i) }} />}
              <div className="mt-3 flex items-center gap-2 text-sm">{last === null ? 'Point at a step' : STEPS[last]}<GlassSoftButton size="sm" disabled={last === null} onClick={() => setSide(true)}>Who left here</GlassSoftButton></div></GlassPanel>
            <GlassPanel className="min-w-0 p-5"><h2 className="mb-3 font-semibold">Guests by the hour</h2>{!data && !error ? <GlassSkeleton className="h-56 w-full" /> : <GlassHeatmap aria-label="Guests by the hour" rows={DAYS} columns={HOURS} data={data?.heat ?? DAYS.map(() => HOURS.map(() => null))} active={day} onActiveChange={(c) => { setDay(c); if (c) setNote(c) }} tone="green" />}
              <div className="mt-3 flex items-center gap-2 text-sm"><span data-note="">{note ? `${DAYS[note.row]} ${HOURS[note.column]} ${notes[note.row + '/' + note.column] ?? ''}` : 'Point at an hour'}</span></div></GlassPanel>
          </div>
        </>}
        {page === 'year' && <GlassPanel className="p-5"><h2 className="mb-3 font-semibold">Days worked</h2><GlassHeatmapDays aria-label="Days worked" from="2026-01-01" to="2026-12-31" missing={0} data={walks} active={active} onActiveChange={(d: any) => { if (d) w.day = d; setActive(d) }} /><GlassButton className="mt-3" onClick={() => setWalks((a) => [...a, { date: w.day ?? '2026-12-20', value: 12 }])}>Add a day</GlassButton></GlassPanel>}
        {page === 'places' && <GlassPanel className="p-5"><GlassForm onSubmit={async (v: any) => { w.L.push(JSON.stringify(v)); await wait(500); if (v.name === 'Old') return { name: 'There is one of that name.' }; toast.success('Kept') }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Give it a name.</GlassFieldError></GlassField>
          <GlassField name="houses"><GlassFieldLabel>Houses</GlassFieldLabel><GlassTransferList options={HOUSES} filterable required /><GlassFieldError match="valueMissing">Take one at least.</GlassFieldError></GlassField><GlassFormMessage sent="Kept." /><div className="flex gap-3"><GlassButton type="reset">Reset</GlassButton><GlassFormSubmit>Keep</GlassFormSubmit></div></GlassForm></GlassPanel>}
      </GlassSidebarInset>
      <Houses open={edit} onOpenChange={setEdit} value={houses} onSave={(v) => { const old = houses; setHouses(v); toast.success('Houses changed', { action: { label: 'Undo', onAction: () => setHouses(old) } }) }} />
      <GlassSheet side="right" open={side} onOpenChange={setSide}><GlassSheetContent><GlassSheetTitle>{last === null ? '' : STEPS[last]}</GlassSheetTitle><GlassSheetBody><p>People who left.</p><GlassFunnelChart aria-label="By phone" data={funnel.slice(0, (last ?? 0) + 1)} height={200} /><GlassButton onClick={() => toast('Written')}>Write to them</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet>
    </GlassSidebarProvider>
  )
}
function Houses({ open, onOpenChange, value, onSave }: { open: boolean; onOpenChange: (o: boolean) => void; value: string[]; onSave: (v: string[]) => void }) {
  const [draft, setDraft] = useState(value); useEffect(() => { if (open) setDraft(value) }, [open, value])
  return <GlassDialog open={open} onOpenChange={onOpenChange}><GlassDialogContent className="w-[min(40rem,calc(100%-2rem))]"><GlassDialogTitle>Houses</GlassDialogTitle><GlassDialogDescription>What the numbers are of.</GlassDialogDescription>
    <GlassTransferList aria-label="Houses" className="h-96" options={HOUSES} value={draft} onValueChange={setDraft} fromLabel="Left out" toLabel="Counted" />
    <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => onSave(draft)}>Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
}
