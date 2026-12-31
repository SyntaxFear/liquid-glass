import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const w = globalThis as any; w.heard = []
const say = (...a: unknown[]) => w.heard.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
const dot = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
type Part = { id: string; title: string; price: number; quantity: number }
type Job = { id: string; what: string; who: string; hours: number; minutes: number; parts: Part[]; pickup: string | null; state: 'open' | 'ready' | 'paid'; off: number }
const JOBS: Job[] = [
  { id: 'R-101', what: 'Radio, no sound', who: 'Ana Beridze', hours: 1, minutes: 30, parts: [{ id: 'cap', title: 'Capacitor', price: 1.99, quantity: 3 }], pickup: null, state: 'open', off: 0 },
  { id: 'R-102', what: 'Desk lamp, flickers', who: 'Kwame Mensah', hours: 0, minutes: 15, parts: [], pickup: '2027-01-06T10:00', state: 'ready', off: 5 },
  { id: 'R-103', what: 'Bicycle bell', who: 'Yuki Ono', hours: 0, minutes: 45, parts: [{ id: 'spring', title: 'Spring', price: 0.5, quantity: 1 }], pickup: null, state: 'open', off: 0 }]
const SLOTS = ['2027-01-05', '2027-01-06', '2027-01-08', '2027-02-02'].flatMap((d) => ['10:00', '10:30', '16:00'].map((t) => `${d}T${t}`))
const bill = (j: Job) => [{ id: 'work', title: 'Work', description: `${j.hours} h ${j.minutes} min`, price: 40, quantity: j.hours + j.minutes / 60 }, ...j.parts]

