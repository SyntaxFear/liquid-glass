// A tax return of a family: the months one worked, the address, the papers, where the money goes, and a talk with an adviser.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassNotificationBell, GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const STEPS = ['Income', 'Papers', 'Result', 'Advice'] as const
const TERMS = ['What you declare', 'What we keep', 'If something is wrong', 'Paying late', 'Getting money back', 'Who may see this']
const months = (a: string | null, b: string | null) => (a && b ? (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5) - +a.slice(5)) + 1 : 0)
export function App() {
  const [step, setStep] = useState<(typeof STEPS)[number]>('Income')
  const [from, setFrom] = useState<string | null>(null), [to, setTo] = useState<string | null>(null), [pay, setPay] = useState<number | null>(3000)
  const [files, setFiles] = useState<File[]>([])
  const [year, setYear] = useState('2026'), [read, setRead] = useState<string | number | null>(null)
  const [slots, setSlots] = useState<(string | { value: string; disabled?: boolean })[]>([]), [loading, setLoading] = useState(false), [when, setWhen] = useState<string | null>(null), [zone, setZone] = useState<string | null>('Europe/Lisbon')
  const [call, setCall] = useState<number | null>(null), [inCall, setInCall] = useState(false)
  const [terms, setTerms] = useState(false), [news, setNews] = useState<readonly GlassNotification[]>([])
  const [all, setAll] = useState(false)
  const tries = useRef(0), books = useRef(0), input = useRef<HTMLInputElement>(null)
  const tell = (title: string, description?: string) => setNews((n) => [{ id: 'n' + Math.random(), group: step, title, description, time: Date.now() }, ...n])
  const fetchMonth = async (m: string) => { say('fetch ' + m); setLoading(true); await wait(900); setSlots((s) => [...s.filter((x) => !(typeof x === 'string' ? x : x.value).startsWith(m)), ...(m === '2027-02' ? [] : ['11', '12', '20'].flatMap((d) => [{ value: `${m}-${d}T09:00`, disabled: d === '11' }, `${m}-${d}T14:30`, `${m}-${d}T17:30`]))]); setLoading(false) }
  useEffect(() => { if (step === 'Advice' && !slots.length) fetchMonth('2027-01') }, [step])
  const n = months(from, to) || 12, gross = n * (pay ?? 0)
  const flows = useMemo(() => { const k = year === '2026' ? 1 : 0.8, tax = gross * 0.2 * k, rest = gross * 0.1 * k; return [{ from: 'Salary', to: 'Gross', value: gross * k }, { from: 'Letting', to: 'Gross', value: year === '2026' ? 2400 : 0 }, { from: 'Gross', to: 'Income tax', value: tax }, { from: 'Gross', to: 'Social', value: rest }, { from: 'Gross', to: 'Yours', value: gross * k - tax - rest }, { from: 'Income tax', to: 'Schools', value: tax * 0.4 }, { from: 'Income tax', to: 'Roads', value: tax * 0.35 }, { from: 'Income tax', to: 'Hospitals', value: tax * 0.25 }] }, [gross, year])
  const local = (slot: string) => new Intl.DateTimeFormat('en', { timeZone: zone ?? 'UTC', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(slot + ':00Z'))
  return (
    <div className="min-h-dvh pb-24 text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#main">Dues</GlassNavbarBrand><GlassNavbarLinks aria-label="Steps">{STEPS.map((s) => <GlassNavbarLink key={s} href={'#' + s} current={s === step} onClick={(e) => { e.preventDefault(); setStep(s) }}>{s}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNotificationBell variant="plain" size="sm" items={news} onItemsChange={setNews} /></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto max-w-3xl px-4 pt-6"><h1 className="mb-4 text-2xl font-semibold">{step}</h1>
        {step === 'Income' && <GlassForm className="max-w-xl" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (++tries.current === 1) return { to: 'Your employer says otherwise.' }; tell('Income saved', `${months(from, to)} months`); setStep('Papers') }}>
          <GlassFieldRow><GlassField name="from"><GlassFieldLabel>Worked from</GlassFieldLabel><GlassMonthPicker required today="2026-12-20" min="2024-01" max="2026-12" value={from} onValueChange={(m) => { say('from ' + m); setFrom(m) }} className="w-full" /><GlassFieldError match="valueMissing">Choose the first month.</GlassFieldError></GlassField>
            <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker required today="2026-12-20" min={from ?? '2024-01'} max="2026-12" value={to} onValueChange={(m) => { say('to ' + m); setTo(m) }} className="w-full" /><GlassFieldError match="valueMissing">Choose the last month.</GlassFieldError><GlassFieldError match="rangeUnderflow">This is before the first month.</GlassFieldError></GlassField></GlassFieldRow>
          <GlassField name="pay"><GlassFieldLabel>A month</GlassFieldLabel><GlassNumberInput value={pay} onValueChange={(v: number | null) => setPay(v)} min={0} step={100} /></GlassField>
          <GlassAddressInput legend="Where you live" name="home" required defaultValue={{ country: 'DE' }} countries={['DE', 'FR', 'GB', 'JP']} />
          <div className="flex items-center gap-3"><GlassFormMessage /><GlassSoftButton onClick={() => setTerms(true)}>The rules</GlassSoftButton><GlassFormSubmit className="ms-auto">Next</GlassFormSubmit></div></GlassForm>}
        {step === 'Papers' && <div className="flex flex-col gap-4"><input ref={input} type="file" multiple hidden data-testid="file" onChange={(e) => { const l = [...(e.target.files ?? [])]; setFiles((f) => [...f, ...l]); e.target.value = '' }} /><div><GlassButton onClick={() => input.current?.click()}>Add papers</GlassButton></div>
          <GlassQuickLook files={files} actions={(f: any, i: number) => <GlassSoftButton size="lg" variant="bare" onClick={() => { setFiles((x) => x.filter((_, k) => k !== i)); toast(`${f.name} removed`, { action: { label: 'Undo', onAction: () => setFiles((x) => [...x.slice(0, i), f, ...x.slice(i)]) } }) }}>Remove</GlassSoftButton>}><div className="flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>{!files.length && <p>No papers yet.</p>}<div><GlassButton onClick={() => setStep('Result')}>Next</GlassButton></div></div>}
        {step === 'Result' && <div className="flex flex-col gap-4"><div className="flex items-center justify-between"><p data-testid="sum">{n} months, €{gross.toLocaleString('en')}</p><GlassTabs aria-label="Year" size="sm" value={year} onValueChange={(y) => { setYear(y); setRead(null) }} options={[{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }]} /></div>
          <GlassPanel className="p-4"><GlassSankeyChart aria-label="Where it goes" data={flows} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} active={read} onActiveChange={(a) => { say('read ' + a); setRead(a) }} height={300} nodes={[{ id: 'Income tax', tone: 'orange' }, { id: 'Yours', tone: 'green' }]} /></GlassPanel><p>{read == null ? 'Point at a band.' : typeof read === 'number' ? `${flows[read].from} to ${flows[read].to}` : read}</p><div className="flex gap-3"><GlassSoftButton onClick={() => setStep('Income')}>Change the income</GlassSoftButton><GlassButton onClick={() => setStep('Advice')}>Ask an adviser</GlassButton></div></div>}
        {step === 'Advice' && <div className="flex flex-col gap-5"><div className="flex items-center gap-3"><span id="z" className="shrink-0 text-sm">You are in</span><GlassTimeZonePicker aria-labelledby="z" value={zone} onValueChange={setZone} date="2027-01-12" /></div>
          <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (++books.current === 1) { setSlots((s) => s.map((x) => (x === v.when ? { value: v.when, disabled: true } : x))); setWhen(null); return { when: 'Somebody was faster.' } } tell('A talk is booked', local(v.when)); toast.success('Booked', { description: local(v.when) }) }}>
            <GlassField name="when"><GlassFieldLabel>A talk with an adviser</GlassFieldLabel><GlassBookingSlots required today="2026-12-20" min="2026-12-20" max="2027-03-31" loading={loading} slots={slots} value={when} onValueChange={(v) => { say('slot ' + v); setWhen(v) }} onMonthChange={fetchMonth} className="w-full">{when ? `For you that is ${local(when)}.` : 'Times are in Greenwich.'}</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
            <div className="flex gap-3"><GlassFormMessage /><GlassSoftButton onClick={() => setInCall(true)}>Call now</GlassSoftButton><GlassSoftButton onClick={() => setAll(true)}>All messages</GlassSoftButton><GlassFormSubmit className="ms-auto">Book</GlassFormSubmit></div></GlassForm></div>}
      </main>
      <GlassDialog open={inCall} onOpenChange={(o) => { setInCall(o); if (!o) setCall(null) }}><GlassDialogContent><GlassDialogTitle>An adviser</GlassDialogTitle><div className="py-4">{call ? <GlassCallControls key="c" showLabels startedAt={call}><GlassCallControl kind="microphone" autoFocus /><GlassCallControl kind="speaker" /><GlassCallControl kind="captions" /><GlassCallAction kind="leave" onAction={() => { setCall(null); setInCall(false); tell('Talk ended') }} /></GlassCallControls> : <GlassCallControls key="r" showLabels status="Nobody waits before you"><GlassCallAction kind="decline" label="Not now" onAction={() => setInCall(false)} /><GlassCallAction kind="answer" label="Call" onAction={async () => { await wait(900); setCall(Date.now()) }} /></GlassCallControls>}</div></GlassDialogContent></GlassDialog>
      <GlassSheet open={all} onOpenChange={setAll} side="right"><GlassSheetContent><GlassSheetTitle>Messages</GlassSheetTitle><GlassSheetBody><GlassNotificationCenter variant="bare" aria-label="Messages" title={null} className="w-full" items={news} onItemsChange={setNews} /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={terms} onOpenChange={setTerms}><GlassDialogContent className="w-[30rem]"><GlassDialogTitle>The rules</GlassDialogTitle><div className="relative overflow-hidden rounded-xl"><GlassScrollProgress className="absolute" /><div className="h-72 overflow-y-auto" tabIndex={0} role="group" aria-label="The rules">{TERMS.map((t) => <section key={t}><h3 className="pt-3 font-semibold">{t}</h3><p className="text-sm leading-6">{'You say what came in and what went out, as well as you know it. We ask the others. Where the two differ you hear from us before anybody else does. '.repeat(3)}</p></section>)}</div></div><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog><GlassToaster />
    </div>
  )
}
