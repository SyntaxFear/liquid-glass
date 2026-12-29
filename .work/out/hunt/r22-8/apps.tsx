import { useMemo, useRef, useState } from 'react'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassLyrics } from '@/components/liquid-glass/glass-lyrics'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuBadge, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarRail, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassBrowserTabs, GlassBrowserTabsPanel, type GlassBrowserTab } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassMenuItem, GlassMenuSeparator, GlassMenu, GlassMenuTrigger, GlassMenuContent } from '@/components/liquid-glass/glass-menu'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

const I = ({ d = 'M4 6h16v12H4zM4 7l8 6 8-6' }: { d?: string }) => <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const NOTE = 'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const Pic = ({ c }: { c: string }) => <div className="size-full" style={{ background: c }} />
const GOODS = [['mug', 'Enamel mug', 24, '#5ac8fa'], ['lamp', 'Reading lamp', 89.5, '#ffcc00'], ['rug', 'Wool rug', 240, '#ff6482'], ['pot', 'Tea pot', 42, '#34c759']] as const

export function Shop() {
  const [items, setItems] = useState([{ id: 'mug', title: 'Enamel mug', price: 24, quantity: 2, media: <Pic c="#5ac8fa" /> }, { id: 'lamp', title: 'Reading lamp', price: 89.5, quantity: 1, max: 3, media: <Pic c="#ffcc00" /> }])
  const [open, setOpen] = useState(false)
  const [off, setOff] = useState(false)
  const [paid, setPaid] = useState<any>(null)
  const [card, setCard] = useState<any>(null)
  const adjustments = [{ label: 'Delivery', amount: 4.5 }, ...(off ? [{ label: 'HELLO20', amount: -20 }] : [])]
  const add = (id: string) => { const g = GOODS.find((g) => g[0] === id)!; setItems((all) => (all.some((i) => i.id === id) ? all.map((i) => (i.id === id ? { ...i, quantity: (i.quantity ?? 1) + 1 } : i)) : [...all, { id, title: g[1], price: g[2], quantity: 1, media: <Pic c={g[3]} /> }])) }
  const cart = { items, adjustments, onQuantityChange: (id: string, quantity: number) => setItems((all) => all.map((i) => (i.id === id ? { ...i, quantity } : i))), onRemove: (id: string) => setItems((all) => all.filter((i) => i.id !== id)) }
  return (
    <div className="mx-auto max-w-5xl pb-24">
      <GlassNavbar>
        <GlassNavbarBrand href="#">North &amp; Pine</GlassNavbarBrand>
        <GlassNavbarLinks><GlassNavbarLink href="#a" current>Shop</GlassNavbarLink><GlassNavbarLink href="#b">Stories</GlassNavbarLink></GlassNavbarLinks>
        <GlassNavbarActions><GlassSheet side="right" open={open} onOpenChange={setOpen}>
          <GlassSheetTrigger asChild><GlassNavbarAction variant="solid">Cart {items.length}</GlassNavbarAction></GlassSheetTrigger>
          <GlassSheetContent>
            <GlassSheetTitle>Cart</GlassSheetTitle>
            <GlassSheetBody><GlassShoppingCart {...cart} variant="bare" title={null} onCheckout={async () => { await wait(300); setOpen(false); document.getElementById('checkout')?.scrollIntoView() }} /></GlassSheetBody>
          </GlassSheetContent>
        </GlassSheet></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="flex flex-col gap-8 pt-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {GOODS.map(([id, title, price, c]) => <GlassProductCard key={id} title={title} description="In stock" media={<Pic c={c} />} price={price} rating={4.4} ratingCount={128} onAdd={async () => { await wait(300); add(id); toast.success(`${title} is in the cart`, { action: { label: 'Open', onAction: () => setOpen(true) } }) }} />)}
        </div>
        <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2027-01-31" onApply={async (code) => { await wait(200); setOff(true); return code === 'HELLO20' }} />
        <div id="checkout" className="grid gap-6 md:grid-cols-[1fr_20rem]">
          <GlassForm onSubmit={async (v: any) => { await wait(300); if (v.email === 'taken@a.co') return { email: 'That address has an account.' }; setPaid({ v }) }} className="flex flex-col gap-5">
            <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError><GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError></GlassField>
            <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput defaultCountry="US" className="w-full" /><GlassFieldError match="customError" /></GlassField>
            <GlassAddressInput legend="Shipping address" name="shipping" required defaultValue={{ country: 'US' }} />
            <GlassField name="speed"><GlassSelect label="Delivery" placeholder="Choose a speed" required className="w-full" options={[{ value: 'standard', label: 'Standard' }, { value: 'express', label: 'Express' }]} /><GlassFieldError match="valueMissing">Choose a speed.</GlassFieldError></GlassField>
            <GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" onValueChange={(c, { complete }) => setCard(complete ? c : null)} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
            <Checkbox label="Save this address" name="save" />
            <GlassFormMessage sent="Paid." />
            <div className="flex gap-2"><GlassFormSubmit pendingLabel="Paying" successLabel="Paid">Pay</GlassFormSubmit><GlassFormReset>Start over</GlassFormReset></div>
          </GlassForm>
          <GlassShoppingCart items={items} adjustments={adjustments} title="Summary" className="self-start" />
        </div>
        <GlassDialog open={!!paid} onOpenChange={(o) => !o && setPaid(null)}><GlassDialogContent><GlassDialogTitle>Thank you</GlassDialogTitle><GlassReceipt variant="bare" title="North & Pine" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={items} adjustments={adjustments} payments={[{ label: 'Visa ending 4242', amount: 142 }]} code="https://northandpine.example/r/20417" /></GlassDialogContent></GlassDialog>
        <pre id="sent" className="hidden">{JSON.stringify(paid)}{String(!!card)}</pre>
      </main>
      <GlassBackToTop /><GlassToaster />
    </div>
  )
}

