import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMap, type GlassMapHandle, type GlassMapTile } from '@/components/liquid-glass/glass-map'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w['L' + n] = [...(w['L' + n] ?? []), v])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const picture = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="26" fill="${b}"/><path fill="#0004" d="M0 120h90v40H0z"/></svg>`)}`
const tile = ({ z, x, y, dark }: GlassMapTile) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="${dark ? '#26282c' : (x + y) % 2 ? '#e8efe2' : '#f3f1ec'}" d="M0 0h256v256H0z"/><path d="M0 128h256M128 0v256" stroke="${dark ? '#4a4e57' : '#fbd98a'}" stroke-width="12"/><text x="8" y="24" font-size="12" fill="#888">${z}/${x}/${y}</text></svg>`)}`
const WORDS: any = {
  en: { films: 'Films', halls: 'Cinemas', seats: 'Your seats', pay: 'Pay', stalls: 'Stalls', balcony: 'Balcony', stage: 'Screen', free: 'Free', taken: 'Taken', yours: 'Yours', none: 'No seats yet' },
  de: { films: 'Filme', halls: 'Lichtspielhäuser', seats: 'Ihre Plätze', pay: 'Bezahlen', stalls: 'Parkett', balcony: 'Rang', stage: 'Leinwand', free: 'Frei', taken: 'Vergeben', yours: 'Ihre', none: 'Noch keine Plätze' },
  ka: { films: 'ფილმები', halls: 'კინოთეატრები', seats: 'თქვენი ადგილები', pay: 'გადახდა', stalls: 'პარტერი', balcony: 'აივანი', stage: 'ეკრანი', free: 'თავისუფალი', taken: 'დაკავებული', yours: 'თქვენი', none: 'ჯერ არ არის' },
}
const HALLS = [
  { id: 'apollo', label: 'Apollo', lat: 41.7008, lng: 44.7932, detail: '3 halls, open until 01:00' },
  { id: 'rustaveli', label: 'Rustaveli', lat: 41.6969, lng: 44.7989, detail: '5 halls' },
  { id: 'east', label: 'East Point', lat: 41.6943, lng: 44.8967, detail: '9 halls, parking' },
  { id: 'gldani', label: 'City Mall', lat: 41.7893, lng: 44.8174, detail: '4 halls' },
]
const FILMS = ['Night Tram', 'The Lighthouse Keeper', 'Bread at Five', 'Whales, Maybe', 'Paper Sky']
const people = FILMS.map((name, i) => ({ id: 'f' + i, name, src: picture(['#1c2447', '#7c2d12', '#14532d', '#0c4a6e', '#581c87'][i], '#f2b93b'), stories: Array.from({ length: (i % 3) + 1 }, (_, k) => ({ id: `${i}-${k}`, src: picture(['#1c2447', '#7c2d12', '#14532d', '#0c4a6e', '#581c87'][(i + k) % 5], ['#f2b93b', '#fff', '#f472b6'][k]), alt: `${name}, picture ${k + 1}`, caption: `${name}: ${k + 1}`, when: `${k + 2}h` })) }))
const block = (b: string, rows: number, n: number, tier: string) => Array.from({ length: rows }, (_, r) => ({ label: String.fromCharCode(65 + r), gap: r === 3, seats: Array.from({ length: n + 1 }, (_, i) => (i === n / 2 ? null : { id: `${b}-${String.fromCharCode(65 + r)}${i < n / 2 ? i + 1 : i}`, label: String(i < n / 2 ? i + 1 : i), tier: r < 1 ? 'sofa' : tier })) }))
const PLAN: any = { stalls: block('S', 6, 10, 'mid'), balcony: block('B', 3, 8, 'high') }

