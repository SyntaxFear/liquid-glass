'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassBookingSlots, type GlassBookingSlot } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterEnd } from '@/components/liquid-glass/glass-footer'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (x: unknown) => ((window as any).log ??= []).push(x)
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 180 90"><path fill="#f9cba0" d="M0 0h180v90H0z"/><path fill="#2f6f8f" d="M0 54h180v36H0z"/><path fill="#fdf6ea" d="M91 6v52h34C122 32 110 20 91 6z"/><path fill="#7d2f20" d="M52 60h76c-5 12-11 16-18 16H68c-8 0-13-6-16-16z"/></svg>')}`
const o = (value: string, label: string, kids?: boolean): GlassCascaderOption => ({ value, label, ...(kids ? { children: [] } : {}) })
const SERVER: Record<string, GlassCascaderOption[]> = {
  ge: [o('batumi', 'Batumi', true), o('poti', 'Poti', true)], pt: [o('lisbon', 'Lisbon', true), o('faro', 'Faro', true)],
  batumi: [o('b1', 'Old harbour'), o('b2', 'Dolphin pier')], poti: [o('p1', 'Lighthouse')], lisbon: [o('l1', 'Belém'), o('l2', 'Alcântara')], faro: [o('f1', 'Marina')],
}
const COUNTRIES = [o('ge', 'Georgia', true), o('pt', 'Portugal', true)]
/** Free times of a month at a pier, for a trip of so many minutes. */
const free = (month: string, pier: string, minutes: number): GlassBookingSlot[] => {
  const out: GlassBookingSlot[] = []
  for (let d = 1; d <= 28; d++) if ((d * 7 + pier.charCodeAt(1)) % 3) for (const h of [9, 11, 14, 17]) if (h + minutes / 60 <= 20 && (d + h) % 4) out.push({ value: `${month}-${String(d).padStart(2, '0')}T${String(h).padStart(2, '0')}:00`, disabled: (d + h) % 5 === 0 })
  return out
}
const H = 3600000

