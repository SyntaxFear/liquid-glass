// A power company's customer page: the bill and what it is made of, moving house, which project gets the money, and its other apps.
import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
type Post = { id: string; name: string; kwh: number; cost: number; children?: Post[] }
const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })
const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'What' },
  { accessor: 'kwh', header: 'kWh', align: 'end', width: 64 },
  { accessor: 'cost', header: 'Cost', align: 'end', width: 84, cell: ({ cost }) => money(cost) },
]
const BILLS: Record<string, Post[]> = {
  jan: [{ id: 'heat', name: 'Heating', kwh: 412, cost: 98.4, children: [] }, { id: 'kitchen', name: 'Kitchen', kwh: 96, cost: 23.1, children: [{ id: 'oven', name: 'Oven', kwh: 51, cost: 12.3 }, { id: 'fridge', name: 'Fridge and freezer', kwh: 45, cost: 10.8 }] }, { id: 'car', name: 'Car at the wall box', kwh: 180, cost: 39.6, children: [] }, { id: 'grid', name: 'Grid fee', kwh: 0, cost: 11.9 }],
  feb: [{ id: 'heat', name: 'Heating', kwh: 301, cost: 71.9, children: [] }, { id: 'kitchen', name: 'Kitchen', kwh: 88, cost: 21.1, children: [{ id: 'oven', name: 'Oven', kwh: 47, cost: 11.3 }] }, { id: 'grid', name: 'Grid fee', kwh: 0, cost: 11.9 }],
}
const INSIDE: Record<string, Post[]> = { heat: [{ id: 'heat-day', name: 'By day', kwh: 250, cost: 66 }, { id: 'heat-night', name: 'By night', kwh: 162, cost: 32.4 }], car: [] }
const KNOWN: [string, string, string, string, string][] = [['DE', 'Marktstraße 21', '80331', 'München', ''], ['DE', 'Marienplatz 4', '80331', 'München', ''], ['DE', 'Hafenstraße 9', '20359', 'Hamburg', ''], ['FR', '14 rue du Marché', '69001', 'Lyon', ''], ['US', '548 Market Street', '94104', 'San Francisco', 'CA']]
const find = async (q: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => { await wait(350); signal.throwIfAborted(); say(`find ${q}/${country}`); if (q.startsWith('err')) throw new Error('service'); return KNOWN.filter(([c, ...r]) => (!country || c === country) && r.join(' ').toLowerCase().includes(q.toLowerCase())).map(([c, line1, postalCode, city, region]) => ({ value: `${line1}, ${city}`, label: line1, description: `${postalCode} ${city}`, address: async () => { await wait(500); return { country: c, line1, postalCode, city, region } } })) }
const APPS = [{ value: 'home', label: 'Home energy', color: '#1e6ef4' }, { value: 'charge', label: 'Charging', color: '#168529' }, { value: 'solar', label: 'Solar', color: '#b45309' }, { value: 'help', label: 'Help', href: '#help', target: '_blank' }, { value: 'shop', label: 'Shop', disabled: true }]
const CATS = [{ id: 'necessary', label: 'Necessary', description: 'That you are signed in.', required: true }, { id: 'weather', label: 'Weather', description: 'It comes from another site.' }, { id: 'statistics', label: 'Statistics', description: 'Which pages are read.' }]
export function App() {
  const [page, setPage] = useState('bill'), [app, setApp] = useState('home'), [month, setMonth] = useState<string | null>('jan'), [bill, setBill] = useState<Post[]>([]), [ticked, setTicked] = useState<string[]>([]), [ask, setAsk] = useState(false)
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'DE' }), [moved, setMoved] = useState<null | 'pending' | 'done' | 'error'>(null), [vote, setVote] = useState<string | null>(null), [eve, setEve] = useState<string[]>([])
  const [sky, setSky] = useState<any>(null), tries = useRef({ car: 0, vote: 0 }), { choice, ask: cookies } = useCookieConsent({ storageKey: 'power' })
  useEffect(() => { setBill([]); setTicked([]); const t = setTimeout(() => setBill(BILLS[month!]), 900); return () => clearTimeout(t) }, [month])
  useEffect(() => { if (!choice?.weather) return setSky(null); const t = setTimeout(() => setSky({ temperature: -4, condition: 'snow', high: -1, low: -9, hours: Array.from({ length: 9 }, (_, i) => ({ time: i ? `2026-01-16T${String(12 + i)}:00` : 'Now', temperature: -4 + (i % 4), condition: i % 3 ? 'snow' : 'cloudy', rain: i % 3 ? 0.4 : undefined, night: i > 5 })), days: [{ date: 'Today', condition: 'snow', low: -9, high: -1, rain: 0.7 }, { date: '2026-01-17', condition: 'clear', low: -12, high: -3 }] }), 1000); return () => clearTimeout(t) }, [choice?.weather])
  const go = (v: string) => (e: any) => { e.preventDefault(); setPage(v) }
  return (
    <div className="min-h-dvh text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#">Northlight</GlassNavbarBrand><GlassNavbarLinks>{[['bill', 'Bill'], ['move', 'Moving'], ['vote', 'Projects']].map(([v, l]) => <GlassNavbarLink key={v} href={`#${v}`} current={page === v} onClick={go(v)}>{l}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassAppSwitcher variant="plain" align="end" apps={APPS} value={app} onValueChange={(v) => { say('app ' + v); setApp(v) }}><GlassSoftButton onClick={() => toast('All our apps')}>All apps</GlassSoftButton></GlassAppSwitcher></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto flex max-w-5xl flex-col gap-5 p-4 pb-16">
        <h1 className="text-2xl font-semibold">{APPS.find((a) => a.value === app)!.label}{app !== 'home' && ' is coming soon'}</h1>
        {app === 'home' && page === 'bill' && <div className="flex flex-col gap-5 md:flex-row"><div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="flex items-end gap-3"><GlassSelect label="Month" value={month} onValueChange={setMonth} options={[{ value: 'jan', label: 'January' }, { value: 'feb', label: 'February' }]} className="w-40" /><div className="flex-1" /><GlassButton disabled={!ticked.length} onClick={() => setAsk(true)}>Ask about {ticked.length}</GlassButton></div>
          <GlassTreeTable aria-label="Bill" columns={columns} data={bill} selectable selected={ticked} onSelectedChange={(s) => { say('ticked ' + s.join(',')); setTicked(s) }} defaultExpanded={['kitchen']} loadChildren={async ({ id }) => { await wait(700); if (id === 'car' && !tries.current.car++) throw new Error('offline'); return INSIDE[id] }} empty={bill.length ? 'Nothing here' : 'Your bill is on its way'} /></div>
          {choice?.weather ? <GlassWeatherCard place="München" temperature={sky?.temperature ?? null} condition={sky?.condition ?? 'cloudy'} {...sky} note={sky ? 'Cold months cost more' : 'Looking out of the window'} /> : <GlassPanel className="h-fit w-full max-w-80 p-5 text-sm">The weather needs your yes. <GlassSoftButton size="sm" onClick={cookies}>Choose</GlassSoftButton></GlassPanel>}</div>}
        {app === 'home' && page === 'move' && (moved ? <GlassResultPage autoFocus kind={moved} title={moved === 'pending' ? 'Asking the grid' : moved === 'done' ? 'Light is on from Friday' : 'No line to that house'} details={moved === 'done' && <GlassDescriptionList><GlassDescriptionItem label="New address">{[address.line1, address.line2, address.postalCode, address.city].filter(Boolean).join(', ')}</GlassDescriptionItem><GlassDescriptionItem label="Contract" copy>NL-7741</GlassDescriptionItem></GlassDescriptionList>} actions={moved !== 'pending' && <><GlassResultPageAction onClick={() => { setMoved(null); if (moved === 'done') setPage('bill') }}>{moved === 'done' ? 'To my bill' : 'Another address'}</GlassResultPageAction>{moved === 'done' && <GlassResultPageAction variant="quiet" onClick={() => setMoved(null)}>Change it</GlassResultPageAction>}</>}>{moved === 'pending' ? 'This takes a few seconds.' : moved === 'done' ? 'We wrote to you.' : 'Nothing was changed.'}</GlassResultPage>
          : <GlassForm className="w-full max-w-120" onSubmit={async (v: any) => { say('sent ' + JSON.stringify(v)); await wait(700); if (v['to.city'] === 'Atlantis') return { 'to.city': 'We have no lines there.' }; setMoved('pending'); setTimeout(() => setMoved(v['to.city'] === 'Lyon' ? 'error' : 'done'), 1600) }}><GlassField name="who"><GlassFieldLabel>Your name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Write your name.</GlassFieldError></GlassField><GlassAddressInput legend="New address" name="to" required value={address} onValueChange={setAddress} loadOptions={find} suggested={['DE', 'FR', 'US']} /><GlassFormMessage /><GlassFormSubmit pendingLabel="Asking">Move my contract</GlassFormSubmit></GlassForm>)}
        {app === 'home' && page === 'vote' && <div className="grid items-start gap-5 md:grid-cols-2">
          <GlassPoll question="Where shall the next wind turbine stand?" options={[{ value: 'hill', label: 'On the hill behind the school', votes: 120 }, { value: 'coast', label: 'At the coast', votes: 310 }, { value: 'none', label: 'Nowhere', votes: 44 }]} value={vote} onValueChange={async (v) => { say('vote ' + v); if (!tries.current.vote++) { toast.error('Not counted', { description: 'The line was busy. Vote once more.' }); return } setVote(v as string); toast.success('Counted', { action: { label: 'Undo', onAction: () => setVote(null) } }) }} note="Until Sunday" />
          <GlassPoll multiple voters={38} question="When do you come to the open day?" options={[{ value: 'fri', label: 'Friday', votes: 9 }, { value: 'sat', label: 'Saturday', votes: 31 }, { value: 'sun', label: 'Sunday', votes: 20, disabled: true }]} value={eve} onValueChange={(v) => { say('days ' + v); setEve(v as string[]) }} /></div>}
      </main>
      <footer className="flex justify-center gap-3 p-4"><GlassButton size="sm" onClick={cookies}>Cookies</GlassButton><p role="note">{choice ? 'Allowed: ' + Object.keys(choice).filter((k) => choice[k]).join(', ') : 'No answer yet'}</p></footer>
      <GlassCookieConsent storageKey="power" categories={CATS} policy={<a href="#privacy">Read more</a>} onConsent={(c) => say('consent ' + JSON.stringify(c))} />
      <GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Ask about your bill</GlassDialogTitle><GlassDialogDescription>{ticked.length} lines of {month === 'jan' ? 'January' : 'February'}: {ticked.join(', ')}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setTicked([]); toast.success('We will call you') }}>Send</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
