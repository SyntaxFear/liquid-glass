import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarAction, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const W = (typeof window === 'undefined' ? {} : window) as any
W.taken ??= new Set<string>(); W.log = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const times = ['09:00', '09:30', '11:00', '14:00', '14:30', '17:30']
const month = async (m: string) => {
  W.log.push('month ' + m); await wait(800)
  if (m === '2026-12') return []
  return Array.from({ length: 28 }, (_, i) => i + 1).filter((d) => d % 3 === 1 && (m !== '2026-10' || d >= 16)).flatMap((d) => times.map((t) => `${m}-${String(d).padStart(2, '0')}T${t}`)).filter((t) => !W.taken.has(t))
}
const COOKIES = [{ id: 'need', label: 'Necessary', description: 'Your booking.', required: true }, { id: 'stat', label: 'Statistics', description: 'Which pages are read.' }]
type Order = { slot: string; people: number; mins: number; name: string }

export function Visit() {
  const { choice, ask } = useCookieConsent()
  const [slots, setSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [slot, setSlot] = useState<string | null>(null)
  const [people, setPeople] = useState<number | null>(2)
  const [mins, setMins] = useState<number | null>(30)
  const [order, setOrder] = useState<Order | null>(null)
  const [kind, setKind] = useState<'pending' | 'done' | 'error' | 'warning'>('pending')
  const [problem, setProblem] = useState('')
  const load = useCallback(async (m: string) => { setLoading(true); const more = await month(m); setSlots((all) => [...all.filter((t) => !t.startsWith(m)), ...more]); setLoading(false) }, [])
  useEffect(() => void load('2026-10'), [load])
  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget)) as any
    W.log.push('sent ' + JSON.stringify(form)); setProblem('')
    if (W.taken.has(form.slot)) { setProblem('That time was taken a moment ago.'); void load(form.slot.slice(0, 7)); return }
    setOrder({ slot: form.slot, people: +form.people, mins: +form.mins, name: form.name }); setKind('pending')
    await wait(1200); setKind(W.fail ? 'error' : 'done')
  }
  const again = async () => { setKind('pending'); W.fail = false; await wait(800); setKind('done') }
  return (
    <>
      <GlassNavbar className="sticky top-3 z-30"><GlassNavbarBrand href="#">Clinic</GlassNavbarBrand><GlassNavbarActions><GlassNavbarAction onClick={ask}>Cookies</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <GlassCookieConsent categories={COOKIES} policy={<a href="#p">Read more</a>} onConsent={(c) => W.log.push('cookies ' + JSON.stringify(c))} />
      <main id="main" className="mx-auto max-w-3xl p-4 pt-8" data-stat={String(choice?.stat)}>
        {order ? (
          <GlassResultPage autoFocus kind={kind} title={kind === 'pending' ? 'Asking the clinic' : kind === 'done' ? 'See you soon' : 'Nothing was booked'}
            details={kind === 'done' ? <GlassDescriptionList><GlassDescriptionItem label="Time" copy>{order.slot}</GlassDescriptionItem><GlassDescriptionItem label="People">{order.people}</GlassDescriptionItem></GlassDescriptionList> : undefined}
            actions={kind === 'done' ? <>
              <GlassResultPageAction onClick={() => { setOrder(null); setSlot(null) }}>Book another</GlassResultPageAction>
              <GlassDialog><GlassDialogTrigger asChild><GlassResultPageAction variant="quiet">Cancel the visit</GlassResultPageAction></GlassDialogTrigger>
                <GlassDialogContent><GlassDialogTitle>Cancel the visit?</GlassDialogTitle>
                  <GlassHoldButton variant="soft" size="lg" className="w-full" pendingLabel="Cancelling" successLabel="Cancelled" errorLabel="Did not work, hold again" onConfirm={async () => { await wait(600); if (W.bad) { W.bad = false; throw new Error('no') } setOrder(null); setSlot(null) }} onConfirmError={() => W.log.push('hold failed')}>Hold to cancel</GlassHoldButton>
                </GlassDialogContent></GlassDialog></> : kind === 'error' ? <GlassResultPageAction onClick={again}>Try again</GlassResultPageAction> : undefined}>
            {kind === 'pending' ? 'This takes a moment.' : kind === 'done' ? `A mail is on its way to ${order.name}.` : 'The clinic did not answer.'}
          </GlassResultPage>
        ) : (
          <form onSubmit={send} className="flex flex-col gap-5">
            <h1 className="text-2xl font-semibold">Book a visit</h1>
            {problem && <GlassAlert tone="orange" title={problem} />}
            <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel>
              <GlassBookingSlots required today="2026-10-15" className="w-full" slots={slots} loading={loading} onMonthChange={load} min="2026-10-15" max="2027-01-31" value={slot} onValueChange={setSlot}>Times are in Lisbon.</GlassBookingSlots>
              <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
            <GlassPanel className="p-4"><div className="grid gap-4 sm:grid-cols-2">
              <GlassField><GlassFieldLabel>For</GlassFieldLabel>
                <GlassWheelPicker><GlassWheel aria-label="People" name="people" unit="people" options={[1, 2, 3, 4, 5, 6]} value={people} onValueChange={setPeople} /><GlassWheel aria-label="Minutes" name="mins" unit="min" loop options={[15, 30, 45, 60]} value={mins} onValueChange={setMins} /></GlassWheelPicker></GlassField>
              <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required /><GlassFieldHint>As on your card</GlassFieldHint><GlassFieldError match="valueMissing">Say your name.</GlassFieldError></GlassField>
            </div></GlassPanel>
            <GlassButton type="submit" material="tinted" className="self-end bg-[#0088ff] text-white">Book</GlassButton>
          </form>
        )}
        <GlassSheet><GlassSheetTrigger asChild><GlassButton>Change duration</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Duration</GlassSheetTitle><GlassSheetBody><GlassWheelPicker aria-label="Duration" options={[15, 30, 45, 60]} value={mins} onValueChange={setMins} className="mx-auto" /></GlassSheetBody></GlassSheetContent></GlassSheet>
      </main>
    </>
  )
}
