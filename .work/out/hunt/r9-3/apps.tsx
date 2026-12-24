import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Add01Icon, ArrowLeft01Icon, Calendar03Icon, ChartLineData01Icon, CreditCardIcon, Delete02Icon, DeliveryTruck01Icon, Exchange01Icon, FilterIcon, Home03Icon, Invoice01Icon, Message01Icon, PackageIcon, Search01Icon, SentIcon, Settings01Icon, Share08Icon, ShoppingBasket01Icon } from '@hugeicons/core-free-icons'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { createInputController, GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassAreaChart, GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const I = (icon: any) => <HugeiconsIcon icon={icon} />
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const log = (...a: unknown[]) => (window as any).log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const eur = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' }).format(n)
/** A screen is an address: the phone's Back leaves it. */
const useRoute = <T extends string>(first: T) => {
  const [at, setAt] = useState<T>(() => (location.hash.slice(1) as T) || first)
  useEffect(() => { const on = () => setAt((location.hash.slice(1) as T) || first); addEventListener('popstate', on); return () => removeEventListener('popstate', on) }, [first])
  return [at, (to: T) => { if (to !== at) { history.pushState(null, '', '#' + to); setAt(to); scrollTo(0, 0) } }] as const
}
const Page = ({ children }: { children: ReactNode }) => <div className="mx-auto flex max-w-md flex-col gap-6 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] pb-[calc(7rem+env(safe-area-inset-bottom))]">{children}</div>
const BAR = 'fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2'
const H1 = ({ children, end }: { children: ReactNode; end?: ReactNode }) => <header className="flex min-h-12 items-center justify-between gap-2"><h1 className="text-2xl font-semibold">{children}</h1>{end}</header>

// ---------------------------------------------------------------- the bank
type Tx = { id: string; who: string; date: string; amount: number; kind: string }
const names = ['Ana Beridze', 'Grocer Nikora', 'Tomasz Nowak', 'City Transport', 'Yuki Tanaka', 'Electricity', 'Kwame Mensah', 'Bakery on Rustaveli Avenue 24']
const txs: Tx[] = Array.from({ length: 40 }, (_, i) => ({ id: 't' + i, who: names[(i * 3) % 8], date: new Date(Date.UTC(2026, 11, 24 - Math.floor(i / 2))).toISOString().slice(0, 10), amount: (i % 5 === 0 ? 1 : -1) * (12 + ((i * 137) % 860)) + 0.5, kind: ['In', 'Shop', 'Bill', 'Person', 'Travel'][i % 5] }))
const fields: GlassFilterField<Tx>[] = [
  { id: 'who', label: 'Name' }, { id: 'kind', label: 'Kind', type: 'options', options: ['In', 'Shop', 'Bill', 'Person', 'Travel'].map((v) => ({ value: v, label: v })) },
  { id: 'date', label: 'Date', type: 'date' }, { id: 'amount', label: 'Amount', type: 'number', format: { style: 'currency', currency: 'EUR' } }]
const people = [...names, 'Lucía Ortega', 'Mei Chen', 'Giorgi Lomidze', 'Farah Aziz', 'Ingrid Dahl'].map((n) => ({ value: n, label: n, description: 'GE29 NB00 0000 0101 9049 17' }))

function Transfer({ onSent, trigger }: { onSent: (to: string, n: number) => void; trigger?: ReactNode }) {
  const [open, setOpen] = useState(false), [to, setTo] = useState<string | null>(null), [amount, setAmount] = useState<number | null>(null)
  const tries = useRef(0)
  return (
    <GlassSheet open={open} onOpenChange={(o, d: any) => { log('sheet', o, d?.reason); setOpen(o) }}>
      <GlassSheetTrigger size="lg" icon={I(Exchange01Icon)} iconPosition="start">{trigger ?? 'Transfer'}</GlassSheetTrigger>
      <GlassSheetContent>
        <GlassSheetTitle>Transfer Money</GlassSheetTitle>
        <GlassSheetBody>
          <div className="flex flex-col gap-4 py-1">
            <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassNativeSelect className="w-full" size="lg" options={[{ value: 'main', label: 'Main account, €4,210' }, { value: 'save', label: 'Savings, €12,000' }]} defaultValue="main" /></GlassField>
            <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassCombobox className="w-full" size="lg" options={people} value={to} onValueChange={(v) => { log('to', v); setTo(v) }} placeholder="Name or IBAN" /></GlassField>
            <GlassField name="amount"><GlassFieldLabel>Amount</GlassFieldLabel><GlassNumberInput className="w-full" size="lg" min={0} max={4210} step={10} format={{ style: 'currency', currency: 'EUR' }} value={amount} onValueChange={(v) => { log('amount', v); setAmount(v) }} /></GlassField>
            <GlassField name="when"><GlassFieldLabel>When</GlassFieldLabel><GlassDatePicker className="w-full" size="lg" defaultValue="2026-12-28" /></GlassField>
            <GlassField name="note"><GlassFieldLabel optional="optional">Note</GlassFieldLabel><GlassInput className="w-full" size="lg" placeholder="For the tickets" /></GlassField>
          </div>
        </GlassSheetBody>
        <GlassSlideToConfirm disabled={!to || !amount} pendingLabel="Sending" successLabel="Sent" errorLabel="Not sent, slide to retry" onConfirm={async () => { log('confirm', to, amount); await wait(900); if (tries.current++ === 0 && (window as any).fail) throw new Error('no'); onSent(to!, amount!); await wait(700); setOpen(false); setTo(null); setAmount(null) }}>{`Slide to send ${eur(amount ?? 0)}`}</GlassSlideToConfirm>
      </GlassSheetContent>
    </GlassSheet>
  )
}
export function Bank() {
  const [at, go] = useRoute<'home' | 'history' | 'cards'>('home')
  const [rows, setRows] = useState(txs), [chips, setChips] = useState<string[]>([]), [filters, setFilters] = useState<GlassFilter[]>([]), [sel, setSel] = useState<Tx | null>(null)
  const [limit, setLimit] = useState(400), [frozen, setFrozen] = useState(false), [cur, setCur] = useState('eur')
  const shown = useMemo(() => applyFilters(rows.filter((r) => !chips.length || chips.includes(r.kind)), filters, fields), [rows, chips, filters])
  const sent = (to: string, n: number) => { setRows((r) => [{ id: 'n' + r.length, who: to, date: '2026-12-25', amount: -n, kind: 'Person' }, ...r]); toast.success('Sent', { description: `${eur(n)} to ${to}`, action: { label: 'Undo' } }) }
  const list = (r: Tx[]) => <GlassItemGroup aria-label="Payments">{r.map((t) => <GlassItem key={t.id} media={<GlassAvatar name={t.who} size="lg" aria-hidden />} title={t.who} description={`${t.kind} · ${t.date}`} meta={eur(t.amount)} onClick={() => { log('row', t.id); setSel(t) }} swipeActions={[{ label: 'Delete', icon: I(Delete02Icon), tone: 'red', removes: true, onSelect: () => { log('del', t.id); setRows((x) => x.filter((y) => y.id !== t.id)) } }, { label: 'Repeat', icon: I(Exchange01Icon), tone: 'blue', onSelect: () => { log('repeat', t.id) } }]} />)}</GlassItemGroup>
  return (
    <>
      <GlassToaster />
      <GlassTabBar aria-label="Bank" value={at} onValueChange={go} className={BAR} items={[{ value: 'home', label: 'Home', icon: I(Home03Icon) }, { value: 'history', label: 'History', icon: I(Invoice01Icon) }, { value: 'cards', label: 'Card', icon: I(CreditCardIcon) }]}>
        <GlassTabBarPanel value="home"><Page>
          <H1 end={<Transfer onSent={sent} />}>Good evening</H1>
          <GlassStatGroup aria-label="Money" columns={2}><GlassStat label="Main account" value={4210} format={{ style: 'currency', currency: 'EUR' }} change={0.04} chart={<GlassSparkline data={[3, 5, 4, 8, 6, 9]} />} /><GlassStat label="Savings" value={12000} format={{ style: 'currency', currency: 'EUR' }} change={0.01} /></GlassStatGroup>
          <GlassItemGroup aria-label="Accounts"><GlassItem title="Main account" description="GE29 NB00 0000 0101 9049 17" meta="€4,210" onClick={() => go('history')} /><GlassItem title="Savings" description="3.2% a year" meta="€12,000" onClick={() => go('history')} /></GlassItemGroup>
          {list(rows.slice(0, 8))}
        </Page></GlassTabBarPanel>
        <GlassTabBarPanel value="history"><Page>
          <H1>History</H1>
          <GlassChipGroup aria-label="Kind" size="lg">{['In', 'Shop', 'Bill', 'Person', 'Travel'].map((k) => <GlassChip key={k} pressed={chips.includes(k)} onPressedChange={(on) => setChips((c) => (on ? [...c, k] : c.filter((x) => x !== k)))}>{k}</GlassChip>)}</GlassChipGroup>
          <GlassFilters size="lg" fields={fields} value={filters} onValueChange={(v) => { log('filters', v); setFilters(v) }} results={shown.length} total={rows.length} />
          {shown.length ? list(shown) : <GlassEmptyState title="Nothing like that" size="sm" kind="search" />}
        </Page></GlassTabBarPanel>
        <GlassTabBarPanel value="cards"><Page>
          <H1>Card</H1>
          <Switch label="Freeze the card" checked={frozen} onChange={(v) => { log('freeze', v); setFrozen(v) }} />
          <RangeSlider label="Daily limit" min={0} max={1000} step={10} value={limit} onChange={setLimit} />
          <GlassSelect label="Currency" className="w-full" value={cur} onValueChange={(v) => { log('cur', v); setCur(v as string) }} options={['eur', 'usd', 'gel', 'try', 'gbp', 'jpy', 'chf', 'sek'].map((v) => ({ value: v, label: v.toUpperCase() }))} />
          <GlassAreaChart aria-label="Spent" data={rows.slice(0, 14).map((r, i) => ({ d: `2026-12-${String(i + 1).padStart(2, '0')}`, v: Math.abs(r.amount) }))} x="d" series={[{ key: 'v', label: 'Spent' }]} />
          <GlassDialog alert><GlassDialogTrigger size="lg">Block the card for good</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Block this card for good?</GlassDialogTitle><GlassDialogDescription>A new one takes five days.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => log('block')}>Block Card</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
        </Page></GlassTabBarPanel>
      </GlassTabBar>
      <GlassSheet open={!!sel} onOpenChange={(o) => !o && setSel(null)}><GlassSheetContent><GlassSheetTitle>{sel?.who}</GlassSheetTitle><GlassSheetDescription>{sel ? `${eur(sel.amount)} on ${sel.date}` : ''}</GlassSheetDescription><GlassSheetFooter><GlassSheetClose>Close</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => log('again')}>Pay Again</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    </>
  )
}

