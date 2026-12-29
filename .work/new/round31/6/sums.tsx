// Time Zone Picker: (computer) an assistant plans a call and sees both clocks; (phone) a traveller changes her zone in settings, in a sheet; (developer) a profile saved through a form, begun with `local`, with a "use mine" button.
// Country Picker: (computer) a parent fills a visa form, countries that open a list of regions; (phone) a seller; (developer) a shop whose page changes its language, a "same as billing" switch.
// Booking Slots: (computer) someone moves an appointment, and it was just taken; (phone) a barber's page with a choice of who; (developer) times fetched by month, a length of 30 or 60 minutes.
// Calculator: (computer) an accountant with the number keys who copies the result into a field; (phone) friends split a bill; (developer) in a dialog's form, with a total of the page's own.
import { useEffect, useMemo, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export function Call() {
  const [zone, setZone] = useState<string | null>('Europe/London')
  const at = new Date('2026-10-16T12:00:00Z')
  return <div className="w-80"><GlassTimeZonePicker aria-label="Their zone" className="w-full" clearable value={zone} onValueChange={setZone} suggested={['local', 'Asia/Tokyo', 'Europe/London']} suggestedLabel="Often" /><p data-there="">{zone ? at.toLocaleTimeString('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }) : 'no zone'}</p></div>
}
export function Profile() {
  const [zone, setZone] = useState<string | null>(null)
  return <GlassSheet><GlassSheetTrigger>Settings</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><GlassSheetBody>
    <GlassForm onSubmit={async (values) => { say(values); await wait(100) }}><GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker required value={zone} onValueChange={setZone} className="w-full" /><GlassFieldError match="valueMissing">Choose a zone.</GlassFieldError></GlassField>
      <GlassButton onClick={() => setZone(Intl.DateTimeFormat().resolvedOptions().timeZone)}>Use mine</GlassButton><GlassFormMessage sent="Saved." /><GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
}

const REGIONS: Record<string, string[]> = { US: ['Alabama', 'Texas'], CA: ['Ontario', 'Quebec'] }
export function Visa() {
  const [bill, setBill] = useState<string | null>(null)
  const [same, setSame] = useState(true)
  const [ship, setShip] = useState<string | null>(null)
  const [region, setRegion] = useState<string | null>(null)
  return (
    <GlassForm className="w-80" onSubmit={async (values) => { say(values); await wait(100) }}>
      <GlassField name="bill"><GlassFieldLabel>Country</GlassFieldLabel><GlassCountryPicker required suggested={['GE', 'US']} value={bill} onValueChange={(next) => { setBill(next); setRegion(null); if (same) setShip(next) }} className="w-full" /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
      {bill && REGIONS[bill] && <GlassField name="region"><GlassFieldLabel>Region</GlassFieldLabel><GlassSelect value={region} onValueChange={(v) => setRegion(v)} options={REGIONS[bill].map((value) => ({ value, label: value }))} className="w-full" /></GlassField>}
      <GlassButton onClick={() => { setSame(!same); if (!same) setShip(bill) }}>{same ? 'Send elsewhere' : 'Send to the same'}</GlassButton>
      <GlassField name="ship"><GlassFieldLabel>Send to</GlassFieldLabel><GlassCountryPicker disabled={same} value={ship} onValueChange={setShip} countries={['GE', 'US', 'CA', 'FR', 'DE']} className="w-full" /></GlassField>
      <GlassButton onClick={() => { const r = document.documentElement; r.lang = r.lang === 'de' ? 'en' : 'de' }}>Language</GlassButton>
      <GlassFormSubmit>Go on</GlassFormSubmit>
    </GlassForm>
  )
}

const day = (d: number, h: number, m = 0) => `2026-10-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
export function Move() {
  const [slots, setSlots] = useState([day(16, 9), day(16, 10), day(16, 15), day(19, 9), day(19, 18)])
  const [slot, setSlot] = useState<string | null>(day(16, 9))
  const [note, setNote] = useState('')
  return <div><GlassBookingSlots aria-label="Appointment" today="2026-10-14" slots={slots} value={slot} onValueChange={(v) => { setSlot(v); setNote('') }}>Times are in Tbilisi.</GlassBookingSlots>
    <GlassButton disabled={!slot} onClick={async () => { await wait(150); if (slot === day(16, 10)) { setSlots((all) => all.filter((one) => one !== slot)); setNote('That time has just been taken.') } else setNote(`Moved to ${slot}`) }}>Move it</GlassButton><p role="status">{note}</p><p data-slot-now="">{String(slot)}</p></div>
}
export function Barber() {
  const [who, setWho] = useState('nika'), [long, setLong] = useState('30'), [month, setMonth] = useState('2026-10'), [got, setGot] = useState<Record<string, string[]>>({}), [slot, setSlot] = useState<string | null>(null)
  const key = `${who} ${month}`
  useEffect(() => { if (got[key]) return; let on = true; void wait(400).then(() => on && setGot((all) => ({ ...all, [key]: [3, 9, 17].flatMap((d) => [9, 10, 14, 17].filter((h) => (h + d + who.length) % 3).flatMap((h) => [`${month}-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:00`, `${month}-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:30`])) }))); return () => { on = false } }, [key])
  const slots = useMemo(() => Object.entries(got).filter(([k]) => k.startsWith(who)).flatMap(([, all]) => all).filter((one) => long === '30' || one.endsWith(':00')), [got, who, long])
  return <div><GlassTabs aria-label="Who" value={who} onValueChange={(v) => { setWho(v); setSlot(null) }} options={[{ value: 'nika', label: 'Nika' }, { value: 'levani', label: 'Levani' }]} /><GlassTabs aria-label="How long" value={long} onValueChange={setLong} options={[{ value: '30', label: '30 min' }, { value: '60', label: '60 min' }]} />
    <GlassBookingSlots className="w-full" aria-label="Haircut" today="2026-10-01" min="2026-10-01" slots={slots} loading={!got[key]} onMonthChange={setMonth} value={slot} onValueChange={setSlot} /><p data-slot-now="">{String(slot)}</p></div>
}

export function Bill() {
  const [sum, setSum] = useState<number | null>(null), [n, setN] = useState(3)
  return <div><GlassCalculator className="w-full" onValueChange={setSum} onResult={(v, line) => say([v, line])} /><p data-each="">{sum === null ? '-' : (sum / n).toFixed(2)}</p><GlassButton onClick={() => setN(n + 1)}>One more</GlassButton></div>
}
export function Costs() {
  const [total, setTotal] = useState<number | null>(12.5)
  const [open, setOpen] = useState(false)
  return <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Costs</GlassDialogTrigger><p data-total="">{String(total)}</p><GlassDialogContent><GlassDialogTitle>Costs</GlassDialogTitle><form onSubmit={(event) => { event.preventDefault(); say('sent'); setOpen(false) }} className="flex flex-col gap-3"><GlassInput aria-label="What" /><GlassCalculator size="sm" value={total} onValueChange={setTotal} /><GlassButton onClick={() => setTotal(100)}>Set 100</GlassButton><GlassButton type="submit">Save</GlassButton></form></GlassDialogContent></GlassDialog>
}