export const Cinema = () => {
  const [toast] = useState(() => createToaster())
  const [lang, setLang] = useState('en')
  const T = WORDS[lang]
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const [film, setFilm] = useState(0)
  const [open, setOpen] = useState(false)
  const [who, setWho] = useState('f0')
  const [hall, setHall] = useState<string | null>(null)
  const [part, setPart] = useState('stalls')
  const [seats, setSeats] = useState<string[]>([])
  const [taken, setTaken] = useState<string[]>(['S-B3', 'S-B4', 'S-C5', 'B-A2'])
  const [pay, setPay] = useState(false)
  const [pin, setPin] = useState('')
  const [bad, setBad] = useState(false)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const map = useRef<GlassMapHandle>(null)
  w.state = { film, open, who, hall, part, seats, pay, pin, lang }
  w.sell = (ids: string[]) => setTaken((t) => [...t, ...ids])
  const price = seats.reduce((n, s) => n + (s.includes('-A') ? 18 : s[0] === 'B' ? 14 : 9), 0)
  return (
    <div className="mx-auto min-h-screen max-w-5xl pb-24 text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#top">Kino</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Kino"><GlassNavbarLink href="#films" current>{T.films}</GlassNavbarLink><GlassNavbarLink href="#halls">{T.halls}</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" size="sm" languages={['en', 'de', 'ka']} value={lang} onValueChange={(v) => { log('lang', v); setLang(v) }} /></GlassNavbarActions>
      </GlassNavbar>
      <main className="mt-6 grid grid-cols-1 gap-8">
        <section id="films"><h2 className="mb-3 text-xl font-semibold">{T.films}</h2>
          <GlassStoryViewer people={people} open={open} onOpenChange={(o) => { log('story', o); setOpen(o) }} person={who} onPersonChange={(p) => { log('who', p); setWho(p) }} onSeen={(s) => log('seen', s.id)}
            actions={(p) => <div className="flex w-full gap-2"><GlassInput size="lg" aria-label={`Ask about ${p.name}`} placeholder="Ask" className="min-w-0 flex-1" /><GlassButton size="lg" onClick={() => { setFilm(+p.id.slice(1)); setOpen(false); toast(`${p.name} it is`) }}>Tickets</GlassButton></div>} />
        </section>
        <section id="halls"><h2 className="mb-3 text-xl font-semibold">{T.halls}</h2>
          <div className="flex flex-col gap-4 sm:flex-row">
            <GlassListbox aria-label={T.halls} className="w-full sm:w-56" options={HALLS.map((h) => ({ value: h.id, label: h.label }))} value={hall ?? ''} onValueChange={(v) => { setHall(v); setSeats([]) }} />
            <GlassMap ref={map} aria-label={T.halls} tiles={tile} places={HALLS} selected={hall} onSelectedChange={(v) => { log('hall', v); setHall(v) }} onValueCommit={(v) => log('view', v)} className="h-80 sm:flex-1" attribution="© Drawn here" />
          </div>
        </section>
        <section id="seats"><h2 className="mb-3 text-xl font-semibold">{FILMS[film]} · {HALLS.find((h) => h.id === hall)?.label ?? '—'}</h2>
          <GlassPanel className="grid gap-4 p-5">
            <GlassTabs aria-label="Part" value={part} onValueChange={setPart} options={[{ value: 'stalls', label: T.stalls }, { value: 'balcony', label: T.balcony }]} />
            <GlassSeatPicker aria-label={T.seats} rows={PLAN[part]} taken={taken} max={4} value={seats} onValueChange={(v) => { log('seats', v); setSeats(v) }} stage={T.stage} freeLabel={T.free} takenLabel={T.taken} pickedLabel={T.yours}
              tiers={part === 'stalls' ? [{ id: 'sofa', label: 'Sofa', price: '$18', tone: 'orange' }, { id: 'mid', label: 'Middle', price: '$9', tone: 'green' }] : [{ id: 'sofa', label: 'Sofa', price: '$18', tone: 'orange' }, { id: 'high', label: 'High', price: '$14', tone: 'blue' }]} />
            <div className="flex items-center justify-between gap-4"><output id="sum" className="min-w-0 text-sm">{seats.length ? `${seats.join(', ')}: $${price}` : T.none}</output>
              <GlassSoftButton size="lg" variant="solid" disabled={!seats.length} onClick={() => { setPin(''); setBad(false); setPay(true) }}>{T.pay}</GlassSoftButton></div>
            <p id="note" role="status">{note}</p>
          </GlassPanel>
        </section>
      </main>
      <GlassDialog open={pay} onOpenChange={setPay}>
        <GlassDialogContent className="w-80">
          <GlassDialogTitle>{T.pay} ${price}</GlassDialogTitle>
          <GlassDialogDescription>The four digits of your card.</GlassDialogDescription>
          <div className="mt-4 grid justify-items-center gap-4">
            <GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={(v) => { setBad(false); setPin(v) }} invalid={bad} />
            <GlassNumberKeypad value={pin} onValueChange={(v) => { setBad(false); setPin(v) }} maxLength={4} disabled={busy} className="w-full" corner={<GlassSoftButton variant="bare" onClick={() => setPay(false)}>Not now</GlassSoftButton>}
              onComplete={async (v) => { log('pin', v); setBusy(true); await wait(500); setBusy(false); if (v !== '2580') { setBad(true); setPin(''); return } setTaken((t) => [...t, ...seats]); setNote('Paid ' + seats.join(', ')); setSeats([]); setPay(false); toast('Enjoy the film', { description: FILMS[film] }) }} />
          </div>
        </GlassDialogContent>
      </GlassDialog>
      <GlassToaster toaster={toast} title="Notes" />
    </div>
  )
}