/** A tone, as a WAV in the page. */
const tone = (s: number) => { const n = s * 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer); const w = (o: number, t: string) => [...t].forEach((c, i) => (b[o + i] = c.charCodeAt(0))); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); for (let i = 0; i < n; i++) b[44 + i] = 128 + 20 * Math.sin(i / (3 + (i >> 11) % 5)) ; return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })) }
let files: string[] | undefined
export function Music() {
  const audio = useRef<HTMLAudioElement>(null)
  const [src] = useState(() => (files ??= [tone(30), tone(20), tone(12)]))
  const [gains, setGains] = useState([0, 3, 5, 2, -2, -4, 0, 2, 4, 6])
  const [view, setView] = useState('Lyrics')
  const [song, setSong] = useState<string | null>('tram')
  const tracks = [['tram', 'Night Tram', '#6155f5'], ['rain', 'Rain on Rustaveli', '#ff6482'], ['pier', 'The Pier', '#34c759']].map(([id, title, c], i) => ({ id, title, artist: 'Loma & Co', src: src[i], cover: <Pic c={c} />, duration: [30, 20, 12][i] }))
  return (
    <main className="mx-auto max-w-4xl px-4 pt-6 pb-40">
      <div className="mb-4 flex items-center gap-3"><h1 className="flex-1 text-2xl font-semibold">Music</h1><GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'Lyrics', label: 'Lyrics' }, { value: 'Equalizer', label: 'Equalizer' }]} /></div>
      <div className="grid gap-4 md:grid-cols-2">
        <GlassPlaylist ref={audio} tracks={tracks} title="Harbour Evenings" value={song} onValueChange={(v) => setTimeout(() => setSong(v), 80)} trackActions={(t) => [{ label: 'Remove', onSelect: () => toast(`${t.title} removed`) } as any]} />
        {view === 'Lyrics' ? <GlassLyrics media={audio} className="h-96" lines={['The last tram leaves at two', 'With nobody but you', 'The river has no hurry', 'And neither have we', 'Count the lamps along the pier', 'One for every passing year'].map((text, i) => ({ time: i * 3, text }))} /> : <GlassPanel className="flex flex-col gap-4 p-5"><GlassEqualizer aria-label="Equalizer" value={gains} onValueChange={setGains} /><RangeSlider label="Volume" value={60} showValue /></GlassPanel>}
      </div>
      <GlassDock aria-label="Apps" className="fixed inset-x-0 bottom-4 mx-auto max-w-[calc(100%-2rem)]">
        {([['Mail', '#0a84ff'], ['Music', '#ff2d55'], ['Notes', '#ffb000'], ['Photos', '#34c759'], ['Maps', '#5e5ce6']] as const).map(([l, c], i) => <GlassDockItem key={l} label={l} color={c} icon={<I d={i === 1 ? NOTE : undefined} />} badge={i ? null : 3} running={i === 1} onSelect={() => wait(700)} />)}
        <GlassDockSeparator /><GlassDockItem label="Help" icon={<I />} />
      </GlassDock>
      <GlassToaster />
    </main>
  )
}

