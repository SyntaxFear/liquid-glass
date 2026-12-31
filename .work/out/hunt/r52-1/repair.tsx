import { useEffect, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassDrawingCanvas, drawingToPng, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { formatFileSize, GlassFileThumb } from '@/components/liquid-glass/glass-file'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const W: any = window
const log = (...a: any[]) => (W.heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const Bike = () => <svg role="img" aria-label="A bicycle from the side" viewBox="0 0 480 260" className="block w-full bg-[#e4ebf2] text-[#3d5066]" fill="none" stroke="currentColor" strokeWidth="7"><circle cx="120" cy="170" r="62" /><circle cx="360" cy="170" r="62" /><path d="M120 170l70-90h130l40 90M190 80l50 90h-120M320 80l-80 90M170 60h45M320 80l-8-30h36" /></svg>
const Label = ({ serial }: { serial: string }) => <div className="bg-[#f4efe4] p-5 text-[9px] leading-4 text-[#3b342a]"><p className="text-center text-[12px] font-semibold tracking-[.2em]">HALDEN CYCLES</p><p className="flex justify-between border-b border-[#3b342a]/15"><span>Serial</span><span>{serial}</span></p><p className="flex justify-between border-b border-[#3b342a]/15"><span>Made</span><span>Riga, 2019</span></p><p className="mt-1">Torque of the seat bolt 6 Nm. Grease the head set once a year. Not for loads above 120 kg.</p></div>
type Step = 'in' | 'work' | 'ready' | 'gone'
type Job = { id: string; name: string; phone: string; serial: string; what: string; mark: GlassDrawing | null; step: Step; time: { ms: number; at: number | null }; laps: number[]; files: GlassQuickLookFile[] }
const text = (w: string) => `data:text/plain,${encodeURIComponent(w)}`
const photo = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="${c}"/><circle cx="300" cy="400" r="140" fill="none" stroke="#222" stroke-width="16"/><circle cx="650" cy="400" r="140" fill="none" stroke="#222" stroke-width="16"/></svg>`)}`
const start: Job[] = [
  { id: 'a', name: 'Nino Kapanadze', phone: '5551234567', serial: '20264410', what: 'Brakes', mark: null, step: 'in', time: { ms: 0, at: null }, laps: [], files: [{ name: 'Front wheel.svg', size: 1200, src: photo('#cfe3d4') }, { name: 'Note.md', size: 90, src: text('# Please\n\nThe front brake squeals when it rains.\n') }, { name: 'Bill of 2024.csv', size: 80, src: text('What,Lari\nChain,60\nWork,45\n') }] },
  { id: 'b', name: 'Tomás Rivera', phone: '5559871234', serial: '19990001', what: 'Gears', mark: null, step: 'work', time: { ms: 754000, at: null }, laps: [], files: [] },
  { id: 'c', name: 'Aiko Mori', phone: '5550001111', serial: '20238812', what: 'Wheel', mark: null, step: 'ready', time: { ms: 3600000 * 2, at: null }, laps: [], files: [] },
]
const STEPS: { value: Step; label: string }[] = [{ value: 'in', label: 'Taken in' }, { value: 'work', label: 'On the stand' }, { value: 'ready', label: 'Ready' }, { value: 'gone', label: 'Fetched' }]
export function Repair() {
  const [jobs, setJobs] = useState<Job[] | null>(null)
  const [page, setPage] = useState('Jobs')
  const [open, setOpen] = useState<string | null>(null)
  const [taking, setTaking] = useState(false)
  const [ask, setAsk] = useState<Job | null>(null)
  const [period, setPeriod] = useState('week')
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { const t = setTimeout(() => setJobs(start), 600); return () => clearTimeout(t) }, [])
  const edit = (id: string, f: Partial<Job> | ((j: Job) => Partial<Job>)) => setJobs((all) => all!.map((j) => j.id === id ? { ...j, ...(typeof f === 'function' ? f(j) : f) } : j))
  const job = jobs?.find((j) => j.id === open)
  const go = (n: string) => ({ href: '#' + n, current: page === n, onClick: (e: any) => { e.preventDefault(); setPage(n); setOpen(null) } })
  const past = period === 'week' ? [6, 5, 3, 2] : period === 'month' ? [31, 28, 22, 20] : [0, 0, 0, 0]
  const reach = STEPS.map((s, i) => ({ label: s.label, value: past[i] + (jobs ?? []).filter((j) => STEPS.findIndex((x) => x.value === j.step) >= i).length }))
  return <div className="flow-root min-h-screen bg-white text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#Jobs">Halden</GlassNavbarBrand><GlassNavbarLinks>{['Jobs', 'Numbers'].map((n) => <GlassNavbarLink key={n} {...go(n)}>{n}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => setTaking(true)}>Take one in</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-4 flex items-center gap-3"><h1 className="text-xl font-semibold">{job ? job.name : page}</h1><Switch className="ms-auto" label="Dark" checked={dark} onChange={setDark} /></div>
      {page === 'Jobs' && !job && <GlassSkeleton loading={!jobs} lines={4}>{jobs && <GlassPanel className="p-2"><GlassItemGroup aria-label="Jobs">{jobs.map((j) => <GlassItem key={j.id} title={j.name} description={`${j.what} · ${maskText('SN-####-####', j.serial)}`} meta={STEPS.find((s) => s.value === j.step)!.label} onClick={() => setOpen(j.id)} />)}</GlassItemGroup></GlassPanel>}</GlassSkeleton>}
      {page === 'Numbers' && <>
        <GlassTabs aria-label="Time" value={period} onValueChange={setPeriod} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'none', label: 'Today' }]} />
        <GlassFunnelChart className="mt-6 max-w-xl" aria-label="From the door to the door" data={reach} xLabel="Step" valueLabel="Bicycles" onActiveChange={(i) => log('active', i)} />
        <p className="mt-4 text-sm">Ready is one that waits to be fetched.</p>
      </>}
      {page === 'Jobs' && job && <div className="grid items-start gap-6 md:grid-cols-2">
        <GlassSoftButton className="md:col-span-2 justify-self-start" onClick={() => setOpen(null)}>All jobs</GlassSoftButton>
        <GlassPanel className="grid gap-3 p-5"><p className="font-semibold">Time on the stand</p>
          <GlassStopwatch key={job.id} variant="plain" className="w-full" aria-label="Time on the stand" precision={1} defaultValue={job.time.at ? job.time.ms + Date.now() - job.time.at : job.time.ms} defaultRunning={!!job.time.at} laps={job.laps} onLapsChange={(l) => { log('laps', l.length); edit(job.id, { laps: l }) }} onRunningChange={(r, ms) => { log('run', r, Math.round(ms / 100)); edit(job.id, { time: { ms, at: r ? Date.now() : null }, ...(r && job.step === 'in' ? { step: 'work' as Step } : {}) }) }} onReset={() => { log('reset'); edit(job.id, { time: { ms: 0, at: null } }) }} />
          <p data-cost className="text-sm">{job.time.at ? 'Running' : `${Math.ceil(job.time.ms / 60000)} minutes, ${Math.ceil(job.time.ms / 60000) * 2} lari`}</p>
        </GlassPanel>
        <GlassPanel className="grid gap-3 p-5"><GlassSelect label="Where it is" value={job.step} onValueChange={(s) => { const was = job.step; if (s === 'gone' && job.step !== 'ready') return setAsk(job); edit(job.id, { step: s as Step }); toast(`${job.name}: ${STEPS.find((x) => x.value === s)!.label}`, { action: { label: 'Undo', onAction: () => edit(job.id, { step: was }) } }) }} options={STEPS} />
          <p className="text-sm">{job.what}, {maskText('### ### ####', job.phone)}</p>
          <GlassMagnifier className="rounded-2xl" size="sm" label="Read the label"><Label serial={maskText('SN-####-####', job.serial)} /></GlassMagnifier></GlassPanel>
        <GlassPanel className="grid gap-3 p-5"><p className="font-semibold">Where it is broken</p><GlassDrawingCanvas aria-label="Mark on the bicycle" size="sm" value={job.mark} onValueChange={(d) => { log('mark', d?.strokes.length ?? null); edit(job.id, { mark: d }) }}><Bike /></GlassDrawingCanvas>
          <GlassSoftButton disabled={!job.mark} onClick={() => { const src = drawingToPng(job.mark, { background: '#ffffff' }); edit(job.id, (j) => ({ files: [...j.files.filter((f) => f.name !== 'Mark.png'), { name: 'Mark.png', size: src.length, src }] })); toast('Put with the files') }}>Put with the files</GlassSoftButton></GlassPanel>
        <GlassPanel className="grid gap-2 p-5"><p className="font-semibold">Files</p>
          {job.files.length ? <GlassQuickLook files={job.files} actions={(f) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${(f as any).name}`} onClick={() => { const was = job.files; edit(job.id, { files: was.filter((o) => o !== f) }); toast(`${(f as any).name} deleted`, { action: { label: 'Undo', onAction: () => edit(job.id, { files: was }) } }) }}><Glyph name="trash" /></GlassSoftButton>}>
            <GlassItemGroup>{job.files.map((f, i) => <GlassItem key={f.name} asChild title={f.name} meta={formatFileSize(f.size ?? 0, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook> : <p className="text-sm">None yet</p>}</GlassPanel>
      </div>}
    </main>
    <GlassSheet side="right" open={taking} onOpenChange={setTaking}><GlassSheetContent className="sm:w-[34rem]"><GlassSheetTitle>Take one in</GlassSheetTitle>
      <GlassForm onSubmit={async (v: any) => { log('sent', { ...v, mark: String(v.mark).slice(0, 14) }); await wait(700); if (/^0/.test(v.serial)) return { serial: 'We never made this one.' }; const id = 'n' + Date.now(); setJobs((all) => [{ id, name: v.name, phone: v.phone, serial: v.serial, what: v.what, mark: null, step: 'in', time: { ms: 0, at: null }, laps: [], files: v.mark ? [{ name: 'Mark.png', size: 900, src: v.mark }] : [] }, ...(all ?? [])]); setTaking(false); setPage('Jobs'); setOpen(null); toast(`${v.name} is in the list`) }}>
        <GlassSheetBody className="grid gap-5 pb-4">
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required inputMode="none" className="w-full" /><GlassFieldError match="valueMissing">Whose is it?</GlassFieldError></GlassField>
          <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassMaskedInput required mask="### ### ####" inputMode="none" className="w-full" /><GlassFieldError match="valueMissing">Enter the number.</GlassFieldError><GlassFieldError match="customError">Ten digits, please.</GlassFieldError></GlassField>
          <GlassField name="serial"><GlassFieldLabel>Serial number</GlassFieldLabel><GlassMaskedInput required mask="SN-####-####" inputMode="none" className="w-full" /><GlassFieldHint>Under the pedals.</GlassFieldHint><GlassFieldError match="valueMissing">Enter the serial number.</GlassFieldError></GlassField>
          <GlassVirtualKeyboard size="sm" className="w-full" extra={['-']} labels={{ enter: 'done' }} />
          <GlassField name="what"><GlassFieldLabel>What it is</GlassFieldLabel><GlassSelect required className="w-full" placeholder="Choose" options={['Brakes', 'Gears', 'Wheel', 'Frame'].map((v) => ({ value: v, label: v }))} /><GlassFieldError match="valueMissing">Say what it is.</GlassFieldError></GlassField>
          <GlassField name="mark"><GlassFieldLabel>Mark the place</GlassFieldLabel><GlassDrawingCanvas colors={['#ff383c']} defaultBrush={{ thickness: 8 }} required><Bike /></GlassDrawingCanvas><GlassFieldError match="valueMissing">Mark the place first.</GlassFieldError></GlassField>
        </GlassSheetBody>
        <GlassSheetFooter><GlassFormMessage /><GlassSheetClose>Not now</GlassSheetClose><GlassFormSubmit pendingLabel="Taking in" successLabel="Taken">Take in</GlassFormSubmit></GlassSheetFooter>
      </GlassForm></GlassSheetContent></GlassSheet>
    <GlassDialog alert open={!!ask} onOpenChange={(o) => !o && setAsk(null)}><GlassDialogContent><GlassDialogTitle>It is not ready yet</GlassDialogTitle><GlassDialogDescription>Has {ask?.name} really fetched it?</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>No</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { edit(ask!.id, { step: 'gone' }) }}>Yes, fetched</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
