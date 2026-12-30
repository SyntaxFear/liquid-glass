'use client'
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Building03Icon, FingerPrintIcon, Mail01Icon, Moon02Icon, Sun03Icon, VolumeHighIcon, Wifi01Icon, Camera01Icon, FlashlightIcon, ShoppingBag02Icon, BluetoothIcon, AirplaneModeIcon, Timer02Icon } from '@hugeicons/core-free-icons'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

const pic = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${ground}" d="M0 0h64v64H0z"/>${shapes}</svg>`)}`
const GOODS = [
  { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, originalPrice: 32, src: pic('#f3c9a5', '<path fill="#2b7a99" d="M16 18h27v24a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z"/>'), max: 6 },
  { id: 'lamp', title: 'Storm lantern', description: 'Brass, burns eight hours', price: 89.5, src: pic('#dfe6ef', '<path fill="#e4573d" d="M24 12h16l8 18H16z"/><path fill="#33415c" d="M30 30h4v18h-4z"/>'), max: 3 },
  { id: 'rope', title: 'Hemp rope', description: '12 m, tarred', price: 18.25, src: pic('#d8ead9', '<circle cx="32" cy="32" r="16" fill="none" stroke="#8a6a3f" stroke-width="7"/>') },
  { id: 'coat', title: 'Oilskin coat', description: 'Mustard yellow, sizes S to XXL', price: 164, src: pic('#26406b', '<path fill="#f0b429" d="M20 16h24l6 34H14z"/>') },
]
const MAKERS = [{ id: 'ana', name: 'Ana Beridze', does: 'Enamel, Batumi' }, { id: 'tomas', name: 'Tomás Rivera', does: 'Rope and knots' }, { id: 'aiko', name: 'Aiko Mori', does: 'Lets in only people they know' }]
const first = {
  user: null as string | null, last: null as string | null, cart: [{ id: 'mug', quantity: 2 }, { id: 'rope', quantity: 1 }], coupon: null as string | null, follows: ['tomas'], order: null as null | { number: string; total: number; status: 'valid' | 'used' },
  photos: true, front: ['mug', 'lamp'], sky: 'linear-gradient(90deg, #ff8d6b 0%, #6155f5 100%)', locked: false,
  plan: [
    { value: 'pack', label: 'Pack the crates', start: '2026-12-28', end: '2026-12-31', progress: 70, description: 'Nino and Emre' },
    { value: 'boat', label: 'Boat to Poti', start: '2027-01-02', end: '2027-01-04', progress: 0, after: 'pack', tone: 'orange' },
    { value: 'customs', label: 'Customs', start: '2027-01-05', end: '2027-01-06', progress: 0, after: 'boat' },
    { value: 'shop', label: 'In the shop', start: '2027-01-08', milestone: true, after: 'customs', tone: 'green' },
  ] as GlassGanttTask[],
  house: { wifi: true, blue: false, plane: false, sun: 64, vol: 40, focus: true, torch: false },
}
type State = typeof first
const KEY = 'tide'
let state: State = (() => { try { return { ...first, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } } catch { return first } })()
const subs = new Set<() => void>()
const set = (next: Partial<State> | ((s: State) => Partial<State>)) => { state = { ...state, ...(typeof next === 'function' ? next(state) : next) }; localStorage.setItem(KEY, JSON.stringify(state)); w.store = state; subs.forEach((f) => f()) }
const useStore = () => useSyncExternalStore((f) => (subs.add(f), () => { subs.delete(f) }), () => state)
const w = window as any
w.store = state; w.server ??= { ...state }; w.calls ??= []; w.fail ??= []
/** The server: 200 to 900 ms, and it fails when the day's script says so. */
const ask = <T,>(what: string, body: unknown, answer: () => T, ms = 450) => new Promise<T>((yes, no) => { w.calls.push([what, body]); setTimeout(() => { const i = w.fail.indexOf(what); if (i >= 0) { w.fail.splice(i, 1); no(new Error('Offline')) } else yes(answer()) }, ms) })
const save = (what: keyof State, value: any) => ask('save ' + what, value, () => { w.server = { ...w.server, [what]: value } })