type Order = { id: string; customer: string; status: string; total: number; placed: string }
const ORDERS: Order[] = Array.from({ length: 37 }, (_, i) => ({ id: `o${i}`, customer: ['Ana Beridze', 'Mina Sato', 'Karl Voss', 'Leyla Demir'][i % 4] + ' ' + i, status: i % 3 ? 'paid' : 'due', total: 20 + ((i * 37) % 400), placed: `2026-${String(1 + (i % 12)).padStart(2, '0')}-1${i % 9}` }))
const fields: GlassFilterField<Order>[] = [{ id: 'customer', label: 'Customer' }, { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, { value: 'due', label: 'Due' }] }, { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } }, { id: 'placed', label: 'Placed', type: 'date' }]
const cols: GlassDataTableColumn<Order>[] = [{ accessor: 'customer', header: 'Customer', sortable: true }, { accessor: 'status', header: 'Status', sortable: true }, { accessor: 'placed', header: 'Placed', sortable: true }, { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (o) => `$${o.total}` }]
const Box = ({ t, children }: any) => <GlassPanel className="flex min-w-0 flex-col gap-3 p-4"><h2 className="text-[17px] leading-6 font-semibold">{t}</h2>{children}</GlassPanel>
export function Dash() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'status', operator: 'is', value: 'paid' } as any])
  const shown = useMemo(() => applyFilters(ORDERS, filters, fields), [filters])
  const [n, setN] = useState(0)
  const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((x, i) => ({ x, a: 200 + ((i * 83 + n * 41) % 170), b: 120 + ((i * 47 + n * 13) % 140) }))
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-4 p-4 pb-24">
      <GlassPageHeader title="Reports" description="All houses, this year." actions={<><GlassSoftButton size="lg" onClick={() => setN(n + 1)}>Refresh</GlassSoftButton><GlassSoftButton size="lg" variant="solid">Share</GlassSoftButton></>} />
      <GlassStatGroup aria-label="This month"><GlassStat label="Nights booked" value={962 + n * 13} change={0.124} note="from last month" /><GlassStat label="Income" value={80310} format={{ style: 'currency', currency: 'EUR' }} /><GlassStat label="Cancelled" value={31} change={-0.08} goodWhen="down" /><GlassStat label="Guests" value={612} chart={<GlassSparkline data={[3, 5, 4, 8, 7, 9]} area />} /></GlassStatGroup>
      <div className="grid gap-4 md:grid-cols-2">
        <Box t="Nights"><GlassLineChart aria-label="Nights" data={m} x="x" series={[{ key: 'a', label: 'Lisbon' }, { key: 'b', label: 'Porto' }]} height={220} /></Box>
        <Box t="Bars"><GlassBarChart aria-label="Bars" data={m} x="x" series={[{ key: 'a', label: 'Lisbon' }]} height={220} /></Box>
        <Box t="Funnel"><GlassFunnelChart aria-label="Funnel" data={[{ label: 'Opened the page', value: 12400 }, { label: 'Picked dates', value: 5180 + n * 300 }, { label: 'Booked', value: 1240 }]} /></Box>
        <Box t="Where from"><GlassDonutChart aria-label="Where" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }, { label: 'Friends', value: 90 }]} /></Box>
        <Box t="Spent"><GlassTreemap aria-label="Spent" valueLabel="Spent" data={[{ label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] }, { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] }]} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} /></Box>
        <Box t="Distance"><GlassScatterPlot aria-label="Houses" x="km" y="price" xLabel="Distance" yLabel="A night" label="name" group="place" data={[{ km: 2.4, price: 140, name: 'Mill House', place: 'In town' }, { km: 0.9, price: 210, name: 'Pier House', place: 'By the water' }, { km: 7.8, price: 65, name: 'Summit House', place: 'In the hills' }]} /></Box>
        <Box t="Hours"><GlassHeatmap aria-label="Guests by the hour" rows={['Mon', 'Tue', 'Wed']} columns={['9:00', '10:00', '11:00']} data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]} /></Box>
        <Box t="Money"><GlassSankeyChart aria-label="Money" data={[{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }]} /></Box>
        <Box t="Load"><GlassGauge label="Processor" value={64} format={(v) => `${v}%`} zones={[{ from: 0, label: 'Normal', tone: 'green' }, { from: 60, label: 'Busy', tone: 'orange' }, { from: 85, label: 'Too much', tone: 'red' }]} /></Box>
        <GlassLeaderboard aria-label="This week" items={[{ id: 'ana', name: 'Ana Beridze', score: 980, change: 2 }, { id: 'karl', name: 'Karl Voss', score: 700, change: -1 }, { id: 'mina', name: 'Mina Sato', score: 402, me: true }]} />
      </div>
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={ORDERS.length} />
      <GlassDataTable columns={cols} data={shown} aria-label="Orders" rowId={(o) => o.id} filterable selectable selectionActions={(ids, clear) => <GlassButtonGroupItem onClick={clear}>Archive {ids.length}</GlassButtonGroupItem>} pageSize={10} />
    </main>
  )
}

