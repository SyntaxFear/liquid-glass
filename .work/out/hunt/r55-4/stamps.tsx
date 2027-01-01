// An auction house for stamps: the lots of a sale, one under the lens with its prices and papers, a bid, paying and where to send it, and selling with a plan of the house.
import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'
import { GlassCandlestickChart, type GlassCandle } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const stamp = (name: string, colour: string, wide = 1500) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${wide}" viewBox="0 0 300 300"><path fill="#e9e1cf" d="M0 0h300v300H0z"/><path fill="${colour}" d="M50 40h200v220H50z"/><circle cx="150" cy="140" r="60" fill="#fff" opacity=".8"/><text x="150" y="150" text-anchor="middle" font-size="26" font-family="serif">${name}</text><text x="150" y="250" text-anchor="middle" font-size="5" fill="#fff">engraved by A. Lund, second plate, 1911</text></svg>`)}`
const LOTS = [{ id: 'blue', name: 'Two skilling blue', colour: '#2a4f9e', bid: 420 }, { id: 'red', name: 'Harbour red, no perforation', colour: '#b13a2e', bid: 1250 }, { id: 'green', name: 'Lighthouse green, a pair', colour: '#2f7d55', bid: 90 }]
const walk = (n: number, base: number, step: number): (GlassCandle & { day: string })[] => Array.from({ length: n }, (_, i) => { const a = base * (1 + 0.2 * Math.sin(i / 3) + i / n / 3), b = base * (1 + 0.2 * Math.sin((i + 1) / 3) + (i + 1) / n / 3); return { day: new Date(Date.UTC(2026, 11, 1) - (n - i) * step * 864e5).toISOString().slice(0, 10), open: Math.round(a), close: Math.round(b), high: Math.round(Math.max(a, b) * 1.06), low: Math.round(Math.min(a, b) * 0.95) } })
const KNOWN: [string, string, string, string, string][] = [['US', '548 Market Street', '94104', 'San Francisco', 'CA'], ['US', '1200 Market Street', '94102', 'San Francisco', 'CA'], ['DE', 'Marktstraße 21', '80331', 'München', ''], ['GB', '12 Market Place', 'BS1 5TR', 'Bristol', '']]
let searches = 0, fills = 0
const find = async (q: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => {
  await wait(350); signal.throwIfAborted(); if (++searches === 1) throw new Error('offline')
  return KNOWN.filter(([c, ...r]) => (!country || c === country) && r.join(' ').toLowerCase().includes(q.toLowerCase())).map(([country, line1, postalCode, city, region]) => ({ value: line1 + city, label: line1, description: `${city} ${postalCode}`, address: async () => { await wait(500); if (++fills === 1) throw new Error('no'); return { country, line1, city, region, postalCode } } }))
}
export function App() {
  const [view, setView] = useState<'sale' | 'sell' | 'mine'>('sale')
  const [at, setAt] = useState<string | null>(null)
  const [bids, setBids] = useState<Record<string, number>>({}), [amount, setAmount] = useState<number | null>(null), [busy, setBusy] = useState(false)
  const [range, setRange] = useState<'month' | 'year'>('month')
  const [prices, setPrices] = useState<(GlassCandle & { day: string })[]>([])
  const [point, setPoint] = useState<number | null>(null)
  const [files, setFiles] = useState<GlassQuickLookFile[]>([])
  const [news, setNews] = useState<readonly GlassNotification[]>([{ id: 'w', title: 'The sale ends on Sunday', time: '2026-12-31T10:00:00Z', read: true }])
  const [pay, setPay] = useState(false), [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' }), [paid, setPaid] = useState<string[]>([])
  const [plan, setPlan] = useState<{ value: string; period?: string } | null>(null)
  const [who, setWho] = useState<string | null>(null), [asking, setAsking] = useState(false)
  const gate = useRef<{ yes: () => void; no: (e: unknown) => void } | null>(null)
  const lot = LOTS.find((l) => l.id === at), tries = useRef(0), orders = useRef(0)
  const tell = (n: Partial<GlassNotification>) => setNews((x) => [{ id: 'n' + x.length + Math.random(), title: '', time: Date.now(), ...n }, ...x])
  useEffect(() => { if (!lot) return; setPrices([]); const t = setTimeout(() => setPrices(range === 'month' ? walk(22, lot.bid, 1) : walk(52, lot.bid, 7)), 800); return () => clearTimeout(t) }, [lot, range])
  useEffect(() => { if (!lot) return; setFiles([{ name: 'Certificate.svg', size: 24_000, src: stamp('Genuine', lot.colour) }, { name: 'Provenance.md', size: 340, src: `data:text/plain,${encodeURIComponent('# ' + lot.name + '\n\n1911 printed\n1936 sold in Bergen\n1988 in a drawer')}` }, { name: 'Condition.csv', size: 90, src: 'data:text/csv,What,State%0AGum,Full%0ACorner,Short' }, { name: 'Expert.pdf', size: 1_100_000 }]) }, [lot])
  const price = (l: (typeof LOTS)[0]) => bids[l.id] ?? l.bid
  const bid = async () => { const n = amount ?? price(lot!) + 10; setBusy(true); await wait(600); setBusy(false); if (++tries.current === 1) { toast.error('Somebody bid more', { description: `${lot!.name} is at $${n + 20}` }); setBids((b) => ({ ...b, [lot!.id]: n + 20 })); setAmount(null); return } setBids((b) => ({ ...b, [lot!.id]: n })); setPrices((r) => r.map((c, i) => (i === r.length - 1 ? { ...c, close: n, high: Math.max(n, c.high ?? n) } : c))); tell({ group: 'Bids', title: 'You are ahead', description: `${lot!.name}, $${n}`, onSelect: () => { setView('sale'); setAt(lot!.id) } }); toast.success('You are ahead') }
  const choose = async (value: string, period?: string) => { say(`choose ${value} ${period} ${who}`); if (!who) { await new Promise<void>((yes, no) => { gate.current = { yes, no }; setAsking(true) }) } await wait(700); setPlan({ value, period }); tell({ group: 'House', title: `You are on ${value}` }) }
  return (
    <div className="min-h-dvh pb-24 text-neutral-900 dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#main" onClick={(e: any) => { e.preventDefault(); setView('sale'); setAt(null) }}>Perf &amp; Gum</GlassNavbarBrand><GlassNavbarLinks aria-label="House">{([['sale', 'Sale'], ['sell', 'Sell'], ['mine', 'Mine']] as const).map(([v, l]) => <GlassNavbarLink key={v} href={'#' + v} current={view === v} onClick={(e) => { e.preventDefault(); setView(v); setAt(null) }}>{l}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions>{who ? <span className="text-sm">{who}</span> : <GlassSoftButton size="sm" onClick={() => setAsking(true)}>Sign in</GlassSoftButton>}</GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl px-4 pt-6">
        {view === 'sale' && !lot && <><h1 className="mb-4 text-2xl font-semibold">December sale</h1><ul className="grid gap-4 md:grid-cols-3">{LOTS.map((l) => <li key={l.id}><GlassPanel className="p-4"><GlassMagnifier size="sm" className="aspect-square" label={`Magnify ${l.name}`}><img src={stamp('no. ' + l.id, l.colour, 600)} alt={l.name} /></GlassMagnifier><h2 className="mt-3 font-semibold">{l.name}</h2><div className="mt-2 flex items-center justify-between"><span className="text-sm">${price(l)}</span><GlassSoftButton aria-label={`Look at ${l.name}`} onClick={() => { scrollTo(0, 0); setAmount(null); setAt(l.id) }}>Look</GlassSoftButton></div></GlassPanel></li>)}</ul>
          <GlassPanel className="mt-6 p-4"><h2 className="mb-2 font-semibold">What collectors ask for</h2><GlassWordCloud aria-label="What collectors ask for" height={180} data={[['skilling', 40], ['lighthouse', 30], ['pairs', 22], ['inverted centre', 18], ['harbour', 14], ['1911', 12], ['first day', 9], ['ships', 8]].map(([label, value], i) => ({ label: label as string, value: value as number, tone: i % 3 ? undefined : 'blue' as const }))} /></GlassPanel></>}
        {view === 'sale' && lot && <div className="grid gap-6 md:grid-cols-2">
          <div className="flex items-center gap-3 md:col-span-2"><GlassSoftButton onClick={() => setAt(null)}>Back</GlassSoftButton><h1 className="truncate text-2xl font-semibold">{lot.name}</h1></div>
          <GlassMagnifier key={lot.id} className="aspect-square w-full" zoom={4} rest={{ x: 50, y: 82 }}><img src={stamp('no. ' + lot.id, lot.colour)} alt={lot.name} /></GlassMagnifier>
          <div className="flex min-w-0 flex-col gap-4"><div className="flex items-center justify-between"><h2 className="font-semibold">Prices of this stamp</h2><GlassTabs aria-label="Range" size="sm" value={range} onValueChange={(r) => { setRange(r); setPoint(null) }} options={[{ value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} /></div>
            <GlassCandlestickChart aria-label="Prices" data={prices} x="day" height={220} format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }} active={point} onActiveChange={setPoint} empty="Fetching the prices" />
            <p className="text-sm" data-testid="now">{point != null && prices[point] ? `${prices[point].day}: $${prices[point].close}` : `Now at $${price(lot)}`}</p>
            <div className="flex flex-wrap items-end gap-3"><GlassField name="bid"><GlassFieldLabel>Your bid</GlassFieldLabel><GlassNumberInput value={amount ?? price(lot) + 10} onValueChange={(v: number | null) => setAmount(v)} min={price(lot) + 1} step={10} /></GlassField><GlassButton disabled={busy} onClick={bid}>Bid</GlassButton><GlassSoftButton onClick={() => setPay(true)}>{paid.includes(lot.id) ? 'Bought' : 'Buy at once'}</GlassSoftButton></div>
            <h2 className="font-semibold">Papers</h2><GlassQuickLook files={files} onOpenChange={(o) => { say('look ' + o); if (o) setTimeout(() => setFiles((f) => f.map((x) => (x.name === 'Expert.pdf' ? { ...x, src: '/guide.pdf' } : x))), 1200) }} actions={(f: any) => <GlassSoftButton size="lg" variant="bare" onClick={() => { setFiles((x) => x.filter((y) => y.name !== f.name)); toast(`${f.name} put away`) }}>Put away</GlassSoftButton>}>{files.length ? <GlassItemGroup aria-label="Papers">{files.map((f, i) => <GlassItem key={f.name} asChild title={f.name} meta={formatFileSize(f.size ?? 0, 'en')} media={<GlassFileThumb file={f} />}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup> : <GlassEmptyState size="sm" title="No papers" />}</GlassQuickLook></div></div>}
        {view === 'sell' && <><h1 className="mb-4 text-2xl font-semibold">Sell with us</h1><GlassPricingTable currentPlan={plan?.value} currentPeriod={plan?.period} onPeriodChange={(p) => say('period ' + p)} periods={[{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly', unit: 'a month, paid yearly' }]} plans={[{ value: 'drawer', title: 'Drawer', price: 0, unit: 'for good', features: ['5 lots a month', { label: 'Photographs by us', included: false }] }, { value: 'album', title: 'Album', price: { month: 19, year: 15 }, originalPrice: { month: 25, year: null }, highlighted: true, features: ['50 lots a month', 'Photographs by us'] }, { value: 'estate', title: 'Estate', price: null, priceLabel: "Let's talk", href: '#write', actionLabel: 'Write to us', features: ['We come to you'] }]} compare={[{ label: 'Lots a month', values: { drawer: 5, album: 50, estate: 'No limit' } }, { label: 'Photographs', values: { drawer: false, album: true, estate: true } }]} onChoose={choose} /></>}
        {view === 'mine' && <><h1 className="mb-4 text-2xl font-semibold">Mine</h1><GlassNotificationCenter title="News of the house" className="w-full max-w-xl" items={news} onItemsChange={(n) => { say('news ' + n.length); setNews(n) }} /></>}
      </main>
      <GlassSheet open={pay} onOpenChange={setPay}><GlassSheetContent><GlassSheetTitle>Buy {lot?.name}</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (++orders.current === 1) return { 'to.postalCode': 'This code is not in this city.' }; setPaid((x) => [...x, lot!.id]); setPay(false); tell({ group: 'Orders', title: 'On its way to you', description: `${lot!.name}, ${v['to.city']}`, type: 'success' }); toast.success('Bought', { description: v['to.city'] }) }}>
          <GlassAddressInput legend="Where to send it" name="to" required autoComplete="off" value={address} onValueChange={setAddress} loadOptions={find} suggested={['US', 'DE', 'GB']} />
          <GlassFormMessage /><GlassFormSubmit>Pay ${lot ? price(lot) : 0}</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={asking} onOpenChange={(o) => { setAsking(o); if (!o) { gate.current?.no(new DOMException('', 'AbortError')); gate.current = null } }}><GlassDialogContent><GlassDialogTitle>Who are you?</GlassDialogTitle><GlassDialogDescription>A seller needs a name.</GlassDialogDescription><GlassSignInButtons onSignIn={async (w) => { await wait(600); if (w === 'phone') throw new Error('x'); setWho('Ida'); setAsking(false); gate.current?.yes(); gate.current = null }} errorLabel="No signal. Try another way."><GlassSignInButton value="email">With email</GlassSignInButton><GlassSignInButton value="phone">With a phone</GlassSignInButton></GlassSignInButtons></GlassDialogContent></GlassDialog><GlassToaster />
    </div>
  )
}