const useHash = () => useSyncExternalStore((f) => (addEventListener('hashchange', f), () => removeEventListener('hashchange', f)), () => location.hash.slice(2) || 'shop')
const go = (to: string) => { location.hash = '/' + to; scrollTo(0, 0) }
const things = (s: State) => s.cart.map(({ id, quantity }) => { const { src, ...good } = GOODS.find((g) => g.id === id)!; return { ...good, quantity, media: <GlassImage src={src} alt="" placeholder="#ddd" /> } })
const sumOf = (s: State) => s.cart.reduce((sum, c) => sum + GOODS.find((g) => g.id === c.id)!.price * c.quantity, 0)
const offOf = (s: State) => (s.coupon === 'HELLO20' ? -sumOf(s) * 0.2 : s.coupon === 'LEAVES5' ? -5 : 0)

function Cart({ bare, done }: { bare?: boolean; done?: () => void }) {
  const s = useStore()
  const put = (cart: State['cart']) => { const was = state.cart; set({ cart }); if (state.coupon === 'LEAVES5' && sumOf(state) < 40) { set({ coupon: null }); toast('The $5 coupon needs $40') } save('cart', cart).catch(() => { set({ cart: was }); toast.error('Not saved', { description: 'The cart is as it was.' }) }) }
  return (
    <GlassShoppingCart
      {...(bare ? { variant: 'bare' as const, title: null, 'aria-label': 'Cart' } : {})}
      items={things(s)}
      onQuantityChange={(id, quantity) => put(state.cart.map((c) => (c.id === id ? { ...c, quantity } : c)))}
      onRemove={(id) => ask('remove', id, () => { const cart = state.cart.filter((c) => c.id !== id); w.server.cart = cart; set({ cart }) }, 600).catch(() => { toast.error('It is still in the cart') })}
      adjustments={[{ label: 'Delivery', amount: sumOf(s) > 100 ? 'Free' : 4.5 }, ...(s.coupon ? [{ label: s.coupon, amount: offOf(s) }] : [])]}
      onCheckout={() => ask('pay', { cart: state.cart, coupon: state.coupon }, () => { set({ order: { number: 'TT-48213', total: sumOf(state) + offOf(state), status: 'valid' }, cart: [], coupon: null }); done?.(); setTimeout(() => go('order'), 700) }, 900)}
      className={bare ? '' : 'max-w-sm'}
    />
  )
}
const Coupons = () => {
  const s = useStore()
  const apply = (code: string) => ask('coupon', code, () => { if (code === 'LEAVES5' && sumOf(state) < 40) return false; w.server.coupon = code; set({ coupon: code }); return true }, 600)
  return (
    <div className="flex w-full flex-col gap-4" data-coupons="">
      <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" applied={s.coupon === 'HELLO20'} onApply={apply} />
      <GlassCoupon offer="$5 off" title="Winter storms" description="From $40" code="LEAVES5" expires="2099-02-28" applied={s.coupon === 'LEAVES5'} onApply={apply} />
      <GlassCoupon offer="$10 off" title="Autumn days" description="From $90" code="AUTUMN10" expires="2026-11-30" onApply={apply} />
    </div>
  )
}
const Head = ({ title, children }: { title: string; children?: ReactNode }) => <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h1 className="text-[28px] leading-9 font-semibold tracking-tight">{title}</h1>{children}</div>

