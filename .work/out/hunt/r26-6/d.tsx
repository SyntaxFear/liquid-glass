import { useEffect, useMemo, useState } from 'react'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'

const KNOWN = [['US', '548 Market Street', '94104', 'San Francisco', 'CA'], ['US', '77 Harbour Lane', '98101', 'Seattle', 'WA'], ['DE', 'Marktstraße 21', '80331', 'München', '']]
const find = async (q: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => { await new Promise((r) => setTimeout(r, 200)); signal.throwIfAborted(); return KNOWN.filter(([c, s]) => (!country || c === country) && s.toLowerCase().includes(q.toLowerCase())).map(([country, line1, postalCode, city, region]) => ({ value: line1, label: line1, description: city, address: { country, line1, city, region, postalCode } })) }
/** Ship here, bill there; kept for the next visit. */
export function Checkout() {
  const [ship, setShip] = useState<Partial<GlassAddress>>(() => JSON.parse(localStorage.getItem('ship') ?? '{"country":"US"}')); const [bill, setBill] = useState<Partial<GlassAddress>>({ country: 'US' }); const [same, setSame] = useState(true); const [got, setGot] = useState('')
  useEffect(() => localStorage.setItem('ship', JSON.stringify(ship)), [ship])
  return <main className="mx-auto max-w-lg p-4"><h1>Checkout</h1><GlassForm onSubmit={async (s: Record<string, string>) => { setGot(JSON.stringify(s)); await new Promise((r) => setTimeout(r, 200)); if (s['ship.postalCode'] === '00000') return { 'ship.postalCode': 'There is no such code' } }}>
    <GlassAddressInput legend="Shipping address" name="ship" autoComplete="shipping" required loadOptions={find} value={ship} onValueChange={setShip} suggested={['US', 'DE']} />
    <label><input type="checkbox" checked={same} onChange={(e) => setSame(e.target.checked)} /> Bill to the same</label>
    {!same && <GlassAddressInput legend="Billing address" name="bill" autoComplete="billing" required loadOptions={find} value={bill} onValueChange={setBill} />}
    {!same && <GlassSoftButton onClick={() => setBill(ship)}>Copy from shipping</GlassSoftButton>}
    <GlassFormMessage sent="Saved." /><GlassFormSubmit>Order</GlassFormSubmit></GlassForm><p id="ship">{JSON.stringify(ship)}</p><p id="got">{got}</p></main>
}
/** Two articles, each shared; one person fails the first time. */
export function Articles() {
  const [log, setLog] = useState(''); const [tries, setTries] = useState(0)
  return <main className="p-4"><h1>Walks</h1><div className="flex flex-col gap-3">{['Harbour walk', 'Hill walk'].map((t, i) => <section key={t}><h2>{t}</h2><GlassShareSheet><GlassShareSheetTrigger>Share {t}</GlassShareSheetTrigger><GlassShareSheetContent title={t} url={`/walks/${i}`}>
    <GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Mensah', 'Mei Tanaka', 'Mateo Silva', 'Ingrid Dahl', 'Omar Haddad', 'Priya Nair'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" onSelect={async () => { await new Promise((r) => setTimeout(r, 300)); if (n.startsWith('Ana') && !tries) { setTries(1); throw new Error('no') } setLog(`${t} to ${n}`) }} />)}</GlassShareSheetRow>
    <GlassShareSheetRow label="Apps"><GlassShareSheetTarget label="Mail" color="#1e6ef4" href="mailto:?subject=x" /><GlassShareSheetMore /></GlassShareSheetRow>
    <GlassShareSheetActions><GlassShareSheetCopy onCopied={(x) => setLog(`copied ${x}`)} /><GlassShareSheetAction label="Print" onSelect={() => setLog('print')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></section>)}</div><p id="log">{log}</p><div style={{ height: 900 }} /></main>
}
/** The app that is open is the page's address. */
export function Suite() {
  const [at, setAt] = useState(() => location.hash.slice(1) || 'mail')
  useEffect(() => { const on = () => setAt(location.hash.slice(1) || 'mail'); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on) }, [])
  const apps = ['mail', 'calendar', 'documents', 'photos', 'people', 'tasks', 'notes', 'billing', 'settings', 'archive'].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1), href: `#${v}`, color: '#1e6ef4' }))
  return <main><GlassNavbar><GlassNavbarBrand href="#">Suite</GlassNavbarBrand><GlassNavbarActions><GlassAppSwitcher variant="plain" align="end" value={at} apps={apps}><GlassSoftButton>All apps</GlassSoftButton></GlassAppSwitcher></GlassNavbarActions></GlassNavbar><h1 id="h" className="p-4">{at}</h1><div style={{ height: 1200 }} /></main>
}
const people = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Guest ${i}`, unread: i % 3 === 0 }))
/** An inbox: search, open one and come back to it, delete. */
export function Inbox() {
  const [q, setQ] = useState(''); const [open, setOpen] = useState<number | null>(null); const [all, setAll] = useState(people); const [list] = useState(createVirtualListController)
  const seen = useMemo(() => all.filter((p) => p.name.includes(q)), [all, q]); const [was, setWas] = useState(0)
  useEffect(() => { if (open === null && was) list.scrollTo(seen.findIndex((p) => p.id === was), { align: 'center' }) }, [open])
  if (open !== null) return <main className="p-4"><GlassButton onClick={() => { setWas(open); setOpen(null) }}>Back</GlassButton><h1>Guest {open}</h1></main>
  return <main className="p-4"><GlassInput aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} /><p id="n">{seen.length}</p><GlassSoftButton onClick={() => list.scrollTo(3000)}>To 3000</GlassSoftButton>
    <GlassVirtualList aria-label="Guests" items={seen} itemKey={(p) => p.id} controller={list} className="mt-2 h-96 w-full max-w-md" empty="Nobody">{(p) => <GlassItem title={p.name} description={p.id % 5 === 0 ? 'A longer note that takes a line or two of its own in a narrow list on a phone.' : undefined} onClick={() => setOpen(p.id)} actions={<GlassSoftButton size="sm" onClick={() => setAll((a) => a.filter((x) => x !== p))}>Remove {p.id}</GlassSoftButton>} />}</GlassVirtualList></main>
}
/** A house: a server that answers late, one switch that fails, kept for the next visit. */
export function House() {
  const [s, setS] = useState<any>(() => JSON.parse(localStorage.getItem('h') ?? '{"wifi":true,"blue":false,"light":60}')); const put = (o: object) => setS((w: any) => { const n = { ...w, ...o }; localStorage.setItem('h', JSON.stringify(n)); return n }); const [c, setC] = useState(0)
  return <main className="p-4"><h1>House</h1><GlassControlCenter aria-label="Controls"><GlassControlGroup label="Connections"><GlassControlToggle label="Wi-Fi" pressed={s.wifi} onPressedChange={(wifi) => setTimeout(() => put({ wifi }), 150)} icon={<b>W</b>} /><GlassControlToggle label="Bluetooth" pressed={s.blue} onPressedChange={(blue) => put({ blue })} icon={<b>B</b>} /><GlassControlToggle label="Refuses" pressed={false} icon={<b>R</b>} /></GlassControlGroup>
    <GlassControlSlider label="Light" icon={<b>L</b>} value={s.light} onValueChange={(light) => put({ light })} onValueCommit={() => setC((n) => n + 1)} /><GlassControlSlider label="Volume" icon={<b>V</b>} defaultValue={20} /><GlassControlToggle columns={2} label="Focus" description="Until 6 pm" icon={<b>F</b>} /><GlassControlButton columns={2} label="Camera" icon={<b>C</b>} onClick={() => setC(100)} /></GlassControlCenter><p id="s">{JSON.stringify(s)}</p><p id="c">{c}</p><div style={{ height: 900 }} /></main>
}