const F = ({ l, n, children, h }: any) => <GlassField name={n}>{l && <GlassFieldLabel>{l}</GlassFieldLabel>}{children}{h && <GlassFieldHint>{h}</GlassFieldHint>}<GlassFieldError match="valueMissing">This is needed.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
const ICONS = ['star', 'heart', 'home', 'mail', 'map'].map((name) => ({ name, icon: <I /> }))
export function Settings() {
  const [sent, setSent] = useState<any>(null)
  const [font, setFont] = useState<string | null>('Georgia')
  return (
    <main className="mx-auto max-w-3xl p-4 pb-24">
      <GlassForm onSubmit={async (v) => { await wait(100); setSent(v) }} className="grid gap-5 sm:grid-cols-2">
        <F l="Name" n="name"><GlassInput required className="w-full" defaultValue="Ana" /></F>
        <F n="role"><GlassSelect label="Role" className="w-full" defaultValue="admin" options={[{ value: 'admin', label: 'Admin' }, { value: 'guest', label: 'Guest' }]} /></F>
        <F l="Country" n="country"><GlassCountryPicker required className="w-full" suggested={['GE', 'TR']} /></F>
        <F l="City" n="city"><GlassCombobox className="w-full" required placeholder="Choose" options={['Tbilisi', 'Batumi', 'Mestia'].map((label) => ({ value: label.toLowerCase(), label }))} /></F>
        <F l="Time zone" n="zone"><GlassTimeZonePicker defaultValue="local" className="w-full" /></F>
        <F l="Teams" n="teams"><GlassMultiSelect className="w-full" defaultValue={['a']} options={[{ value: 'a', label: 'Design' }, { value: 'b', label: 'Sales' }]} /></F>
        <F l="Font" n="font"><GlassFontPicker value={font} onValueChange={setFont} className="w-full" /></F>
        <F l="Department" n="dept"><GlassCascader className="w-full" options={[{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }, { value: 'ge', label: 'Georgia' }] }, { value: 'as', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }] }]} /></F>
        <F l="Billing month" n="month"><GlassMonthPicker required className="w-full" /></F>
        <F l="Due" n="due"><GlassDatePicker required className="w-full" /></F>
        <F l="Starts at" n="time"><GlassTimePicker className="w-full" /></F>
        <F l="Number plate" n="plate"><GlassMaskedInput mask="@@-###-@@" uppercase className="w-full" /></F>
        <F l="Open search" n="keys"><GlassShortcutRecorder defaultValue="mod+k" className="w-full" /></F>
        <F l="Seats" n="seats"><GlassNumberInput defaultValue={3} min={1} max={9} className="w-full" /></F>
        <F l="Accent" n="accent"><GlassColorPicker defaultValue="#0a84ff" showValue /></F>
        <F l="Cover" n="cover"><GlassGradientPicker defaultValue="linear-gradient(90deg, #ff2d55, #6155f5)" showValue /></F>
        <F l="Volume" n="volume"><RangeSlider value={40} /></F>
        <F l="Plan" n="plan"><RadioGroup options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} value="free" /></F>
        <div className="flex items-center gap-3"><GlassLanguageSwitcher languages={['en', 'de', 'ka', 'pt-BR']} defaultValue="en" /><GlassButton>Button</GlassButton></div>
        <div className="flex items-center gap-3"><GlassEmojiPicker /><GlassIconPicker icons={ICONS as any} aria-label="Icon" /><GlassThemeSwitcher storageKey={null} target="#nothing" /></div>
        <Switch label="Notifications" description="Banners and sounds" name="note" />
        <div className="col-span-full flex gap-2"><GlassFormSubmit>Save</GlassFormSubmit><GlassFormReset>Undo</GlassFormReset></div>
      </GlassForm>
      <pre id="sent" className="hidden">{JSON.stringify(sent)}</pre>
    </main>
  )
}