// ---------------------------------------------------------------- the delivery
const food = ['Khachapuri', 'Khinkali, ten of them', 'Lobio in a clay pot', 'Pide with cheese', 'Lentil soup', 'Margherita', 'Ramen with egg', 'Falafel plate', 'Baklava', 'Ayran', 'Lemonade with tarragon', 'Tiramisu'].map((label, i) => ({ value: 'f' + i, label, price: 4 + ((i * 7) % 11), kind: ['Georgian', 'Georgian', 'Georgian', 'Turkish', 'Turkish', 'Italian', 'Asian', 'Asian', 'Sweet', 'Drink', 'Drink', 'Sweet'][i] }))
type Msg = { id: number; text: string; me: boolean; time: string }
export function Delivery() {
  const [at, go] = useRoute<'shop' | 'track' | 'chat'>('shop')
  const [cart, setCart] = useState<Record<string, number>>({ f0: 1 }), [kind, setKind] = useState<string | null>(null), [address, setAddress] = useState<string | null>(null), [step, setStep] = useState(1), [cartOpen, setCartOpen] = useState(false), [form, setForm] = useState(false)
  const add = (id: string, n = 1) => { log('add', id); setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + n })) }
  const total = food.reduce((s, f) => s + (cart[f.value] ?? 0) * f.price, 0), count = Object.values(cart).reduce((a, b) => a + b, 0)
  const start = useRef(Date.now() - 18e5)
  useEffect(() => { if (at !== 'track') return; const t = setInterval(() => setStep((s) => Math.min(3, s + 1)), 4000); return () => clearInterval(t) }, [at])
  const [msgs, setMsgs] = useState<Msg[]>(() => Array.from({ length: 24 }, (_, i) => ({ id: i, me: i % 3 === 0, time: '12:' + (10 + i), text: ['I am at the bridge.', 'Third floor, the bell does not work, so please call me when you are down there.', 'Fine.', 'Traffic on the embankment, ten minutes more.'][i % 4] })))
  const [typing, setTyping] = useState(false), [field] = useState(createInputController)
  const send = (text: string) => { if (!text.trim()) return; log('send', text); setMsgs((m) => [...m, { id: m.length, me: true, time: '12:59', text: text.trim() }]); field.clear(); setTimeout(() => setTyping(true), 600); setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { id: m.length, me: false, time: '13:00', text: 'Got it, thank you!' }]) }, 2000) }
  if (at === 'chat') return (
    <div className="mx-auto flex h-dvh max-w-md flex-col gap-3 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <header className="flex items-center gap-3"><GlassButton aria-label="Back" className="w-10 !px-0" icon={I(ArrowLeft01Icon)} onClick={() => history.back()} /><h1 className="text-lg font-semibold">Tomasz, your courier</h1></header>
      <GlassMessageScroller aria-label="Chat" className="min-h-0 flex-1">
        <GlassMarker sticky>Today</GlassMarker>
        {msgs.map((m) => <GlassMessage key={m.id} from={m.me ? 'me' : 'them'} name={m.me ? undefined : 'Tomasz Nowak'} time={m.time}>{m.text}</GlassMessage>)}
        {typing && <GlassMessage key="typing" streaming name="Tomasz Nowak" />}
      </GlassMessageScroller>
      <div className="flex items-end gap-2"><GlassTextarea controller={field} rows={1} maxRows={4} size="lg" aria-label="Message" placeholder="Message" className="w-full" /><GlassButton size="lg" aria-label="Send" className="w-12 !px-0" icon={I(SentIcon)} onClick={() => send(field.getSnapshot?.().value ?? (document.querySelector('textarea') as HTMLTextAreaElement).value)} /></div>
    </div>)
  return (
    <>
      <GlassToaster />
      <GlassTabBar aria-label="Delivery" value={at} onValueChange={go} className={BAR} items={[{ value: 'shop', label: 'Shop', icon: I(Search01Icon) }, { value: 'track', label: 'Order', icon: I(DeliveryTruck01Icon) }]}>
        <GlassTabBarPanel value="shop"><Page>
          <GlassSearch label="Search dishes" placeholder="Search dishes" className="w-full" layers={[{ value: 'dish', label: 'Dishes', icon: I(PackageIcon), items: food.map((f) => ({ value: f.value, label: f.label, description: eur(f.price) })) }, { value: 'place', label: 'Places', icon: I(Home03Icon), search: async (q) => { await wait(500); return ['Machakhela', 'Mapshalia', 'Lale'].filter((x) => x.toLowerCase().includes(q.toLowerCase())).map((x) => ({ value: x, label: x })) } }]} onAction={(i) => { log('found', i.value); if (i.value[0] === 'f') add(i.value) }} />
          <GlassChipGroup aria-label="Kitchen" size="lg">{['Georgian', 'Turkish', 'Italian', 'Asian', 'Sweet', 'Drink'].map((k) => <GlassChip key={k} pressed={kind === k} onPressedChange={(on) => setKind(on ? k : null)}>{k}</GlassChip>)}</GlassChipGroup>
          <GlassPanel className="flex flex-col gap-1 p-4">{food.filter((f) => !kind || f.kind === kind).map((f) => <div key={f.value} className="flex items-center justify-between gap-3 py-2"><div className="min-w-0"><p className="truncate font-medium">{f.label}</p><p className="text-sm opacity-70">{eur(f.price)}</p></div>{cart[f.value] ? <GlassNumberInput aria-label={f.label} className="w-32 shrink-0" min={0} max={20} value={cart[f.value]} onValueChange={(v) => { log('n', f.value, v); setCart((c) => ({ ...c, [f.value]: v ?? 0 })) }} /> : <GlassButton aria-label={`Add ${f.label}`} className="w-10 !px-0" icon={I(Add01Icon)} onClick={() => add(f.value)} />}</div>)}</GlassPanel>
          <GlassSheet open={cartOpen} onOpenChange={setCartOpen}>
            <GlassSheetTrigger size="lg" material="tinted" className="w-full bg-blue-600 text-white" icon={I(ShoppingBasket01Icon)} iconPosition="start">{`Cart, ${count}: ${eur(total)}`}</GlassSheetTrigger>
            <GlassSheetContent>
              <GlassSheetTitle>Your Order</GlassSheetTitle>
              <GlassSheetBody><ul className="flex flex-col">{food.filter((f) => cart[f.value]).map((f) => <li key={f.value} className="flex items-center justify-between gap-3 border-b border-current/15 py-2 last:border-0"><span className="min-w-0 truncate">{f.label}</span><GlassNumberInput aria-label={`${f.label} in the cart`} className="w-32 shrink-0" min={0} max={20} value={cart[f.value]} onValueChange={(v) => setCart((c) => ({ ...c, [f.value]: v ?? 0 }))} /></li>)}</ul>
                <p className="flex justify-between py-3 font-semibold"><span>Total</span><span>{eur(total)}</span></p></GlassSheetBody>
              <GlassDialog open={form} onOpenChange={setForm}>
                <GlassDialogTrigger asChild><button className="min-h-11 rounded-2xl bg-current/8 px-4 py-2 text-left">{address ?? 'Add the address'}</button></GlassDialogTrigger>
                <GlassDialogContent>
                  <GlassDialogTitle>Where To?</GlassDialogTitle>
                  <GlassForm className="flex min-h-0 flex-col gap-4" onSubmit={async (v: any) => { log('address', v); await wait(700); if (v.street === 'x') return { street: 'We do not know that street.' }; setAddress(`${v.street}, ${v.city}`); setForm(false) }}>
                    <div className="-mx-2 flex min-h-0 flex-col gap-4 overflow-y-auto px-2 py-1">
                      <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required autoComplete="name" className="w-full" /><GlassFieldError match="valueMissing">Who opens the door?</GlassFieldError></GlassField>
                      <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput required defaultCountry="GE" className="w-full" /><GlassFieldError match="valueMissing">The courier calls you.</GlassFieldError><GlassFieldError match="customError">That number is not whole.</GlassFieldError></GlassField>
                      <GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox required className="w-full" options={['Tbilisi', 'Batumi', 'Kutaisi', 'Rustavi', 'Gori', 'Zugdidi', 'Poti', 'Telavi', 'Mestia'].map((c) => ({ value: c, label: c }))} /><GlassFieldError match="valueMissing">Choose a city.</GlassFieldError></GlassField>
                      <GlassField name="street"><GlassFieldLabel>Street and house</GlassFieldLabel><GlassInput required autoComplete="street-address" className="w-full" /><GlassFieldError match="valueMissing">Enter the street.</GlassFieldError></GlassField>
                      <GlassField name="at"><GlassFieldLabel>Bring it at</GlassFieldLabel><GlassTimePicker className="w-full" defaultValue="19:30" step={15} /></GlassField>
                      <GlassField name="note"><GlassFieldLabel optional="optional">For the courier</GlassFieldLabel><GlassTextarea rows={2} className="w-full" /></GlassField>
                    </div>
                    <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose type="submit" variant="solid">Save</GlassDialogClose></GlassDialogFooter>
                  </GlassForm>
                </GlassDialogContent>
              </GlassDialog>
              <GlassSheetFooter><GlassSheetClose>Back</GlassSheetClose><GlassSheetClose variant="solid" disabled={!address} onClick={() => { log('order'); toast.success('Ordered'); go('track') }}>Order</GlassSheetClose></GlassSheetFooter>
            </GlassSheetContent>
          </GlassSheet>
        </Page></GlassTabBarPanel>
        <GlassTabBarPanel value="track"><Page>
          <H1 end={<GlassButton size="lg" icon={I(Message01Icon)} iconPosition="start" onClick={() => go('chat')}>Chat</GlassButton>}>Order 4118</H1>
          <GlassTimeline aria-label="Order 4118" items={['Ordered', 'Cooking', 'On the way', 'At your door'].map((title, i) => ({ id: title, title, ...(i <= step ? { time: start.current + i * 5e5 } : { timeLabel: 'Soon' }), active: i === step, body: i === 2 ? 'With Tomasz, two stops before you' : undefined }))} />
          <GlassPanel className="p-4">{address ?? 'No address yet'}</GlassPanel>
        </Page></GlassTabBarPanel>
      </GlassTabBar>
    </>
  )
}