function Login() {
  const s = useStore()
  const enter = (way: string) => ask('sign in', way, () => { set({ user: 'Mara Lind', last: way }); go('shop') }, 800)
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-6 pt-6">
      <GlassPanel className="w-full p-6">
        <h1 className="text-center text-[22px] leading-7 font-semibold">Welcome back</h1>
        <p className="mt-1 mb-6 text-center text-sm opacity-70">Your cart is where you left it.</p>
        <GlassForm onSubmit={async ({ email, password }: any) => { await ask('login', email, () => null, 700); if (password !== 'harbour') return { password: 'That is not the password.' }; set({ user: 'Mara Lind', last: 'email' }); go('shop') }}>
          <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError></GlassField>
          <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required className="w-full" /><GlassFieldError match="valueMissing">Enter your password.</GlassFieldError></GlassField>
          <GlassFormMessage />
          <GlassFormSubmit pendingLabel="Signing in" className="w-full">Sign in</GlassFormSubmit>
        </GlassForm>
        <div className="my-5 text-center text-[13px] opacity-60">or</div>
        <GlassSignInButtons onSignIn={enter} last={s.last}>
          <GlassSignInButton value="passkey" icon={<HugeiconsIcon icon={FingerPrintIcon} />}>Continue with a passkey</GlassSignInButton>
          <GlassSignInButton value="link" icon={<HugeiconsIcon icon={Mail01Icon} />}>Send me a link</GlassSignInButton>
          <GlassSignInButton value="work" icon={<HugeiconsIcon icon={Building03Icon} />} asChild><a href="#/work">I work here</a></GlassSignInButton>
        </GlassSignInButtons>
      </GlassPanel>
    </div>
  )
}
function Shop() {
  const s = useStore()
  const [find, setFind] = useState(''); const [mine, setMine] = useState('all')
  const add = (id: string) => ask('add', id, () => { const has = state.cart.find((c) => c.id === id); const cart = has ? state.cart.map((c) => (c.id === id ? { ...c, quantity: c.quantity + 1 } : c)) : [...state.cart, { id, quantity: 1 }]; w.server.cart = cart; set({ cart }) }, 350)
  return (
    <>
      <div className="mb-8 flex min-h-36 items-end rounded-[28px] p-6 text-white" style={{ background: s.sky }}><p className="text-2xl font-semibold text-shadow-[0_1px_8px_rgb(0_0_0/0.4)]">Winter storms are here</p></div>
      <Head title="Shop"><GlassInput aria-label="Find" placeholder="Find" value={find} onValueChange={setFind} className="w-44" /></Head>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GOODS.filter((g) => g.title.toLowerCase().includes(find.toLowerCase())).map(({ id, src, max: _, ...g }) => <GlassProductCard key={id} {...g} media={<GlassImage src={src} alt="" />} onAdd={() => add(id)} />)}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_20rem]">
        <section>
          <Head title="Makers"><GlassTabs aria-label="Makers" value={mine} onValueChange={setMine} options={[{ value: 'all', label: 'All' }, { value: 'mine', label: 'Followed' }]} /></Head>
          <GlassPanel className="p-2"><ul>{MAKERS.filter((m) => mine === 'all' || s.follows.includes(m.id)).map(({ id, name, does }) => (
            <li key={id} className="flex items-center gap-3 p-3"><GlassAvatar name={name} size="sm" /><div className="min-w-0 flex-1 text-sm leading-5"><p className="font-semibold">{name}</p><p className="opacity-70">{does}</p></div>
              <GlassFollowButton variant="soft" icon={null} className="w-24" aria-label={`Follow ${name}`} pressed={s.follows.includes(id)} onPressedChange={async (on) => { const next = on ? [...state.follows, id] : state.follows.filter((f) => f !== id); const was = state.follows; set({ follows: next }); try { await save('follows', next) } catch (e) { set({ follows: was }); throw e } }} /></li>
          ))}</ul></GlassPanel>
        </section>
        <section><Head title="Coupons" /><Coupons /></section>
      </div>
    </>
  )
}
function CartPage() {
  return <><Head title="Your cart" /><div className="grid items-start gap-6 md:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]"><Cart /><Coupons /></div></>
}
const steps = [
  { id: 'ask', label: 'Order comes in', description: 'From the site or by phone.' }, { id: 'stock', label: 'On the shelf?', description: 'Emre looks twice.' }, { id: 'pack', label: 'Pack it', description: 'Paper, no plastic.' }, { id: 'boat', label: 'Wait for the boat', description: 'It comes on Mondays.' }, { id: 'hatch', label: 'At the hatch', tone: 'green' as const, description: 'Show the ticket.' },
]
function Order() {
  const s = useStore()
  const [sure, setSure] = useState(false)
  if (!s.order) return <><Head title="Your order" /><GlassAlert title="No order yet" actions={<GlassAlertAction onClick={() => go('shop')}>To the shop</GlassAlertAction>}>What you buy stands here.</GlassAlert></>
  return (
    <>
      <Head title="Your order"><span className="text-sm opacity-70">Total {s.order.total.toFixed(2)}</span></Head>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <GlassTicket title="Pick up at the hatch" description="Tide & Timber, North Pier" details={[{ label: 'Day', value: '2 Jan' }, { label: 'From', value: '10:00' }, { label: 'For', value: s.user ?? 'Mara Lind' }]} code={`https://tide.example/p/${s.order.number}`} number={s.order.number} status={s.order.status}>
            <GlassButton size="sm" disabled={s.order.status !== 'valid'} onClick={() => setSure(true)}>I have it</GlassButton>
          </GlassTicket>
          <GlassDialog open={sure} onOpenChange={setSure}><GlassDialogContent><GlassDialogTitle>Have you got it all?</GlassDialogTitle><GlassDialogDescription>The ticket cannot be used again.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Not yet</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => ask('used', s.order!.number, () => { set({ order: { ...state.order!, status: 'used' } }); w.server.order = state.order }).catch(() => { toast.error('Try once more') })}>Yes, all of it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
          <GlassPanel className="flex items-center justify-around gap-2 p-4"><GlassAnalogClock variant="bare" size="md" label="At the hatch" timeZone="Asia/Tbilisi" seconds /><GlassAnalogClock variant="bare" size="md" label="Where you are" /><GlassAnalogClock variant="bare" size="md" label="Hatch opens" at="2027-01-02T06:00Z" timeZone="Asia/Tbilisi" /></GlassPanel>
        </div>
        <GlassFlowDiagram aria-label="How your order goes" nodes={steps} data={[{ from: 'ask', to: 'stock' }, { from: 'stock', to: 'pack', label: 'Yes' }, { from: 'stock', to: 'boat', label: 'No' }, { from: 'boat', to: 'stock' }, { from: 'pack', to: 'hatch' }]} defaultActive="pack" />
      </div>
    </>
  )
}
const Story = () => (
  <>
    <GlassScrollProgress from="article" color="#d9481c" />
    <article className="mx-auto max-w-xl space-y-5 text-[17px] leading-7">
      <h1 className="text-[32px] leading-10 font-semibold tracking-tight">The man who tars the rope</h1>
      <div className="flex items-center gap-3 text-sm"><GlassAvatar name="Tomás Rivera" size="sm" /><span className="flex-1">Tomás Rivera, North Pier</span><Follow id="tomas" /></div>
      {['He begins at five, before the wind.', 'The tar has to be warm, not hot. Hot tar runs through the rope and out of it again, and warm tar stays.', 'A rope of twelve metres takes four hours, and two people if one of them talks.', 'Nobody asked him to do it this way. His grandfather did, and the rope is still in the harbour.', 'In winter the hall smells of it for weeks, and the cats stay away until March.', 'When a rope is done he hangs it over the beam and does not look at it for three days.'].map((t) => <p key={t}>{t} {t} {t}</p>)}
    </article>
    <section className="mx-auto mt-16 max-w-xl"><h2 className="mb-4 text-xl font-semibold">More to read</h2><div className="h-[500px] rounded-[20px] bg-[#0f766e]" /></section>
  </>
)
const Follow = ({ id }: { id: string }) => { const s = useStore(); return <GlassFollowButton size="sm" aria-label="Follow Tomás Rivera" pressed={s.follows.includes(id)} onPressedChange={(on) => { const next = on ? [...state.follows, id] : state.follows.filter((f) => f !== id); set({ follows: next }); return save('follows', next) }} /> }
const GB = 1e9
function Studio() {
  const s = useStore()
  const [front, setFront] = useState(s.front), [sky, setSky] = useState(s.sky)
  const [ask2, setAsk2] = useState(false)
  return (
    <>
      <Head title="Studio" />
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
        <GlassForm className="max-w-xl" onSubmit={async (v: any) => { w.sent = v; const next = { front: [v.front].flat().filter(Boolean), sky: v.sky }; await ask('save studio', next, () => { w.server = { ...w.server, ...next } }, 700); set(next as any); toast.success('The front page is new') }}>
          <GlassField name="front"><GlassFieldLabel>On the front page</GlassFieldLabel>
            <GlassTransferList options={GOODS.map((g) => ({ value: g.id, label: g.title, description: g.description }))} value={front} onValueChange={setFront} fromLabel="In the shop" toLabel="Front page" filterable required size="sm" empty="Nothing yet" />
            <GlassFieldHint>They stand there in this order.</GlassFieldHint><GlassFieldError match="valueMissing">Take one thing at least.</GlassFieldError></GlassField>
          <GlassField name="sky"><GlassFieldLabel>Colours of the banner</GlassFieldLabel><GlassGradientPicker size="lg" className="w-full" value={sky} onValueChange={setSky} presets={[{ value: 'linear-gradient(90deg, #ff2d55, #6155f5)', label: 'Evening' }, { value: 'linear-gradient(135deg, #00c3d0, #0088ff, #6155f5)', label: 'Lagoon' }]} /></GlassField>
          <div className="h-20 rounded-[20px]" data-sky="" style={{ background: sky }} />
          <GlassFormMessage /><GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="self-end">Save</GlassFormSubmit>
        </GlassForm>
        <GlassCard className="flex flex-col gap-5 p-6">
          <GlassStorageMeter label="Pictures" max={64 * GB} data={[{ label: 'Photos of the sea', value: 31.8 * GB }, { label: 'Products', value: 12.6 * GB }, { label: 'Films', value: 9.1 * GB }, { label: 'Letters', value: 0.2 * GB }].filter((d) => s.photos || d.label !== 'Photos of the sea')} />
          <button type="button" className="hidden" />
          <GlassButton size="sm" onClick={() => (s.photos ? setAsk2(true) : set({ photos: true }))}>{s.photos ? 'Delete the sea' : 'Bring it back'}</GlassButton>
        </GlassCard>
      </div>
      <GlassDialog open={ask2} onOpenChange={setAsk2}><GlassDialogContent><GlassDialogTitle>Delete 1,204 photos?</GlassDialogTitle><GlassDialogDescription>They can be brought back for 30 days.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep them</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => save('photos', false).then(() => set({ photos: false }), () => { toast.error('They are still there') })}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </>
  )
}
function Plan() {
  const s = useStore()
  const [active, setActive] = useState<string | null>(null)
  const change = (plan: GlassGanttTask[]) => { const was = state.plan; set({ plan }); save('plan', plan).catch(() => { set({ plan: was }); toast.error('Not saved', { description: 'The plan is as it was.' }) }) }
  return (
    <>
      <Head title="Deliveries" />
      <GlassGanttChart aria-label="Deliveries" tasks={s.plan} onTasksChange={change} now="2026-12-30" active={active} onActiveChange={setActive} />
      <GlassTable className="mt-8"><GlassTableHeader><GlassTableRow><GlassTableHead>What</GlassTableHead><GlassTableHead numeric>From</GlassTableHead><GlassTableHead numeric>To</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{s.plan.map((t) => <GlassTableRow key={t.value} selected={t.value === active}><GlassTableCell>{t.label}</GlassTableCell><GlassTableCell numeric>{t.start}</GlassTableCell><GlassTableCell numeric>{t.end ?? t.start}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
    </>
  )
}
function Controls({ variant }: { variant?: 'bare' }) {
  const s = useStore(), h = s.house
  const turn = (what: string) => (v: any) => { const house = { ...state.house, [what]: v, ...(what === 'plane' && v ? { wifi: false, blue: false } : {}) }; set({ house }); if (!['sun', 'vol'].includes(what)) save('house', house).catch(() => toast.error('Not reached')) }
  return (
    <GlassControlCenter aria-label="The till" variant={variant}>
      <GlassControlGroup label="Connections">
        <GlassControlToggle label="Aeroplane mode" tone="orange" icon={<HugeiconsIcon icon={AirplaneModeIcon} />} pressed={h.plane} onPressedChange={turn('plane')} />
        <GlassControlToggle label="Wi-Fi" icon={<HugeiconsIcon icon={Wifi01Icon} />} pressed={h.wifi} onPressedChange={turn('wifi')} />
        <GlassControlToggle label="Card reader" icon={<HugeiconsIcon icon={BluetoothIcon} />} pressed={h.blue} onPressedChange={turn('blue')} />
        <GlassControlToggle label="Lamp" tone="orange" icon={<HugeiconsIcon icon={FlashlightIcon} />} pressed={h.torch} onPressedChange={turn('torch')} />
      </GlassControlGroup>
      <GlassControlSlider label="Brightness" icon={<HugeiconsIcon icon={Sun03Icon} />} value={h.sun} onValueChange={turn('sun')} onValueCommit={(v) => save('house', { ...state.house, sun: v })} />
      <GlassControlSlider label="Volume" icon={<HugeiconsIcon icon={VolumeHighIcon} />} value={h.vol} onValueChange={turn('vol')} onValueCommit={(v) => save('house', { ...state.house, vol: v })} />
      <GlassControlToggle columns={2} label="Quiet hours" description={h.focus ? 'Until 6 pm' : 'Off'} icon={<HugeiconsIcon icon={Moon02Icon} />} pressed={h.focus} onPressedChange={turn('focus')} />
      <GlassControlButton columns={2} label="Lock" description="Code 2468" icon={<HugeiconsIcon icon={Timer02Icon} />} onClick={() => set({ locked: true })} />
      <GlassControlTile label="Scan" rows={1}><span className="flex h-full items-center gap-3 px-4 text-sm"><HugeiconsIcon icon={Camera01Icon} /> 14 sold today</span></GlassControlTile>
    </GlassControlCenter>
  )
}
const Till = () => (
  <>
    <Head title="Till" />
    <div className="flex flex-wrap items-start gap-8">
      <Controls />
      <div className="flex gap-6">
        <GlassAnalogClock seconds aria-label="Local time" />
        <GlassAnalogClock label="Poti" timeZone="Asia/Tbilisi" size="md" />
      </div>
    </div>
  </>
)
const PAGES: Record<string, () => ReactNode> = { login: Login, shop: Shop, cart: CartPage, order: Order, story: Story, studio: Studio, plan: Plan, till: Till }
const LINKS = [['shop', 'Shop'], ['order', 'Order'], ['story', 'Story'], ['studio', 'Studio'], ['plan', 'Plan'], ['till', 'Till']]
export const App = () => {
  const s = useStore(), at = useHash(), Page = PAGES[at] ?? Shop
  const [cart, setCart] = useState(false)
  const count = s.cart.reduce((n, c) => n + c.quantity, 0)
  return (
    <div className="min-h-screen pb-24">
      <GlassNavbar>
        <GlassNavbarBrand href="#/shop">Tide & Timber</GlassNavbarBrand>
        <GlassNavbarLinks>{LINKS.map(([href, name]) => <GlassNavbarLink key={href} href={'#/' + href} current={at === href}>{name}</GlassNavbarLink>)}</GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassNavbarAction onClick={() => setCart(true)} aria-label={`Cart, ${count}`}><HugeiconsIcon icon={ShoppingBag02Icon} />{count}</GlassNavbarAction>
          {s.user ? <GlassNavbarAction onClick={() => { set({ user: null }); go('login') }}>Sign out</GlassNavbarAction> : <GlassNavbarAction variant="solid" asChild><a href="#/login">Sign in</a></GlassNavbarAction>}
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl px-4 pt-8"><Page /></main>
      <footer className="mx-auto mt-16 flex max-w-5xl items-center justify-between px-4 text-sm"><span>Tide & Timber, North Pier</span><GlassThemeSwitcher /></footer>
      <GlassSheet side="right" open={cart} onOpenChange={setCart}><GlassSheetContent initialFocus="content"><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody><Cart bare done={() => setTimeout(() => setCart(false), 600)} /></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassLockScreen locked={s.locked} onLockedChange={(locked) => set({ locked })} check={(code) => ask('unlock', code, () => code === '2468', 500)}>
        <GlassItemGroup><GlassItem media={<GlassAvatar name="Emre Demir" size="md" aria-hidden />} title="Emre Demir" description="The crates are ready" meta="2 min" /></GlassItemGroup>
      </GlassLockScreen>
      <GlassToaster />
    </div>
  )
}