export const Book = () => {
  const [user, setUser] = useState<string | null>(null)
  const [signIn, setSignIn] = useState(false)
  const [pier, setPier] = useState<string[] | null>(['ge', 'batumi', 'b1'])
  const [long, setLong] = useState(2 * H)
  const [month, setMonth] = useState('2027-01')
  const [slots, setSlots] = useState<Record<string, GlassBookingSlot[]>>({})
  const [slot, setSlot] = useState<string | null>(null)
  const [trips, setTrips] = useState<any[]>([])
  const [show, setShow] = useState<any>(null)
  const last = useRef<any>(null); if (show) last.current = show
  const key = `${pier?.at(-1)} ${long} ${month}`
  useEffect(() => { if (!pier || slots[key]) return; let on = true; wait(500).then(() => on && setSlots((all) => ({ ...all, [key]: free(month, pier.at(-1)!, long / 60000) }))); return () => { on = false } }, [key])
  const all = useMemo(() => Object.entries(slots).filter(([k]) => k.startsWith(`${pier?.at(-1)} ${long} `)).flatMap(([, s]) => s), [slots, pier, long])
  const { choice, ask } = useCookieConsent()
  const pending = useRef<null | (() => void)>(null)
  return (
    <div className="flex min-h-dvh flex-col gap-6">
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#top">Sail</GlassNavbarBrand>
        <GlassNavbarLinks><GlassNavbarLink href="#boat" current>Boat</GlassNavbarLink><GlassNavbarLink href="#book">Book</GlassNavbarLink><GlassNavbarLink href="#trips">Trips</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions>{user ? <GlassNavbarAction onClick={() => setUser(null)}>Sign out</GlassNavbarAction> : <GlassNavbarAction variant="solid" onClick={() => setSignIn(true)}>Sign in</GlassNavbarAction>}</GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto grid w-full max-w-5xl gap-8 px-4">
        <section id="boat" className="grid gap-3">
          <h1 className="text-3xl font-semibold">The Swallow, from {long / H} hours</h1>
          <GlassHotspots aria-label="Parts of the boat">
            <img src={pic} width={1200} height={600} alt="A boat" className="h-auto w-full rounded-3xl" />
            <GlassHotspot x={59} y={42} label="Sail"><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Sewn by hand. Best with three hours or more.</GlassPopoverDescription><GlassSoftButton onClick={() => { setLong(3 * H); toast('Three hours it is') }}>Take three hours</GlassSoftButton></GlassHotspot>
            <GlassHotspot x={43} y={74} label="Hull"><GlassPopoverTitle>Hull</GlassPopoverTitle><GlassPopoverDescription>Oak on an iron keel.</GlassPopoverDescription><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>
            <GlassHotspot x={96} y={8} label="Weather" mark="i"><GlassPopoverTitle>Weather</GlassPopoverTitle><GlassPopoverDescription>Fair.</GlassPopoverDescription></GlassHotspot>
          </GlassHotspots>
        </section>
        <section id="book">
          <GlassPanel className="p-5">
            <GlassForm className="grid gap-5" onSubmit={async (values: any) => {
              log(values)
              if (!user) { setSignIn(true); return { name: 'Sign in first, then book.' } }
              await wait(600)
              const trip = { id: `SW-${1000 + trips.length}`, slot, pier: pier!.at(-1), long, price: 40 * (long / H) }
              setTrips((t) => [trip, ...t]); setShow(trip)
            }}>
              <div className="grid items-start gap-5 md:grid-cols-2">
                <GlassField name="pier"><GlassFieldLabel>From</GlassFieldLabel>
                  <GlassCascader options={COUNTRIES} loadChildren={async ({ value }) => { log('ask ' + value); await wait(500); return SERVER[value] }} value={pier} onValueChange={(v, os) => { setPier(v); log(os.map((x) => x.label)) }} required className="w-full" />
                  <GlassFieldError match="valueMissing">Choose a pier.</GlassFieldError></GlassField>
                <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Say who comes.</GlassFieldError></GlassField>
              </div>
              <GlassField name="long"><GlassFieldLabel>How long</GlassFieldLabel>
                <GlassDurationPicker min={1 * H} max={6 * H} step={30} value={long} onValueChange={setLong} className="w-full max-w-80" /><GlassFieldHint>One hour to six.</GlassFieldHint></GlassField>
              <GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel>
                <GlassBookingSlots required variant="plain" today="2027-01-04" slots={all} loading={!!pier && !slots[key]} value={slot} onValueChange={setSlot} onMonthChange={setMonth} min="2027-01-04" max="2027-04-30" className="w-full">Times are those of the pier. {slot && <b data-slot-now>{slot}</b>}</GlassBookingSlots>
                <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
              <GlassField name="name"><GlassFieldError /></GlassField>
              <GlassFormMessage sent="You are on board." />
              <GlassFormSubmit pendingLabel="Booking" successLabel="Booked" className="justify-self-start">Book the boat</GlassFormSubmit>
            </GlassForm>
          </GlassPanel>
        </section>
        <section id="trips" className="grid gap-3"><h2 className="text-xl font-semibold">Your trips</h2>
          {!trips.length && <p>None yet.</p>}
          {trips.map((t) => <GlassPanel key={t.id} data-trip={t.id} className="flex flex-wrap items-center gap-3 p-4"><span className="grow">{t.id} · {t.slot}</span><GlassSoftButton onClick={() => setShow(t)}>Receipt</GlassSoftButton>
            <GlassHoldButton variant="soft" size="sm" pendingLabel="Cancelling" successLabel="Cancelled" errorLabel="Not cancelled" onConfirm={async () => { await wait(500); if ((window as any).fail) throw new Error(); setTrips((all) => all.filter((x) => x.id !== t.id)); toast(`${t.id} is cancelled`) }}>Hold to cancel</GlassHoldButton></GlassPanel>)}
        </section>
      </main>
      <GlassFooter><GlassFooterEnd>© Sail <GlassSoftButton variant="bare" onClick={ask}>Cookies</GlassSoftButton><span data-cookies>{JSON.stringify(choice)}</span></GlassFooterEnd></GlassFooter>
      <GlassDialog open={signIn} onOpenChange={setSignIn}><GlassDialogContent><GlassDialogTitle>Welcome aboard</GlassDialogTitle><GlassDialogDescription>Sign in to book.</GlassDialogDescription>
        <GlassSignInButtons last="email" errorLabel="No passkey here." onSignIn={async (way) => { log('sign ' + way); await wait(700); if (way === 'passkey') throw new Error('x'); setUser(way); setSignIn(false) }}><GlassSignInButton value="email">Continue with email</GlassSignInButton><GlassSignInButton value="passkey">Continue with a passkey</GlassSignInButton></GlassSignInButtons>
        <GlassDialogClose>Later</GlassDialogClose></GlassDialogContent></GlassDialog>
      <GlassDialog open={!!show} onOpenChange={(on) => !on && setShow(null)}><GlassDialogContent aria-label="Receipt">
        {last.current && <GlassReceipt variant="bare" className="w-full" title="Sail" details={[{ label: 'Trip', value: last.current.id, copy: true }]} items={[{ id: 'a', title: 'The Swallow', description: `${last.current.long / H} hours`, price: last.current.price }]} adjustments={[{ label: 'Harbour', amount: 'Free' }]} payments={[{ label: 'Visa', amount: last.current.price }]} currency="EUR" code="https://sail.example/r/1" />}
        <GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
      <GlassCookieConsent policy={<a href="#privacy">Read more</a>} categories={[{ id: 'necessary', label: 'Necessary', description: 'Signed in.', required: true }, { id: 'stats', label: 'Statistics', description: 'Which pages are read.' }]} />
    </div>
  )
}