/** The Usage of the docs, as pasted; `both` as tried. */
const Pin = ({ both }: { both?: boolean }) => {
  const [pin, setPin] = useState('')
  const unlock = (v: string) => { log('unlock', v) }
  return <div className="grid w-72 gap-4"><GlassOtpInput aria-label="PIN" length={4} mask value={pin} onValueChange={setPin} onComplete={both ? unlock : undefined} /><GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={unlock} /></div>
}
export const PinUsage = () => <Pin />
export const PinBoth = () => <Pin both />

/** The usual row of stories: who is seen goes to the end, and the server is told. */
export const Sorted = () => {
  const [all, setAll] = useState<any[]>(people)
  const [now, setNow] = useState(0)
  useEffect(() => { const t = setInterval(() => setNow((n) => n + 1), 400); return () => clearInterval(t) }, [])
  const sorted = [...all].sort((a, b) => Number(a.stories.every((s: any) => s.seen)) - Number(b.stories.every((s: any) => s.seen)))
  w.order = sorted.map((p) => p.id).join()
  return <div data-now={now}><GlassStoryViewer people={sorted} onSeen={async (s, p) => { log('seen', s.id); await wait(80); setAll((l) => l.map((x) => (x.id === p.id ? { ...x, stories: x.stories.map((y: any) => (y.id === s.id ? { ...y, seen: true } : y)) } : x))) }} onPersonChange={(p) => log('who', p)} onOpenChange={(o, d) => log('open', o + ':' + d?.reason)} /></div>
}
/** A search over the places, one that is chosen filtered away and back; the map in a tab that is hidden at first. */
export const Finder = () => {
  const [q, setQ] = useState(''); const [tab, setTab] = useState('list'); const [on, setOn] = useState<string | null>(null)
  w.on = on
  const found = HALLS.filter((h) => h.label.toLowerCase().includes(q.toLowerCase()))
  return <div className="grid gap-4"><GlassInput aria-label="Find" value={q} onValueChange={setQ} /><GlassTabs aria-label="View" value={tab} onValueChange={setTab} options={[{ value: 'list', label: 'List' }, { value: 'map', label: 'Map' }]} />
    <div hidden={tab !== 'list'}><GlassListbox aria-label="Halls" options={found.map((h) => ({ value: h.id, label: h.label }))} value={on ?? ''} onValueChange={(v) => { setOn(v); setTab('map') }} /></div>
    <div hidden={tab !== 'map'}><GlassMap aria-label="Halls" tiles={tile} places={found} selected={on} onSelectedChange={(v) => { log('sel', v); setOn(v) }} className="h-96" /></div></div>
}
