// A festival's stand: what is on, a vote for the best band, a shop with a voucher, a wristband with your name typed on the screen's own keyboard; cookies asked first.
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { HeartIcon, MusicNote01Icon, Ticket01Icon } from '@hugeicons/core-free-icons'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="300" height="300" fill="url(#g)"/><circle cx="200" cy="110" r="60" fill="#fff" fill-opacity=".5"/></svg>`)}`
const BANDS = [{ id: 'fox', name: 'Fox & the Wires', score: 120 }, { id: 'sea', name: 'Slow Sea', score: 118 }, { id: 'nana', name: 'Nana Tskhadadze Trio', score: 90 }, { id: 'zero', name: 'Zero Hour', score: 60 }, { id: 'moss', name: 'Moss', score: 41 }]
const THINGS = [{ id: 'shirt', title: 'Shirt', description: 'Black cotton', price: 28, was: 35, c: ['#e0533d', '#3d1f5c'] }, { id: 'cup', title: 'Cup', description: 'To bring again next year', price: 6, c: ['#1f8a70', '#bedb39'] }, { id: 'poster', title: 'Poster', description: 'Signed by all', price: 40, c: ['#0b3954', '#ff6663'] }]
let applies = 0, bands = 0
export function App() {
  const { choice, ask, forget } = useCookieConsent()
  const [tab, setTab] = useState('bands'), [votes, setVotes] = useState(BANDS), [mine, setMine] = useState<string | null>(null)
  const [cart, setCart] = useState<Record<string, number>>({}), [open, setOpen] = useState(false), [off, setOff] = useState(false), [size, setSize] = useState<string | null>('m'), [liked, setLiked] = useState<string[]>([])
  const [make, setMake] = useState(false), [name, setName] = useState(''), [from, setFrom] = useState<string | null>(null), [band, setBand] = useState<{ name: string; from: string } | null>(null)
  const [things, setThings] = useState<typeof THINGS | null>(null), [soon, setSoon] = useState(300)
  useEffect(() => { wait(900).then(() => setThings(THINGS)) }, [])
  useEffect(() => { const t = setInterval(() => setSoon((s) => s - 1), 1000); return () => clearInterval(t) }, [])
  const n = Object.values(cart).reduce((a, b) => a + b, 0), sum = (things ?? []).reduce((a, t) => a + (cart[t.id] ?? 0) * t.price, 0) * (off ? 0.8 : 1)
  const vote = (id: string) => { setMine(id); setVotes((v) => v.map((b) => ({ ...b, score: b.score + (b.id === id ? 5 : 0) - (b.id === mine ? 5 : 0) }))) }
  const acts: GlassActivity[] = [{ id: 'next', label: 'Slow Sea is next', leading: <HugeiconsIcon icon={MusicNote01Icon} />, trailing: `${Math.floor(soon / 60)}:${String(soon % 60).padStart(2, '0')}`, content: <div><p className="font-semibold">Slow Sea</p><p className="text-sm">On the lake stage. Bring a coat.</p></div> }, ...(band ? [{ id: 'band', label: 'Your wristband is being made', leading: <HugeiconsIcon icon={Ticket01Icon} />, trailing: 'Desk 3', content: <p>Fetch it at desk 3, {band.name}.</p> }] : [])]
  const items = useMemo(() => votes.map((b) => ({ ...b, me: b.id === mine, onSelect: () => vote(b.id) })), [votes, mine])
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 pt-4 pb-24 text-neutral-900 dark:text-white">
      <GlassCookieConsent policy={<a href="#p">Read more</a>} onConsent={(c) => say('consent ' + JSON.stringify(c))} categories={[{ id: 'necessary', label: 'Necessary', description: 'Your cart.', required: true }, { id: 'films', label: 'Films', description: 'Clips of the bands come from another house.' }, { id: 'count', label: 'Statistics' }]} />
      <GlassNavbar><GlassNavbarBrand href="#">Lake Sounds</GlassNavbarBrand><GlassNavbarActions><GlassTabs aria-label="Page" size="sm" value={tab} onValueChange={setTab} options={[{ value: 'bands', label: 'Bands' }, { value: 'shop', label: 'Shop' }]} /><GlassSoftButton onClick={() => setOpen(true)}>Cart {n}</GlassSoftButton></GlassNavbarActions></GlassNavbar>
      <GlassDynamicIsland className="sticky top-20 z-30 mt-3" activities={acts} />
      {tab === 'bands' ? <>
        <GlassPageHeader sticky={false} title="Who plays" description="Flick through, and vote for one." actions={<GlassSoftButton size="lg" onClick={() => setMake(true)}>{band ? 'Change my wristband' : 'My wristband'}</GlassSoftButton>} />
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <GlassCardStack aria-label="Bands" loop variant="bare" className="mx-auto h-80 w-full max-w-72">{BANDS.map((b, i) => <div key={b.id} className="relative h-full overflow-hidden rounded-[28px]"><img src={pic(['#e0533d', '#1f8a70', '#0b3954', '#7a3e9d', '#c98b1b'][i], '#111827')} alt="" className="size-full object-cover" draggable={false} /><div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-4 text-white"><h2 className="font-semibold">{b.name}</h2><p className="text-xs">{choice?.films ? 'The clip plays' : 'No clip without your yes'}</p><GlassSoftButton onClick={() => vote(b.id)}>{mine === b.id ? 'Your vote' : 'Vote'}</GlassSoftButton></div></div>)}</GlassCardStack>
          <div className="flex flex-col gap-5"><GlassLeaderboard aria-label="Votes" items={items} max={3} labels={{ me: 'Your vote' }} />
            {band && <GlassTiltCard className="h-40 p-5"><GlassTiltLayer depth={36}><h2 className="text-xl font-semibold break-words">{band.name}</h2></GlassTiltLayer><p className="text-sm">From {band.from}</p><GlassSoftButton className="mt-6" onClick={() => { setBand(null); toast('Wristband given back') }}>Give it back</GlassSoftButton></GlassTiltCard>}</div>
        </div>
      </> : <>
        <GlassPageHeader className="top-20" title="Shop" description="Fetched at desk 1." back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setTab('bands')}>Bands</button></GlassPageHeaderBack>} actions={<GlassSelect size="lg" aria-label="Size" className="w-28" value={size} onValueChange={setSize} options={[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }]} />} />
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">{things ? things.map((t) => <GlassProductCard key={t.id} title={<h2>{t.title}</h2>} description={t.id === 'shirt' ? `${t.description}, ${size}` : t.description} media={<img src={pic(t.c[0], t.c[1])} alt="" />} price={off ? t.price * 0.8 : t.price} originalPrice={off ? t.price : t.was} currency="EUR" rating={4.6} ratingCount={210} soldOut={t.id === 'poster' && (cart.poster ?? 0) > 1} badge={off ? '−20%' : undefined}
          mediaAction={<GlassSoftButton iconOnly aria-label={`Keep ${t.title}`} aria-pressed={liked.includes(t.id)} onClick={() => setLiked((l) => l.includes(t.id) ? l.filter((x) => x !== t.id) : [...l, t.id])}><HugeiconsIcon icon={HeartIcon} /></GlassSoftButton>}
          onAdd={async () => { await wait(700); if (t.id === 'cup' && ++bands === 1) throw new Error('till'); setCart((c) => ({ ...c, [t.id]: (c[t.id] ?? 0) + 1 })) }} />) : <p role="status">Loading the shop</p>}</div>
        <GlassCoupon className="mt-6 max-w-lg" offer="20% off" title="For all who voted" code="LAKE20" expires="2026-12-31" applied={off} onAppliedChange={(v) => { say('off ' + v); setOff(v) }} onApply={async () => { await wait(500); if (!mine) { toast.error('Vote first'); return false } applies++ }} />
        <div className="h-[40rem]" />
      </>}
      <footer className="mt-10 flex gap-3"><GlassButton size="sm" onClick={ask}>Cookies</GlassButton><GlassButton size="sm" onClick={forget}>Forget me</GlassButton></footer>
      <GlassSheet side="right" open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody><ul>{(things ?? []).filter((t) => cart[t.id]).map((t) => <li key={t.id} className="flex items-center justify-between py-2"><span>{t.title} × {cart[t.id]}</span><GlassSoftButton onClick={() => setCart((c) => ({ ...c, [t.id]: 0 }))}>Remove {t.title}</GlassSoftButton></li>)}</ul><p>€{sum.toFixed(2)}</p>
        <GlassCoupon offer="20% off" title="For all who voted" code="LAKE20" expires="2026-12-31" applied={off} onAppliedChange={setOff} onApply={() => !!mine} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Go on</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
      <GlassDialog open={make} onOpenChange={setMake}><GlassDialogContent className="w-[44rem] max-w-full"><GlassDialogTitle>My wristband</GlassDialogTitle>
        <GlassForm className="flex flex-col gap-4" onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(600); if (/fox/i.test(v.name)) return { name: 'That is the name of a band.' }; setBand({ name: v.name, from: new Intl.DisplayNames('en', { type: 'region' }).of(v.from)! }); setMake(false); toast.success('It is being made') }}>
          <div className="grid gap-3 sm:grid-cols-2"><GlassField name="name"><GlassFieldLabel>Name on it</GlassFieldLabel><GlassInput required maxLength={16} inputMode="none" className="w-full" value={name} onValueChange={setName} /><GlassFieldError match="valueMissing">Write a name.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="from"><GlassFieldLabel>Where from?</GlassFieldLabel><GlassCountryPicker required inputMode="none" className="w-full" value={from} onValueChange={(c) => { say('country ' + c); setFrom(c) }} /><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
          <GlassField name="born"><GlassFieldLabel>Born in</GlassFieldLabel><GlassMonthPicker className="w-full" max="2026-12" /></GlassField>
          <GlassField name="note"><GlassFieldLabel>For the desk</GlassFieldLabel><GlassTextarea className="w-full" rows={1} inputMode="none" /></GlassField></div>
          <GlassFormMessage /><GlassVirtualKeyboard className="w-full" size="sm" extra={['-', "'"]} /><GlassFormSubmit>Make it</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