// ---------------------------------------------------------------- the habits
const days = Array.from({ length: 14 }, (_, i) => ({ day: `2026-12-${String(i + 12).padStart(2, '0')}`, water: 4 + ((i * 5) % 6), steps: 3000 + ((i * 1733) % 7000) }))
export function Habit() {
  const [at, go] = useRoute<'today' | 'charts'>('today')
  const [done, setDone] = useState<string[]>(['2026-12-20', '2026-12-21', '2026-12-23']), [day, setDay] = useState<string | null>('2026-12-25')
  const [sleep, setSleep] = useState(7.5), [mood, setMood] = useState(60), [energy, setEnergy] = useState(40), [k, setK] = useState({ water: 5, coffee: 2, screen: 40 }), [range, setRange] = useState('week'), [remind, setRemind] = useState(true)
  const L = (n: string, f: (v: any) => void) => (v: any) => { log(n, v); f(v) }
  return (
    <>
      <GlassToaster />
      <GlassTabBar aria-label="Habits" value={at} onValueChange={go} className={BAR} items={[{ value: 'today', label: 'Today', icon: I(Calendar03Icon) }, { value: 'charts', label: 'Charts', icon: I(ChartLineData01Icon) }]}>
        <GlassTabBarPanel value="today"><Page>
          <H1 end={<GlassSheet><GlassSheetTrigger size="lg" icon={I(Share08Icon)} iconPosition="start">Share</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Share Your Month</GlassSheetTitle><GlassSheetDescription>Whoever has the link sees the calendar, not the notes.</GlassSheetDescription><GlassSheetBody><div className="flex flex-col items-center gap-4 py-2"><GlassQrCode value="https://example.com/h/8Kd2" label="Your month" className="w-40" /><GlassCopyButton variant="soft" value="https://example.com/h/8Kd2" label="Copy the link" copiedLabel="Copied" /><Switch label="With the charts" checked /></div></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>}>Today</H1>
          <GlassCalendar aria-label="Days" className="self-center" value={day} onValueChange={L('day', setDay)} marks={done.map((date) => ({ date, tone: 'green' as const, label: 'Done' }))} />
          <GlassPanel className="flex flex-col gap-6 p-4">
            <RangeSlider label="Sleep, hours" min={0} max={12} step={0.5} value={sleep} onChange={L('sleep', setSleep)} />
            <RangeSlider label="Mood" color="#34c759" value={mood} onChange={L('mood', setMood)} />
            <RangeSlider label="Energy" color="#ff9500" value={energy} onChange={L('energy', setEnergy)} />
          </GlassPanel>
          <GlassPanel className="flex justify-between gap-2 p-4">
            <GlassKnob label="Water" min={0} max={12} value={k.water} onValueChange={L('water', (water) => setK((x) => ({ ...x, water })))} />
            <GlassKnob label="Coffee" min={0} max={6} marks={[0, 1, 2, 3]} value={k.coffee} onValueChange={L('coffee', (coffee) => setK((x) => ({ ...x, coffee })))} />
            <GlassKnob label="Screen" gesture="around" value={k.screen} onValueChange={L('screen', (screen) => setK((x) => ({ ...x, screen })))} />
          </GlassPanel>
          <Switch label="Remind me" checked={remind} onChange={L('remind', setRemind)} />
          <GlassField name="at"><GlassFieldLabel>At</GlassFieldLabel><GlassTimePicker className="w-full" size="lg" defaultValue="21:00" step={15} /></GlassField>
          <GlassSlideToConfirm successLabel="Done today" resetAfter={2000} onConfirm={() => { log('done'); setDone((d) => [...d, '2026-12-25']) }}>Slide when it is done</GlassSlideToConfirm>
          <GlassItemGroup aria-label="Habits">{['Read ten pages', 'Walk after lunch', 'No phone in bed', 'Water the plants', 'Write a line'].map((h, i) => <GlassItem key={h} title={h} description={`${i + 3} days in a row`} meta={<GlassProgressCircle size="sm" value={20 * (i + 1)} aria-label={h} />} onClick={() => log('habit', h)} />)}</GlassItemGroup>
        </Page></GlassTabBarPanel>
        <GlassTabBarPanel value="charts"><Page>
          <H1>Charts</H1>
          <GlassTabs aria-label="Range" value={range} onValueChange={L('range', setRange)} options={[{ value: 'week', label: 'Week' }, { value: 'two', label: 'Two weeks' }]} />
          <GlassLineChart aria-label="Water" data={range === 'week' ? days.slice(7) : days} x="day" series={[{ key: 'water', label: 'Glasses' }]} />
          <GlassBarChart aria-label="Steps" data={range === 'week' ? days.slice(7) : days} x="day" series={[{ key: 'steps', label: 'Steps' }]} />
          <GlassDonutChart aria-label="Time" data={[{ label: 'Sleep', value: 8 }, { label: 'Work', value: 7 }, { label: 'Walk', value: 2 }]} />
        </Page></GlassTabBarPanel>
      </GlassTabBar>
    </>
  )
}
export const SCENES = { bank: Bank, delivery: Delivery, habit: Habit }
const Long = ({ side }: any) => <div className="p-20"><GlassSheet side={side}><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Line 4</GlassSheetTitle><GlassSheetBody><ul>{Array.from({ length: 40 }, (_, i) => <li key={i} className="py-3">Stop {i}</li>)}</ul></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></div>
Object.assign(SCENES, { long: () => <Long side="bottom" />, longRight: () => <Long side="right" />, longTop: () => <Long side="top" /> })
Object.assign(SCENES, { longDialog: () => <div className="p-20"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Line 4</GlassDialogTitle><ul className="min-h-0 overflow-y-auto">{Array.from({ length: 40 }, (_, i) => <li key={i} className="py-3">Stop {i}</li>)}</ul><GlassDialogFooter><GlassDialogClose variant="solid">Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div> })
