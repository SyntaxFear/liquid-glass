import { useEffect, useRef, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSeatPicker, type GlassSeat } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualKeyboard, type GlassVirtualKeyboardProps } from '@/components/liquid-glass/glass-virtual-keyboard'

const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const W: Record<string, Record<string, string>> = {
  en: { where: 'Where to?', seats: 'Your seats', driver: 'Driver', you: 'Who travels?', name: 'Name', mail: 'E-mail', bill: 'Send me a bill', pay: 'Pay', back: 'Back', on: 'Go on', name_miss: 'Enter a name.', mail_miss: 'Enter an address.', paid: 'Have a good night', asks: 'Asking your bank', bad: 'Your bank said no', again: 'Try again', end: 'Done' },
  de: { where: 'Wohin?', seats: 'Ihre Plätze', driver: 'Fahrer', you: 'Wer fährt mit?', name: 'Name', mail: 'E-Mail', bill: 'Rechnung schicken', pay: 'Bezahlen', back: 'Zurück', on: 'Weiter', name_miss: 'Geben Sie einen Namen ein.', mail_miss: 'Geben Sie eine Adresse ein.', paid: 'Gute Nacht', asks: 'Ihre Bank wird gefragt', bad: 'Ihre Bank hat abgelehnt', again: 'Noch einmal', end: 'Fertig' },
  fr: { where: 'Où allez-vous ?', seats: 'Vos places', driver: 'Conducteur', you: 'Qui voyage ?', name: 'Nom', mail: 'E-mail', bill: 'Envoyer une facture', pay: 'Payer', back: 'Retour', on: 'Continuer', name_miss: 'Écrivez un nom.', mail_miss: 'Écrivez une adresse.', paid: 'Bonne nuit', asks: 'Votre banque répond', bad: 'Votre banque a refusé', again: 'Réessayer', end: 'Terminé' },
}
const LAYOUT: Record<string, GlassVirtualKeyboardProps['layout']> = { en: 'qwerty', de: 'qwertz', fr: 'azerty' }
const TRIPS = [{ value: 'wien', label: 'Wien', price: 39 }, { value: 'lyon', label: 'Lyon', price: 54 }, { value: 'oslo', label: 'Oslo', price: 88 }]
const ROWS = Array.from({ length: 9 }, (_, r) => ({ label: String(r + 1), gap: r === 4, seats: ['A', 'B', null, 'C', 'D'].map((s): GlassSeat | null => (s ? { id: `${r + 1}${s}`, tier: r < 2 ? 'bed' : 'seat', detail: r === 4 ? 'By the door' : undefined } : null)) }))
const KNOWN = [['AT', 'Marktgasse 3', '1090', 'Wien'], ['DE', 'Marktstraße 21', '80331', 'München'], ['FR', '14 rue du Marché', '69001', 'Lyon'], ['DE', 'Markgrafenweg 2', '76131', 'Karlsruhe']]
const find = async (q: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => { log('ask', q, country); await wait(350); signal.throwIfAborted(); if (q.startsWith('mark') && !(window as any).failed) { (window as any).failed = 1; throw new Error('address') } return KNOWN.filter(([c, l]) => (!country || c === country) && l.toLowerCase().includes(q.toLowerCase())).map(([c, line1, postalCode, city]) => ({ value: line1 + city, label: line1, description: `${postalCode} ${city}`, address: async () => { await wait(500); return { country: c, line1, city, postalCode } } })) }

/** A machine that sells seats on the night coach: nobody has a keyboard there. */
export function App() {
  const [locked, setLocked] = useState(true), [lang, setLang] = useState('de'), [step, setStep] = useState<'trip' | 'seats' | 'you' | 'end'>('trip'), [trip, setTrip] = useState<string | null>(null), [taken, setTaken] = useState<string[] | null>(null), [seats, setSeats] = useState<string[]>([])
  const [name, setName] = useState(''), [mail, setMail] = useState(''), [bill, setBill] = useState<Partial<GlassAddress>>({ country: 'DE' }), [billed, setBilled] = useState(false), [open, setOpen] = useState(false), [kind, setKind] = useState<'pending' | 'error' | 'done'>('pending'); const n = useRef(0), w = W[lang]
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { if (!trip) return; setTaken(null); setSeats([]); const a = setTimeout(() => setTaken(['1A', '3C', '3D', '6B']), 700), b = setTimeout(() => setTaken(['1A', '3C', '3D', '6B', '2C']), 6000); return () => { clearTimeout(a); clearTimeout(b) } }, [trip])
  const sum = (TRIPS.find((t) => t.value === trip)?.price ?? 0) * seats.length + seats.filter((s) => s < '3').length * 20
  const money = new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' }).format(sum)
  const pay = async () => { setStep('end'); setKind('pending'); await wait(1000); setKind(n.current++ ? 'done' : 'error') }
  const reset = () => { setLocked(true); setStep('trip'); setTrip(null); setSeats([]); setName(''); setMail(''); setBill({ country: 'DE' }); setBilled(false); setLang('de') }
  const keys = { layout: LAYOUT[lang], labels: lang === 'de' ? { space: 'Leer', enter: 'Weiter' } : lang === 'fr' ? { space: 'espace', enter: 'entrer' } : undefined }
  return <div className="min-h-dvh bg-[#eef0ee] text-neutral-900 dark:bg-[#121415] dark:text-white"><GlassToaster />
    <GlassNavbar className="sticky top-2 z-30 mx-auto w-[calc(100%-1rem)] max-w-3xl"><GlassNavbarBrand>Nachtbus</GlassNavbarBrand><GlassNavbarActions><GlassLanguageSwitcher variant="plain" display={lang === 'fr' ? 'code' : 'name'} languages={['de', 'en', 'fr']} value={lang} onValueChange={(v) => { log('lang', v); setLang(v) }} align="end" /><GlassSoftButton size="lg" onClick={reset}>✕</GlassSoftButton></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto max-w-2xl px-4 py-6">
      {step === 'trip' && <div className="grid gap-5"><h1 className="text-2xl font-semibold">{w.where}</h1><GlassSelect aria-label={w.where} options={TRIPS.map(({ value, label, price }) => ({ value, label: `${label}, ${price} €` }))} value={trip} onValueChange={setTrip} placeholder="…" /><GlassButton disabled={!trip} onClick={() => setStep('seats')}>{w.on}</GlassButton></div>}
      {step === 'seats' && <GlassPanel className="grid gap-5 p-5"><h1 className="text-2xl font-semibold">{w.seats}</h1><GlassSeatPicker key={trip} aria-label={w.seats} stage={w.driver} rows={ROWS} tiers={[{ id: 'bed', label: lang === 'de' ? 'Liege' : 'Bed', price: '+ 20 €', tone: 'green' }, { id: 'seat', label: lang === 'de' ? 'Sitz' : 'Seat' }]} taken={taken ?? []} disabled={!taken} max={3} value={seats} onValueChange={(v) => { log('seats', v.join()); if (v.length < seats.length && taken?.some((t) => seats.includes(t) && !v.includes(t))) toast('2C ist gerade weg'); setSeats(v) }} /><div className="flex items-center gap-3"><span data-sum="" className="me-auto">{money}</span><GlassSoftButton size="lg" onClick={() => setStep('trip')}>{w.back}</GlassSoftButton><GlassSoftButton size="lg" variant="solid" disabled={!seats.length} onClick={() => setStep('you')}>{w.on}</GlassSoftButton></div></GlassPanel>}
      {step === 'you' && <GlassForm className="grid gap-4" onSubmit={async (v: any) => { log('sent', JSON.stringify(v)); await pay() }}><h1 className="text-2xl font-semibold">{w.you}</h1>
        <GlassField name="name"><GlassFieldLabel>{w.name}</GlassFieldLabel><GlassInput required inputMode="none" value={name} onValueChange={setName} className="w-full" /><GlassFieldError match="valueMissing">{w.name_miss}</GlassFieldError></GlassField>
        <GlassField name="mail"><GlassFieldLabel>{w.mail}</GlassFieldLabel><GlassInput type="email" required inputMode="none" value={mail} onValueChange={setMail} className="w-full" /><GlassFieldError match="valueMissing">{w.mail_miss}</GlassFieldError><GlassFieldError match="typeMismatch">…@…</GlassFieldError></GlassField>
        <div className="flex flex-wrap items-center gap-3"><GlassButton onClick={() => setOpen(true)}>{billed ? `${bill.line1}, ${bill.city}` : w.bill}</GlassButton><GlassButton className="ms-auto" onClick={() => setStep('seats')}>{w.back}</GlassButton><GlassFormSubmit>{`${w.pay} ${money}`}</GlassFormSubmit></div><GlassFormMessage />
        <GlassVirtualKeyboard {...keys} extra={['@', '.com']} className="w-full" /></GlassForm>}
      {step === 'end' && <GlassResultPage autoFocus kind={kind} title={kind === 'pending' ? w.asks : kind === 'error' ? w.bad : w.paid} details={kind === 'done' ? <GlassDescriptionList><GlassDescriptionItem label={w.seats}>{seats.join(', ')}</GlassDescriptionItem><GlassDescriptionItem label={w.pay}>{money}</GlassDescriptionItem><GlassDescriptionItem label={w.mail} copy>{mail}</GlassDescriptionItem></GlassDescriptionList> : undefined} actions={kind === 'pending' ? undefined : kind === 'error' ? <><GlassResultPageAction onClick={() => void pay()}>{w.again}</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setStep('you')}>{w.back}</GlassResultPageAction></> : <GlassResultPageAction onClick={reset}>{w.end}</GlassResultPageAction>}>{trip}</GlassResultPage>}
      <p data-s="" className="mt-6 text-xs break-all">{JSON.stringify({ locked, lang, step, trip, seats, name, mail, bill, billed, open, kind })}</p></main>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent className="max-w-xl"><GlassDialogTitle>{w.bill}</GlassDialogTitle><GlassForm className="mt-4 grid gap-4" onSubmit={() => { setBilled(true); setOpen(false) }}><GlassAddressInput aria-label={w.bill} required name="bill" suggested={['DE', 'AT', 'FR']} loadOptions={find} labels={lang === 'de' ? { street: 'Straße und Hausnummer', country: 'Land', city: 'Ort', town: 'Ort', postalCode: 'Postleitzahl', postcode: 'Postleitzahl', apartment: 'Zusatz' } : undefined} value={bill} onValueChange={(a) => { log('bill', JSON.stringify(a)); setBill(a) }} /><div className="flex justify-end gap-3"><GlassSoftButton size="lg" type="button" onClick={() => setOpen(false)}>{w.back}</GlassSoftButton><GlassSoftButton size="lg" variant="solid" type="submit">{w.on}</GlassSoftButton></div><GlassVirtualKeyboard {...keys} size="sm" className="w-full" /></GlassForm></GlassDialogContent></GlassDialog>
    <GlassLockScreen locked={locked} onLockedChange={(l) => { log('locked', l); setLocked(l) }} labels={{ slide: lang === 'de' ? 'zum Kaufen schieben' : 'slide to buy' }} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Call us" onClick={() => toast('Someone is coming')}>☎</GlassButton>} wallpaper={<div className="bg-[#2b4a5f]" />} dim={0.3}><p className="pb-3 text-center">Wien 22:40</p></GlassLockScreen>
  </div>
}
export function Bill() { const [a, setA] = useState<Partial<GlassAddress>>({ country: 'DE' }); return <div className="mx-auto max-w-md p-6"><GlassAddressInput aria-label="Bill" required loadOptions={find} value={a} onValueChange={setA} /><GlassButton className="mt-4">After</GlassButton><p data-s="">{JSON.stringify(a)}</p></div> }