export function Shell() {
  const [news, setNews] = useToastNotifications()
  const [tabs, setTabs] = useState<GlassBrowserTab[]>([{ value: 'trip', label: 'Trip to Lisbon' }, { value: 'map', label: 'Map', unsaved: true }, { value: 'mail', label: 'Mail' }])
  const [tab, setTab] = useState<string | null>('trip')
  const [dlg, setDlg] = useState(false)
  const close = (v: string) => setTabs((all) => all.filter((t) => t.value !== v))
  return (
    <GlassSidebarProvider storageKey={null}>
      <GlassSidebar><GlassSidebarContent><GlassSidebarGroup collapsible><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu>
        {['Inbox', 'Invoices', 'Trips'].map((l, i) => <GlassSidebarMenuItem key={l}><GlassSidebarMenuButton href={`#${l}`} current={i === 2}><I /> {l}</GlassSidebarMenuButton>{i === 0 && <GlassSidebarMenuBadge>{news.length}</GlassSidebarMenuBadge>}</GlassSidebarMenuItem>)}
      </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
      <GlassSidebarFooter><GlassUserMenu details variant="plain" user={{ name: 'Ana Beridze', email: 'ana@example.com' }}><GlassMenuItem onSelect={() => setDlg(true)}>Settings</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => toast('Signed out')}>Sign out</GlassMenuItem></GlassUserMenu></GlassSidebarFooter><GlassSidebarRail /></GlassSidebar>
      <GlassSidebarInset className="min-w-0 px-4 pb-20">
        <GlassPageHeader title="Svaneti" description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack href="#trips">Trips</GlassPageHeaderBack>}
          actions={<><GlassSidebarTrigger /><GlassCommandDialog items={[{ value: 'trip', label: 'New trip', group: 'Trips', shortcut: 'mod+shift+l', onSelect: () => toast.success('Trip made') }, { value: 'set', label: 'Open settings', group: 'App', onSelect: () => setDlg(true) }, { value: 'theme', label: 'Change theme', group: 'App', items: [{ value: 'l', label: 'Light' }, { value: 'd', label: 'Dark' }] }]}><GlassDialogTrigger asChild><GlassSoftButton size="lg">Search <GlassKbd keys="mod+k" size="sm" /></GlassSoftButton></GlassDialogTrigger></GlassCommandDialog>
          <GlassNotificationBell variant="plain" items={news} onItemsChange={setNews} /><GlassAppSwitcher variant="plain" value="mail" apps={[{ value: 'mail', label: 'Mail', icon: <I />, color: '#1e6ef4' }, { value: 'docs', label: 'Docs', icon: <I />, color: '#34c759' }]} /><GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com' }} variant="plain"><GlassMenuItem onSelect={() => setDlg(true)}>Settings</GlassMenuItem></GlassUserMenu></>} />
        <GlassBrowserTabs aria-label="Open pages" items={tabs} onItemsChange={setTabs} value={tab} onValueChange={setTab} onAdd={() => { const value = 'n' + Math.random(); setTabs((a) => [...a, { value, label: 'Untitled' }]); setTab(value) }} className="mt-4 w-full">
          {tabs.map((p) => <GlassBrowserTabsPanel key={p.value} value={p.value} className="pt-4"><GlassPanel className="flex flex-col gap-3 p-5"><p>{p.label}</p><div className="flex gap-2"><GlassSoftButton onClick={() => toast.success('Saved ' + p.label)}>Save</GlassSoftButton><GlassMenu><GlassMenuTrigger asChild><GlassSoftButton>More</GlassSoftButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => close(p.value)}>Close</GlassMenuItem></GlassMenuContent></GlassMenu></div></GlassPanel></GlassBrowserTabsPanel>)}
        </GlassBrowserTabs>
        {Array.from({ length: 30 }, (_, i) => <p key={i} className="py-3">Day {i + 1}: up the valley and over the pass, with the towers of the village behind.</p>)}
        <GlassDialog open={dlg} onOpenChange={setDlg}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><div className="flex flex-col gap-4"><GlassLanguageSwitcher languages={['en', 'de', 'ka']} defaultValue="en" /><GlassCountryPicker aria-label="Country" /><GlassShortcutRecorder aria-label="Keys" defaultValue="mod+j" /></div></GlassDialogContent></GlassDialog>
        <GlassToaster />
      </GlassSidebarInset>
    </GlassSidebarProvider>
  )
}