export function Bench() {
  const [tab, setTab] = useState('jobs'), [dark, setDark] = useState(false), [locked, setLocked] = useState(false), [news, setNews] = useState<string[]>([])
  const [jobs, setJobs] = useState<Job[] | null>(null), [open, setOpen] = useState<string | null>(null), [paper, setPaper] = useState<string | null>(null), [manual, setManual] = useState(false), [light, setLight] = useState({ x: 0, y: 40 })
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark]); w.lock = () => setLocked(true); w.news = (s: string) => setNews((a) => [...a, s])
  useEffect(() => { const t = setTimeout(() => setJobs(JOBS), 600); return () => clearTimeout(t) }, [])
  const change = (id: string, c: Partial<Job>) => setJobs((a) => a!.map((j) => (j.id === id ? { ...j, ...c } : j))), job = jobs?.find((j) => j.id === open), printed = jobs?.find((j) => j.id === paper)
  const done = (jobs ?? []).filter((j) => j.state === 'paid').length
  return <div className="min-h-dvh bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><GlassToaster />
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{ value: 'jobs', label: 'Jobs', icon: dot }, { value: 'bench', label: 'Bench', icon: dot }, { value: 'team', label: 'Team', icon: dot }]} className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2" />
    <main className="mx-auto max-w-4xl px-4 pt-6 pb-32">
      <div className="mb-5 flex items-center gap-2"><h1 className="flex-1 text-2xl font-semibold">Repair desk</h1><GlassButton size="sm" onClick={() => setDark(!dark)}>Theme</GlassButton><GlassButton size="sm" onClick={() => setLocked(true)}>Lock</GlassButton></div>
      {tab === 'jobs' && <GlassItemGroup aria-label="Jobs">{(jobs ?? []).map((j) => <GlassItem key={j.id} title={j.what} description={j.who} meta={j.state === 'paid' ? 'Paid' : j.pickup ? j.pickup.slice(5, 10) : 'No pick-up'} onClick={() => (j.state === 'paid' ? setPaper(j.id) : setOpen(j.id))} />)}</GlassItemGroup>}
      {tab === 'bench' && <div className="grid gap-6 md:grid-cols-2"><div className="relative h-56 overflow-hidden rounded-[20px] bg-neutral-300"><span data-spot className="absolute size-24 rounded-full bg-yellow-200" style={{ left: `calc(${(light.x + 50)}% - 48px)`, bottom: `calc(${light.y}% - 48px)` }} /></div>
        <GlassXYPad aria-label="Lamp" className="w-full" x={{ label: 'Side', min: -50, max: 50, format: (v) => (v ? `${Math.abs(v)} ${v < 0 ? 'left' : 'right'}` : 'middle') }} y={{ label: 'Height' }} value={light} defaultValue={{ x: 0, y: 40 }} onValueChange={setLight} onValueCommit={(v) => say('lamp', v)} />
        <GlassFlipCard aria-label="Fuse" className="h-48 w-full p-5" front={<h3 className="pe-8 text-lg font-semibold">Which fuse?</h3>} back={<div><p className="pe-8">3 A up to 700 W.</p><GlassInput aria-label="Watts" inputMode="numeric" className="mt-3 w-full" /></div>} />
        <div className="self-start"><GlassButton onClick={() => setManual(true)}>Manual</GlassButton></div></div>}
      {tab === 'team' && <div className="grid gap-6 md:grid-cols-2"><GlassLeaderboard aria-label="Jobs done" items={[{ id: 'a', name: 'Mina Sato', score: 2 + done, me: true }, { id: 'b', name: 'Tom Hale', score: 3 }, { id: 'c', name: 'Ira Volkova', score: 1 }]} />
        <GlassRadarChart aria-label="Good at" x="of" max={5} data={['Radios', 'Lamps', 'Bikes', 'Clocks'].map((of, i) => ({ of, mina: i === 0 ? 2 + done : 3, tom: 4 - i }))} series={[{ key: 'mina', label: 'Mina' }, { key: 'tom', label: 'Tom' }]} /></div>}
    </main>
    <GlassSheet open={!!job} onOpenChange={(o) => !o && setOpen(null)}><GlassSheetContent><GlassSheetTitle>{job?.what}</GlassSheetTitle><GlassSheetBody>{job && <Edit key={job.id} job={job} save={(c) => { change(job.id, c); setOpen(null); toast('Saved') }} pay={(c) => { change(job.id, { ...c, state: 'paid' }); setOpen(null); setPaper(job.id) }} />}</GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!printed} onOpenChange={(o) => !o && setPaper(null)}><GlassDialogContent><GlassDialogTitle>Receipt</GlassDialogTitle><GlassDialogDescription>Paid just now.</GlassDialogDescription>
      {printed && <GlassReceipt variant="bare" title="The Repair Desk" details={[{ label: 'Job', value: printed.id, copy: true }, { label: 'Pick-up', value: printed.pickup?.replace('T', ' ') ?? 'None' }]} items={bill(printed)} adjustments={printed.off ? [{ label: 'Regular', amount: -printed.off }] : undefined} payments={[{ label: 'Cash', amount: 100 }]} code={`https://desk.example/${printed.id}`}>Thank you.</GlassReceipt>}
      <GlassDialogFooter><GlassButton onClick={() => { change(printed!.id, { state: 'ready' }); setPaper(null); toast('Given back') }}>Give back</GlassButton><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog open={manual} onOpenChange={setManual}><GlassDialogContent className="max-w-xl"><GlassDialogTitle>Manual</GlassDialogTitle><GlassPdfViewer src={manual ? '/guide.pdf' : null} load={openPdf} aria-label="Manual" className="h-96" /><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassLockScreen locked={locked} onLockedChange={(l) => { say('locked', l); setLocked(l); if (!l) setNews([]) }} check={async (c) => { say('code', c); await wait(500); if (c === '0000') throw new Error('no server'); return c === '2468' }}>
      {news.length > 0 && <GlassItemGroup>{news.map((n, i) => <GlassItem key={i} title={n} description="At the counter" meta="now" />)}</GlassItemGroup>}
    </GlassLockScreen>
  </div>
}
function Edit({ job, save, pay }: { job: Job; save: (c: Partial<Job>) => void; pay: (c: Partial<Job>) => void }) {
  const [hours, setHours] = useState<number | null>(job.hours), [minutes, setMinutes] = useState<number | null>(job.minutes), [when, setWhen] = useState(job.pickup), [parts, setParts] = useState(job.parts)
  const now = { ...job, hours: hours ?? 0, minutes: minutes ?? 0, pickup: when, parts }
  return <GlassForm className="mx-auto max-w-xl" onSubmit={async (v: any) => { say('send', v); await wait(400); if (!hours && !minutes) return { hours: 'No work done yet.' }; pay(now) }}>
    <GlassField name="hours"><GlassFieldLabel>Time at the bench</GlassFieldLabel><GlassWheelPicker className="w-full"><GlassWheel aria-label="Hours" name="hours" unit="h" options={[0, 1, 2, 3, 4]} value={hours} onValueChange={(v) => setHours(v as number)} /><GlassWheel aria-label="Minutes" name="minutes" unit="min" loop options={[0, 15, 30, 45]} value={minutes} onValueChange={(v) => setMinutes(v as number)} /></GlassWheelPicker><GlassFieldError /></GlassField>
    <GlassSelect label="Add a part" value={null} placeholder="Choose" onValueChange={(v) => v && setParts((a) => (a.some((p) => p.id === v) ? a.map((p) => (p.id === v ? { ...p, quantity: p.quantity + 1 } : p)) : [...a, { id: v, title: v === 'cable' ? 'Cable' : 'Switch', price: v === 'cable' ? 6.35 : 3.2, quantity: 1 }]))} options={[{ value: 'cable', label: 'Cable' }, { value: 'switch', label: 'Switch' }]} />
    <GlassReceipt title="So far" prints={false} items={bill(now)} adjustments={job.off ? [{ label: 'Regular', amount: -job.off }] : undefined} className="w-full" />
    <GlassField name="when"><GlassFieldLabel>Pick-up</GlassFieldLabel><GlassBookingSlots variant="plain" className="w-full" required today="2027-01-03" slots={SLOTS} value={when} onValueChange={setWhen} hourCycle={24} /><GlassFieldError match="valueMissing">When do they come?</GlassFieldError></GlassField>
    <GlassFormMessage /><div className="flex justify-end gap-2"><GlassButton onClick={() => save(now)}>Save</GlassButton><GlassFormSubmit pendingLabel="Paying" successLabel="Paid">Paid</GlassFormSubmit></div>
  </GlassForm>
}
