import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'

const W: any = window
const log = (...a: any[]) => (W.heard ??= []).push(a)
const pic = (g: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${g}" d="M0 0h64v64H0z"/><circle cx="32" cy="32" r="14" fill="#fff"/></svg>`)}`
type P = { id: string; title: string; line: string; price: number; was?: number; ground: string; soldOut?: boolean; sizes?: boolean }
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const goods: P[] = [
  { id: 'mug', title: 'Enamel mug', line: 'Sea blue', price: 24, was: 32, ground: '#f3c9a5' },
  { id: 'shirt', title: 'Harbour shirt', line: 'Heavy cotton', price: 48, ground: '#dfe6ef', sizes: true },
  { id: 'lamp', title: 'Reading lamp', line: 'Poppy red', price: 89.5, ground: '#d8ead9' },
  { id: 'book', title: 'Field notebook', line: 'Lined, 96 pages', price: 6.8, ground: '#ead8e9', soldOut: true },
]
const SIZES = ['Extra small', 'Small', 'Medium', 'Large', 'Extra large']
export function Shop() {
  const [page, setPage] = useState('Shop')
  const [list, setList] = useState<P[] | null>(null)
  const [items, setItems] = useState<GlassShoppingCartItem[]>([])
  const [cart, setCart] = useState(false)
  const [asked, setAsked] = useState<P | null>(null)
  const [size, setSize] = useState<string | number | null>('Medium')
  const [count, setCount] = useState<string | number | null>(1)
  const [coupon, setCoupon] = useState(false)
  const [pay, setPay] = useState(false)
  const [done, setDone] = useState(false)
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const fails = useRef(1)
  useEffect(() => { const t = setTimeout(() => setList(goods), 600); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  const add = (p: P, n = 1, what = '') => { const id = p.id + what; setItems((all) => all.some((i) => i.id === id) ? all.map((i) => i.id === id ? { ...i, quantity: (i.quantity ?? 1) + n } : i) : [...all, { id, title: p.title, description: what || p.line, media: <GlassImage src={pic(p.ground)} alt="" />, price: p.price, quantity: n }]) }
  const sum = items.reduce((n, i) => n + (i.price ?? 0) * (i.quantity ?? 1), 0)
  const off = coupon ? -Math.round(sum * 20) / 100 : 0
  const go = (name: string) => ({ href: '#main', current: page === name, onClick: (e: any) => { e.preventDefault(); setPage(name); scrollTo(0, 0) } })
  return (
    <div className="min-h-screen bg-white pb-24 text-neutral-900 dark:bg-[#1c1d20] dark:text-white">
      <GlassNavbar skipTo="#main">
        <GlassNavbarBrand href="#main">Pier 4</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Pier 4">
          {['Shop', 'Journal', 'Offers'].map((n) => <GlassNavbarLink key={n} {...go(n)}>{n}</GlassNavbarLink>)}
        </GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassNavbarAction variant="solid" onClick={() => setCart(true)}>Cart {items.reduce((n, i) => n + (i.quantity ?? 1), 0)}</GlassNavbarAction>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-6">
        {page === 'Shop' && <>
          <div className="mb-5 flex items-center justify-between"><h1 className="text-2xl font-semibold">Shop</h1><Switch label="Dark" checked={dark} onChange={setDark} /></div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {(list ?? goods).map((p) => list ? (
              <GlassProductCard key={p.id} title={p.title} description={p.line} href={`#${p.id}`} media={<GlassImage src={pic(p.ground)} alt="" />} price={p.price} originalPrice={p.was} currency="USD" soldOut={p.soldOut}
                actions={p.sizes ? <GlassSoftButton className="w-full" onClick={() => setAsked(p)}>Choose a size</GlassSoftButton> : undefined}
                onAdd={async () => { await wait(500); if (p.id === 'lamp' && fails.current-- > 0) { toast('The lamp could not be added', { description: 'Try again in a moment.' }); return false } add(p); log('add', p.id) }} />
            ) : <GlassProductCard key={p.id} title={p.title} price={null} media={<GlassImage src={pic('#ddd')} alt="" />} />)}
          </div>
        </>}
        {page === 'Journal' && <>
          <GlassScrollProgress from="article" className="top-16" />
          <GlassSoftButton onClick={() => setPage('Shop')}>Back to the shop</GlassSoftButton>
          <article className="mx-auto mt-4 max-w-xl"><h1 className="text-2xl font-semibold">How a mug is made</h1>{Array.from({ length: 24 }, (_, i) => <p key={i} className="mt-4 text-[17px] leading-7">Steel is pressed, washed and dipped. The first coat is dark, the second is the colour of the sea in the morning, and it is fired twice at eight hundred degrees.</p>)}</article>
          <GlassProductCard className="mx-auto mt-8 max-w-xs" title="Enamel mug" price={24} originalPrice={32} media={<GlassImage src={pic('#f3c9a5')} alt="" />} onAdd={() => add(goods[0])} />
        </>}
        {page === 'Offers' && <div className="grid gap-4 md:grid-cols-2">
          <h1 className="text-2xl font-semibold md:col-span-2">Offers</h1>
          <GlassCoupon offer="20% off" title="Your first order" description="On everything" code="HELLO20" expires="2027-01-31" applied={coupon} onAppliedChange={setCoupon} onApply={async (c) => { log('coupon', c); await wait(500); if (!items.length) { toast('Put something in the cart first'); return false } }} />
          <GlassCoupon offer="Free delivery" title="Winter" code="SNOW" expires="2025-12-01" onApply={() => {}} />
        </div>}
      </main>
      <GlassDialog open={!!asked} onOpenChange={(o) => !o && setAsked(null)}>
        <GlassDialogContent>
          <GlassDialogTitle>{asked?.title ?? 'Harbour shirt'}</GlassDialogTitle>
          <GlassDialogDescription>Which size, and how many?</GlassDialogDescription>
          <GlassWheelPicker aria-label="Size and number" className="w-full">
            <GlassWheel aria-label="Size" options={SIZES} value={size} onValueChange={(v: any) => { log('size', v); setSize(v) }} />
            <GlassWheel aria-label="Number" options={[1, 2, 3, 4, 5]} value={count} onValueChange={(v: any) => { log('count', v); setCount(v) }} />
          </GlassWheelPicker>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="solid" onClick={() => { add(goods[1], Number(count), String(size)); toast(`${count} × ${size} added`, { action: { label: 'Open cart', onAction: () => setCart(true) } }) }}>Add to cart</GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
      <GlassSheet side="right" open={cart} onOpenChange={setCart}>
        <GlassSheetContent>
          <GlassSheetTitle>Your cart</GlassSheetTitle>
          <GlassSheetBody className="flex flex-col gap-4">
            <GlassShoppingCart items={items} onQuantityChange={(id, quantity) => setItems((all) => all.map((i) => i.id === id ? { ...i, quantity } : i))} onRemove={(id) => setItems((all) => all.filter((i) => i.id !== id))}
              adjustments={[...(items.length ? [{ label: 'Delivery', amount: 4.5 }] : []), ...(coupon ? [{ label: 'HELLO20', amount: off }] : [])]}
              onCheckout={() => { setCart(false); setPay(true) }} />
            <GlassCoupon offer="20% off" title="Your first order" code="HELLO20" expires="2027-01-31" applied={coupon} onAppliedChange={setCoupon} onApply={async (c) => { log('coupon', c); await wait(500); if (!items.length) return false }} />
            {coupon && <GlassSoftButton onClick={() => setCoupon(false)}>Take the coupon off</GlassSoftButton>}
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
      <GlassDialog open={pay} onOpenChange={setPay}>
        <GlassDialogContent>
          <GlassDialogTitle>{done ? 'Thank you' : 'Pay'}</GlassDialogTitle>
          {done ? <><GlassDialogDescription>Your things are on their way.</GlassDialogDescription><GlassConfetti active={done} onEnd={() => log('end')}><span className="block text-center text-4xl">✓</span></GlassConfetti><GlassDialogFooter><GlassDialogClose variant="solid" onClick={() => { setItems([]); setCoupon(false); setTimeout(() => setDone(false), 400) }}>Done</GlassDialogClose></GlassDialogFooter></> :
            <GlassForm onSubmit={async (v: any) => { log('pay', v); await wait(700); if (v.name === 'Bad') return { name: 'The bank said no.' }; setDone(true) }}>
              <GlassField name="name"><GlassFieldLabel>Name on the card</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>
              <GlassField name="month"><GlassFieldLabel>First payment</GlassFieldLabel><GlassMonthPicker required min="2026-12" max="2027-12" className="w-full" /><GlassFieldError match="valueMissing">Choose a month.</GlassFieldError></GlassField>
              <GlassFormMessage sent="Paid." />
              <div className="flex justify-end gap-3"><GlassDialogClose>Later</GlassDialogClose><GlassFormSubmit pendingLabel="Paying" successLabel="Paid">Pay</GlassFormSubmit></div>
            </GlassForm>}
        </GlassDialogContent>
      </GlassDialog>
      <GlassToaster />
    </div>
  )
}
export function Tabbed() { const [v, set] = useState('a'); return <div><GlassTabs aria-label="x" value={v} onValueChange={set} options={[{ value: 'a', label: 'A' }]} /><GlassButton>x</GlassButton></div> }
