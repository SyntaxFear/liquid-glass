import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const MINUTE = 60_000
const H = Array.from({ length: 24 }, (_, i) => i), M = Array.from({ length: 12 }, (_, i) => i * 5)

export const Usage = () => {
  const [size, setSize] = useState('Medium'); const [hour, setHour] = useState(1); const [minute, setMinute] = useState(30)
  const [time, setTime] = useState(45 * MINUTE)
  return <div className="flex flex-wrap items-center gap-6">
    <GlassWheelPicker aria-label="Size" options={['Small', 'Medium', 'Large']} defaultValue="Medium" onValueChange={setSize} />
    <GlassWheelPicker aria-label="Cook for">
      <GlassWheel aria-label="Hours" unit="hours" options={H} value={hour} onValueChange={setHour} />
      <GlassWheel aria-label="Minutes" unit="min" loop options={M} value={minute} onValueChange={setMinute} />
    </GlassWheelPicker>
    <GlassDurationPicker aria-label="Cook for" defaultValue={45 * MINUTE} step={5} onValueChange={setTime} />
    <GlassDurationPicker aria-label="Rest" units={['minutes', 'seconds']} min={0.5 * MINUTE} max={10 * MINUTE} />
    <output data-out="">{size} {hour}:{minute} {time / MINUTE}</output>
  </div>
}
/** A form as the page of Form has it, with all four in it. */
export const Order = () => {
  const [round, setRound] = useState(0)
  return <GlassForm className="flex w-full max-w-xl flex-col gap-5" onSubmit={async (v: any) => { log('sent')(v); await new Promise((r) => setTimeout(r, 200)) }}>
    <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Ada" className="w-full" /></GlassField>
    <GlassField name="size"><GlassFieldLabel>Size</GlassFieldLabel><GlassWheelPicker required defaultValue={null} options={['Small', 'Medium', 'Large']} /><GlassFieldError match="valueMissing">Choose a size.</GlassFieldError></GlassField>
    <GlassField name="length"><GlassFieldLabel>How long</GlassFieldLabel><GlassDurationPicker required step={15} min={30 * MINUTE} max={180 * MINUTE} /><GlassFieldHint>Up to three hours</GlassFieldHint><GlassFieldError match="valueMissing">Choose a length.</GlassFieldError></GlassField>
    <GlassField name="month"><GlassFieldLabel>Billing month</GlassFieldLabel><GlassMonthPicker required today="2026-10-16" min="2025-03" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
    <GlassField name="visit"><GlassFieldLabel>Visit</GlassFieldLabel><GlassBookingSlots required today="2026-10-16" slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }, '2026-10-20T14:00']} /><GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
    <GlassFormMessage sent="Sent." />
    <div className="flex gap-3"><GlassFormSubmit pendingLabel="Sending" successLabel="Sent">Send</GlassFormSubmit><GlassButton type="reset">Reset</GlassButton></div>
  </GlassForm>
}
/** A birthday from three wheels; the days follow the month. */
export const Birthday = () => {
  const [m, setM] = useState(1), [d, setD] = useState(31), [y, setY] = useState(2024)
  const days = new Date(y, m, 0).getDate()
  return <form><GlassWheelPicker aria-label="Birthday">
    <GlassWheel aria-label="Month" name="m" options={['Jan', 'Feb', 'Mar', 'Apr'].map((label, i) => ({ value: i + 1, label }))} value={m} onValueChange={setM} />
    <GlassWheel aria-label="Day" name="d" options={Array.from({ length: days }, (_, i) => i + 1)} value={d} onValueChange={setD} />
    <GlassWheel aria-label="Year" name="y" options={[2023, 2024, 2025]} value={y} onValueChange={setY} />
  </GlassWheelPicker><output data-out="">{y}-{m}-{d}</output></form>
}
/** Sizes that are fetched, shown when they come. */
export const Fetched = () => {
  const [o, set] = useState<string[]>([]); w.come = set
  const [v, setV] = useState<string | null>(null)
  return <form><GlassWheelPicker aria-label="Size" name="own" options={o} /><GlassWheelPicker aria-label="B" name="def" options={o} defaultValue="Medium" /><GlassWheelPicker aria-label="C" name="mine" options={o} value={v} onValueChange={setV} /></form>
}
/** A timer: the wheels give way to the time that is left, and come back. */
export const Timer = () => {
  const [left, setLeft] = useState(5 * MINUTE), [on, setOn] = useState(false)
  useEffect(() => { if (!on) return; const t = setInterval(() => setLeft((n) => n - 1000), 1000); return () => clearInterval(t) }, [on])
  return <div>{on ? <p data-out="">{left}</p> : <GlassDurationPicker aria-label="Timer" units={['minutes', 'seconds']} value={left} onValueChange={setLeft} max={59 * MINUTE} />}<GlassButton onClick={() => setOn(!on)}>{on ? 'Stop' : 'Start'}</GlassButton></div>
}
/** Kept elsewhere: a server that answers late, or rounds to a quarter. */
export const Kept = () => {
  const [v, set] = useState(60 * MINUTE), [m, setM] = useState<string | null>('2026-10'), [q, setQ] = useState(30 * MINUTE)
  return <form><GlassDurationPicker aria-label="Late" name="late" step={5} value={v} onValueChange={(n) => setTimeout(() => set(n), 700)} />
    <GlassDurationPicker aria-label="Quarter" name="quarter" value={q} onValueChange={(n) => setQ(Math.round(n / (15 * MINUTE)) * 15 * MINUTE)} />
    <GlassMonthPicker aria-label="Month" name="month" today="2026-10-16" value={m} onValueChange={(n) => setTimeout(() => setM(n), 700)} /></form>
}
export const Units = () => <div className="flex flex-col gap-3"><GlassDurationPicker aria-label="Only minutes" units={['minutes']} onValueChange={log('u')} /><GlassDurationPicker aria-label="M and s" units={['minutes', 'seconds']} /></div>
/** Meeting: a visit in a dialog, whose times are fetched as it opens and month by month. */
export const Visit = () => {
  const [open, setOpen] = useState(false), [slot, setSlot] = useState<string | null>(null), [slots, setSlots] = useState<string[]>([]), [loading, setLoading] = useState(false)
  const load = (month: string) => { log('months')(month); setLoading(true); setTimeout(() => { setSlots((s) => [...s, `${month}-21T09:00`, `${month}-21T09:30`, `${month}-28T15:00`]); setLoading(false) }, 400) }
  return <div><p data-out="">{slot ?? 'none'}</p><GlassDialog open={open} onOpenChange={(o) => { setOpen(o); if (o && !slots.length) load('2026-10') }}><GlassDialogTrigger asChild><GlassButton>Book</GlassButton></GlassDialogTrigger><GlassDialogContent className="max-w-2xl"><GlassDialogTitle>Visit</GlassDialogTitle><GlassBookingSlots variant="plain" aria-label="Visit" today="2026-10-16" slots={slots} loading={loading} onMonthChange={load} value={slot} onValueChange={(v) => { setSlot(v); setOpen(false) }} /></GlassDialogContent></GlassDialog></div>
}
/** Slots of a server's own words: with seconds and a zone. */
export const Zoned = () => { const s = ['2026-10-16T09:00:00Z', '2026-10-16T09:30:00Z']; const [v, set] = useState<string | null>(null); return <div><GlassBookingSlots aria-label="V" today="2026-10-16" slots={s} value={v} onValueChange={set} /><p data-out="">{String(s.includes(v ?? ''))}</p></div> }
/** Beside what was there. */
export const Beside = () => <div className="flex max-w-3xl flex-wrap items-start gap-4"><GlassMonthPicker aria-label="M" today="2026-10-16" defaultValue="2026-10" /><GlassDatePicker aria-label="D" defaultValue="2026-10-16" /><GlassMonthPicker aria-label="M" today="2026-10-16" disabled /><GlassDatePicker aria-label="D" disabled /><GlassDurationPicker aria-label="T" defaultValue={90 * MINUTE} /><GlassWheelPicker aria-label="S" options={['Small', 'Medium', 'Large']} defaultValue="Medium" /><GlassBookingSlots aria-label="V" today="2026-10-16" slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }, '2026-10-16T17:30']} defaultValue="2026-10-16T09:30" /></div>
